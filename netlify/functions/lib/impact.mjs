import { createHash, timingSafeEqual } from 'node:crypto';

/*
 * Anonymous impact counters for The STEM in Me.
 *
 * Only daily aggregate integers are stored: one record per Los Angeles calendar
 * day, holding a count per allowlisted event and UI language. No cookie, visitor
 * ID, IP address, school name, grade, interest, chat text, or user agent is
 * read or written. The browser sends each event at most once per tab session,
 * so a count means "browser sessions that did this at least once".
 */
export const IMPACT_EVENTS = Object.freeze([
  'finder_completed',       // finished the two-question finder and saw matches
  'shared_link_opened',     // arrived from a shared results or shortlist link
  'school_saved',           // saved a school
  'comparison_added',       // added a school to the comparison
  'shortlist_shared',       // copied a shortlist link
  'shortlist_printed',      // printed a shortlist
  'checklist_started',      // checked an application-checklist step
  'official_portal_opened', // opened the official LAUSD application portal
  'school_source_opened',   // opened an official school or program source
  'chat_question_sent',     // sent a question to the program helper
]);
export const IMPACT_LANGUAGES = Object.freeze(['en', 'es']);
export const IMPACT_TIME_ZONE = 'America/Los_Angeles';
export const MAX_SUMMARY_DAYS = 366;
const MAX_BODY_BYTES = 512;
const KEY_PREFIX = 'day-v1/';

const dayFormat = new Intl.DateTimeFormat('en-CA', { timeZone: IMPACT_TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' });
export function impactDay(timestamp) { return dayFormat.format(new Date(timestamp)); }

/* Walk back calendar days from a Los Angeles date string, newest first. */
export function recentDays(timestamp, count) {
  const [year, month, day] = impactDay(timestamp).split('-').map(Number);
  return Array.from({ length: count }, (_, offset) => new Date(Date.UTC(year, month - 1, day - offset)).toISOString().slice(0, 10));
}

const isCount = value => Number.isSafeInteger(value) && value >= 0;
function validRecord(record, day) {
  if (!record || typeof record !== 'object' || record.day !== day || !record.events || typeof record.events !== 'object' || Array.isArray(record.events)) return false;
  return Object.entries(record.events).every(([event, counts]) => IMPACT_EVENTS.includes(event) && counts && typeof counts === 'object' &&
    Object.entries(counts).every(([language, value]) => IMPACT_LANGUAGES.includes(language) && isCount(value)));
}

export function parseImpactEvent(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Invalid event');
  const keys = Object.keys(input);
  if (keys.some(key => key !== 'event' && key !== 'lang')) throw new Error('Unexpected field');
  if (!IMPACT_EVENTS.includes(input.event)) throw new Error('Unknown event');
  const lang = input.lang === undefined ? 'en' : input.lang;
  if (!IMPACT_LANGUAGES.includes(lang)) throw new Error('Unknown language');
  return { event: input.event, lang };
}

/* Conditional writes keep counts exact across concurrent serverless instances. */
export async function recordImpact(store, { event, lang }, now = Date.now) {
  const day = impactDay(now());
  const key = KEY_PREFIX + day;
  for (let attempt = 0; attempt < 12; attempt++) {
    // Jittered backoff after a lost race spreads concurrent writers apart.
    if (attempt) await new Promise(resolve => setTimeout(resolve, Math.random() * 15 * attempt));
    const current = await store.getWithMetadata(key, { type: 'json', consistency: 'strong' });
    const record = current ? current.data : { day, events: {} };
    if (!validRecord(record, day)) throw new Error('Invalid impact record');
    if (current && !current.etag) throw new Error('Missing impact version');
    const counts = record.events[event] || {};
    const next = { day, events: { ...record.events, [event]: { ...counts, [lang]: (counts[lang] || 0) + 1 } } };
    const condition = current ? { onlyIfMatch: current.etag } : { onlyIfNew: true };
    if ((await store.setJSON(key, next, condition)).modified) return next;
  }
  throw new Error('Impact counter contention');
}

export async function summarizeImpact(store, { days = 30, now = Date.now } = {}) {
  const span = Math.min(Math.max(Math.trunc(Number(days)) || 30, 1), MAX_SUMMARY_DAYS);
  const dates = recentDays(now(), span);
  const records = await Promise.all(dates.map(day => store.getWithMetadata(KEY_PREFIX + day, { type: 'json', consistency: 'strong' })));
  const totals = Object.fromEntries(IMPACT_EVENTS.map(event => [event, { total: 0, en: 0, es: 0 }]));
  const daily = [];
  records.forEach((current, index) => {
    const day = dates[index];
    const entry = { day, events: {} };
    if (current && validRecord(current.data, day)) {
      for (const [event, counts] of Object.entries(current.data.events)) {
        for (const language of IMPACT_LANGUAGES) {
          const value = counts[language] || 0;
          totals[event][language] += value;
          totals[event].total += value;
          if (value) entry.events[event] = (entry.events[event] || 0) + value;
        }
      }
    }
    daily.push(entry);
  });
  return {
    timeZone: IMPACT_TIME_ZONE, from: dates.at(-1), to: dates[0], days: span,
    meaning: 'Browser sessions that did each action at least once. Anonymous daily aggregates; not unique people.',
    events: totals, daily: daily.reverse(),
  };
}

const envValue = (env, key) => typeof env?.get === 'function' ? env.get(key) : env?.[key];
function respond(status, payload) {
  const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
  if (status === 405) headers.Allow = 'GET, POST';
  if (payload === undefined) return new Response(null, { status, headers });
  headers['Content-Type'] = 'application/json; charset=utf-8';
  return new Response(JSON.stringify(payload), { status, headers });
}
const digest = value => createHash('sha256').update(String(value)).digest();
function authorized(request, token) {
  const supplied = (request.headers.get('authorization') || '').match(/^Bearer\s+(\S+)$/i)?.[1];
  return Boolean(supplied) && timingSafeEqual(digest(supplied), digest(token));
}

async function readSmallJson(request) {
  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) throw new Error('Body too large');
  const reader = request.body?.getReader();
  if (!reader) throw new Error('Missing body');
  const chunks = [];
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) { await reader.cancel(); throw new Error('Body too large'); }
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

/*
 * POST /api/impact {event, lang} -> 204. Same-origin only.
 * GET  /api/impact?days=30 with "Authorization: Bearer <IMPACT_STATS_TOKEN>" -> summary.
 * The summary route is hidden (404) until a token of at least 16 characters is configured.
 */
export function createImpactHandler({ store, env, now = Date.now } = {}) {
  return async function handle(request) {
    const environment = env ?? globalThis.Netlify?.env ?? process.env;
    if (request.method === 'GET') {
      const token = envValue(environment, 'IMPACT_STATS_TOKEN');
      if (!token || token.length < 16) return respond(404, { error: { code: 'NOT_FOUND', message: 'Not found.' } });
      if (!authorized(request, token)) return respond(401, { error: { code: 'UNAUTHORIZED', message: 'Send the impact stats token.' } });
      try { return respond(200, await summarizeImpact(await store(), { days: new URL(request.url).searchParams.get('days') ?? 30, now })); }
      catch { return respond(503, { error: { code: 'UNAVAILABLE', message: 'Impact summary is temporarily unavailable.' } }); }
    }
    if (request.method !== 'POST') return respond(405, { error: { code: 'BAD_REQUEST', message: 'Use POST.' } });
    const origin = request.headers.get('origin');
    if ((origin && origin !== new URL(request.url).origin) || request.headers.get('sec-fetch-site') === 'cross-site') {
      return respond(403, { error: { code: 'BAD_REQUEST', message: 'Send events from STEM Pathfinder.' } });
    }
    if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') || '')) return respond(415, { error: { code: 'BAD_REQUEST', message: 'Send JSON.' } });
    let input;
    try { input = parseImpactEvent(await readSmallJson(request)); }
    catch { return respond(400, { error: { code: 'BAD_REQUEST', message: 'Send a known event.' } }); }
    if (envValue(environment, 'IMPACT_ENABLED') === 'false') return respond(204);
    try { await recordImpact(await store(), input, now); return respond(204); }
    catch { return respond(503, { error: { code: 'UNAVAILABLE', message: 'Impact counting is temporarily unavailable.' } }); }
  };
}

/* In-memory store for tests; the local server uses SQLite and production uses Netlify Blobs. */
export function createMemoryImpactStore() {
  const values = new Map();
  return {
    async getWithMetadata(key) {
      const entry = values.get(key);
      return entry ? { data: structuredClone(entry.value), etag: String(entry.version) } : null;
    },
    async setJSON(key, value, condition = {}) {
      const entry = values.get(key);
      if ((condition.onlyIfNew && entry) || (condition.onlyIfMatch !== undefined && (!entry || condition.onlyIfMatch !== String(entry.version)))) return { modified: false };
      const version = (entry?.version || 0) + 1;
      values.set(key, { value: structuredClone(value), version });
      return { modified: true, etag: String(version) };
    },
  };
}
