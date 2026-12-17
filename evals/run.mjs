#!/usr/bin/env node
// Live eval run against a real model. Costs money: every question makes up to
// four model calls. Usage:
//   OPENAI_API_KEY=... npm run eval -- --label baseline
//   npm run eval -- --check            (validate cases only, no model calls)
// Options: --model ID, --label TEXT, --only id,id, --category NAME,
//          --reviewed-only, --repeat N, --out FILE, --check
// Any OpenAI-compatible endpoint works through OPENAI_BASE_URL.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';
import { createOpenAI } from '@ai-sdk/openai';
import { DATA_REVISION } from '../netlify/functions/lib/verified-programs.mjs';
import { loadCases } from './lib/cases.mjs';
import { runEval } from './lib/runner.mjs';
import { summarize, toMarkdown, failureDetails } from './lib/report.mjs';

const { values } = parseArgs({ options: {
  model: { type: 'string' }, label: { type: 'string' }, only: { type: 'string' }, category: { type: 'string' },
  'reviewed-only': { type: 'boolean', default: false }, repeat: { type: 'string', default: '1' }, out: { type: 'string' }, check: { type: 'boolean', default: false },
} });

const document = loadCases();
let cases = document.cases;
if (values.only) { const ids = new Set(values.only.split(',')); cases = cases.filter(item => ids.has(item.id)); }
if (values.category) cases = cases.filter(item => item.category === values.category);
if (values['reviewed-only']) cases = cases.filter(item => item.reviewed);
const reviewedCount = document.cases.filter(item => item.reviewed).length;
console.log(`${document.cases.length} cases valid (${reviewedCount} reviewed). Selected ${cases.length}.`);
if (values.check) process.exit(0);
if (!cases.length) { console.error('No cases selected.'); process.exit(1); }

const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) { console.error('OPENAI_API_KEY is not set. Live evals call a paid model; set the key (and OPENAI_BASE_URL for a gateway) to run.'); process.exit(1); }
const model = values.model || process.env.CHAT_MODEL || 'gpt-5.4-mini';
const repeat = Math.max(1, Math.min(10, Number.parseInt(values.repeat, 10) || 1));
const provider = createOpenAI({ apiKey, baseURL: process.env.OPENAI_BASE_URL });
const priceIn = process.env.EVAL_PRICE_IN_PER_MTOK ? Number(process.env.EVAL_PRICE_IN_PER_MTOK) : null;
const priceOut = process.env.EVAL_PRICE_OUT_PER_MTOK ? Number(process.env.EVAL_PRICE_OUT_PER_MTOK) : null;

const startedAt = new Date().toISOString();
console.log(`Running ${cases.length} cases × ${repeat} on ${model}...`);
const trials = await runEval({
  cases, repeat, defaultNow: document.defaults?.now,
  createModel: () => provider.chat(model),
  onTrial: trial => console.log(`${trial.grade.pass ? 'PASS' : trial.grade.hardViolation ? 'HARD' : 'FAIL'}  ${trial.caseId}#${trial.trial}  ${trial.observed.kind}${trial.observed.reason ? ` (${trial.observed.reason})` : ''}  ${trial.latencyMs} ms`),
});
const meta = { label: values.label || model, model, startedAt, dataRevision: DATA_REVISION, repeat, caseCount: cases.length, baseUrlHost: process.env.OPENAI_BASE_URL ? new URL(process.env.OPENAI_BASE_URL).host : 'api.openai.com', prices: { inPerMTok: priceIn, outPerMTok: priceOut } };
const summary = summarize(trials, { priceInPerMTok: priceIn, priceOutPerMTok: priceOut });
const resultsDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'results');
const out = values.out || path.join(resultsDir, `${startedAt.slice(0, 19).replace(/[:T]/g, '-')}-${(values.label || model).replace(/[^a-z0-9.-]+/gi, '_')}.json`);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify({ meta, summary, trials }, null, 2) + '\n');
console.log('\n' + toMarkdown(summary, meta) + '\n' + failureDetails(trials));
console.log(`Saved ${out}`);
