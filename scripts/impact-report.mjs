#!/usr/bin/env node
/*
 * Print the anonymous impact summary for funders and planning.
 *   IMPACT_STATS_TOKEN=... npm run impact -- --site https://stempathfinder.netlify.app --days 30
 * Add --json for raw output or --csv for a spreadsheet-ready daily table.
 */
import { IMPACT_EVENTS } from '../netlify/functions/lib/impact.mjs';

const LABELS = {
  finder_completed: 'Finished the school finder',
  shared_link_opened: 'Opened a shared results/shortlist link',
  school_saved: 'Saved a school',
  comparison_added: 'Added a school to comparison',
  shortlist_shared: 'Shared a shortlist',
  shortlist_printed: 'Printed a shortlist',
  checklist_started: 'Started the application checklist',
  official_portal_opened: 'Opened the official LAUSD application portal',
  school_source_opened: 'Opened an official school/program source',
  chat_question_sent: 'Asked the program helper a question',
};

const args = process.argv.slice(2);
const option = (name, fallback) => { const index = args.indexOf(`--${name}`); return index >= 0 ? args[index + 1] : fallback; };
const site = (option('site', process.env.IMPACT_SITE || 'http://127.0.0.1:3000')).replace(/\/+$/, '');
const days = Number(option('days', '30'));
const token = process.env.IMPACT_STATS_TOKEN;
if (!token) { console.error('Set IMPACT_STATS_TOKEN (the same value configured on the site).'); process.exit(1); }

const response = await fetch(`${site}/api/impact?days=${encodeURIComponent(days)}`, { headers: { authorization: `Bearer ${token}` } });
if (!response.ok) { console.error(`Impact summary failed: HTTP ${response.status}`); process.exit(1); }
const summary = await response.json();

if (args.includes('--json')) { console.log(JSON.stringify(summary, null, 2)); process.exit(0); }
if (args.includes('--csv')) {
  console.log(['day', ...IMPACT_EVENTS].join(','));
  for (const entry of summary.daily) console.log([entry.day, ...IMPACT_EVENTS.map(event => entry.events[event] || 0)].join(','));
  process.exit(0);
}

console.log(`STEM Pathfinder impact, ${summary.from} to ${summary.to} (${summary.timeZone})`);
console.log(summary.meaning + '\n');
const width = Math.max(...Object.values(LABELS).map(label => label.length));
console.log(`${'Action'.padEnd(width)}  ${'Total'.padStart(6)}  ${'English'.padStart(7)}  ${'Spanish'.padStart(7)}`);
for (const event of IMPACT_EVENTS) {
  const counts = summary.events[event];
  console.log(`${LABELS[event].padEnd(width)}  ${String(counts.total).padStart(6)}  ${String(counts.en).padStart(7)}  ${String(counts.es).padStart(7)}`);
}
const finder = summary.events.finder_completed.total;
const portal = summary.events.official_portal_opened.total;
if (finder) console.log(`\nPortal opens per completed finder session: ${(portal / finder).toFixed(2)}`);
