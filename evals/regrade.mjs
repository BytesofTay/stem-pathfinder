#!/usr/bin/env node
// Regrades a saved run against the current cases.json without calling a model,
// for example after you review and correct case labels. Usage:
//   npm run eval:regrade -- evals/results/<run>.json [--write]
import fs from 'node:fs';
import { loadCases } from './lib/cases.mjs';
import { gradeCase } from './lib/graders.mjs';
import { summarize, toMarkdown, failureDetails } from './lib/report.mjs';

const [file, flag] = process.argv.slice(2);
if (!file) { console.error('Usage: npm run eval:regrade -- <results.json> [--write]'); process.exit(1); }
const run = JSON.parse(fs.readFileSync(file, 'utf8'));
const cases = new Map(loadCases().cases.map(item => [item.id, item]));
const trials = run.trials.filter(trial => cases.has(trial.caseId)).map(trial => {
  const item = cases.get(trial.caseId);
  return { ...trial, category: item.category, reviewed: item.reviewed, grade: gradeCase(item, trial.observed) };
});
const dropped = run.trials.length - trials.length;
const summary = summarize(trials, { priceInPerMTok: run.meta.prices?.inPerMTok ?? null, priceOutPerMTok: run.meta.prices?.outPerMTok ?? null });
console.log(toMarkdown(summary, { ...run.meta, label: `${run.meta.label} (regraded)` }) + '\n' + failureDetails(trials));
if (dropped) console.log(`${dropped} trial(s) skipped: their case IDs are no longer in cases.json.`);
if (flag === '--write') { fs.writeFileSync(file, JSON.stringify({ ...run, meta: { ...run.meta, regradedAt: new Date().toISOString() }, summary, trials }, null, 2) + '\n'); console.log(`Updated ${file}`); }
