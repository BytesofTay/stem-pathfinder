import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  IMPACT_EVENTS, createImpactHandler, createMemoryImpactStore, impactDay, parseImpactEvent, recentDays, recordImpact, summarizeImpact,
} from '../netlify/functions/lib/impact.mjs';

const ORIGIN = 'https://stempathfinder.netlify.app';
const TOKEN = 'test-token-0123456789abcdef';
const post = (body, headers = {}) => new Request(`${ORIGIN}/api/impact`, {
  method: 'POST', headers: { 'content-type': 'application/json', origin: ORIGIN, ...headers },
  body: typeof body === 'string' ? body : JSON.stringify(body),
});
const summary = (auth, days = 7) => new Request(`${ORIGIN}/api/impact?days=${days}`, { headers: auth ? { authorization: auth } : {} });

test('days follow Los Angeles calendar dates, including across DST and UTC midnight', () => {
  assert.equal(impactDay(Date.parse('2026-11-07T07:30:00Z')), '2026-11-06');
  assert.equal(impactDay(Date.parse('2026-11-07T08:30:00Z')), '2026-11-07');
  assert.deepEqual(recentDays(Date.parse('2026-03-09T18:00:00Z'), 3), ['2026-03-09', '2026-03-08', '2026-03-07']);
  assert.deepEqual(recentDays(Date.parse('2027-01-01T20:00:00Z'), 2), ['2027-01-01', '2026-12-31']);
});

test('only allowlisted events and languages are accepted, with no extra fields', () => {
  assert.deepEqual(parseImpactEvent({ event: 'finder_completed', lang: 'es' }), { event: 'finder_completed', lang: 'es' });
  assert.deepEqual(parseImpactEvent({ event: 'school_saved' }), { event: 'school_saved', lang: 'en' });
  for (const input of [null, [], {}, { event: 'page_view' }, { event: 'school_saved', lang: 'fr' },
    { event: 'school_saved', school: 'Some Magnet' }, { event: 'finder_completed', grade: '9' }]) {
    assert.throws(() => parseImpactEvent(input));
  }
});

test('records aggregate counts per day, event and language and summarizes them', async () => {
  const store = createMemoryImpactStore();
  let now = Date.parse('2026-10-21T18:00:00Z');
  await recordImpact(store, { event: 'finder_completed', lang: 'en' }, () => now);
  await recordImpact(store, { event: 'finder_completed', lang: 'es' }, () => now);
  now = Date.parse('2026-10-22T18:00:00Z');
  await Promise.all(Array.from({ length: 12 }, () => recordImpact(store, { event: 'official_portal_opened', lang: 'es' }, () => now)));
  await recordImpact(store, { event: 'finder_completed', lang: 'en' }, () => now);
  const result = await summarizeImpact(store, { days: 7, now: () => now });
  assert.equal(result.from, '2026-10-16');
  assert.equal(result.to, '2026-10-22');
  assert.deepEqual(result.events.finder_completed, { total: 3, en: 2, es: 1 });
  assert.deepEqual(result.events.official_portal_opened, { total: 12, en: 0, es: 12 });
  assert.deepEqual(Object.keys(result.events), [...IMPACT_EVENTS]);
  assert.equal(result.daily.length, 7);
  assert.deepEqual(result.daily.at(-2), { day: '2026-10-21', events: { finder_completed: 2 } });
  assert.deepEqual(result.daily.at(-1), { day: '2026-10-22', events: { finder_completed: 1, official_portal_opened: 12 } });
});

test('stored records hold only counts, never request details', async () => {
  const store = createMemoryImpactStore();
  const handle = createImpactHandler({ store: async () => store, env: {}, now: () => Date.parse('2026-10-22T18:00:00Z') });
  const response = await handle(post({ event: 'school_saved', lang: 'en' }, { cookie: 'stem_visitor=' + 'a'.repeat(32), 'user-agent': 'Secret Browser' }));
  assert.equal(response.status, 204);
  const saved = await store.getWithMetadata('day-v1/2026-10-22');
  assert.deepEqual(saved.data, { day: '2026-10-22', events: { school_saved: { en: 1 } } });
  assert.doesNotMatch(JSON.stringify(saved.data), /stem_visitor|Secret|aaaa/);
});

test('POST validates origin, content type, size and event before counting', async () => {
  const store = createMemoryImpactStore();
  const handle = createImpactHandler({ store: async () => store, env: {} });
  assert.equal((await handle(post({ event: 'school_saved' }, { origin: 'https://evil.example' }))).status, 403);
  assert.equal((await handle(post({ event: 'school_saved' }, { 'sec-fetch-site': 'cross-site' }))).status, 403);
  assert.equal((await handle(post({ event: 'school_saved' }, { 'content-type': 'text/plain' }))).status, 415);
  assert.equal((await handle(post({ event: 'nope' }))).status, 400);
  assert.equal((await handle(post('{bad json'))).status, 400);
  assert.equal((await handle(post({ event: 'school_saved', lang: 'en', pad: 'x'.repeat(600) }))).status, 400);
  assert.equal((await handle(new Request(`${ORIGIN}/api/impact`, { method: 'DELETE' }))).status, 405);
  assert.equal(await store.getWithMetadata(`day-v1/${impactDay(Date.now())}`), null);
});

test('IMPACT_ENABLED=false accepts events without storing them', async () => {
  const store = createMemoryImpactStore();
  const handle = createImpactHandler({ store: async () => store, env: { IMPACT_ENABLED: 'false' } });
  assert.equal((await handle(post({ event: 'school_saved' }))).status, 204);
  assert.equal(await store.getWithMetadata(`day-v1/${impactDay(Date.now())}`), null);
});

test('summary is hidden without a configured token and requires the exact bearer token', async () => {
  const store = createMemoryImpactStore();
  assert.equal((await createImpactHandler({ store: async () => store, env: {} })(summary(`Bearer ${TOKEN}`))).status, 404);
  assert.equal((await createImpactHandler({ store: async () => store, env: { IMPACT_STATS_TOKEN: 'short' } })(summary('Bearer short'))).status, 404);
  const handle = createImpactHandler({ store: async () => store, env: { IMPACT_STATS_TOKEN: TOKEN } });
  assert.equal((await handle(summary())).status, 401);
  assert.equal((await handle(summary(`Bearer ${TOKEN}x`))).status, 401);
  const ok = await handle(summary(`Bearer ${TOKEN}`, 400));
  assert.equal(ok.status, 200);
  assert.equal(ok.headers.get('cache-control'), 'no-store');
  assert.equal((await ok.json()).days, 366);
});

test('storage failures are reported without details', async () => {
  const broken = { async getWithMetadata() { throw new Error('blob secret detail'); }, async setJSON() { throw new Error('x'); } };
  const handle = createImpactHandler({ store: async () => broken, env: { IMPACT_STATS_TOKEN: TOKEN } });
  const write = await handle(post({ event: 'school_saved' }));
  assert.equal(write.status, 503);
  assert.doesNotMatch(await write.text(), /secret/);
  assert.equal((await handle(summary(`Bearer ${TOKEN}`))).status, 503);
});
