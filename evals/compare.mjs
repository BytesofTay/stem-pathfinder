#!/usr/bin/env node
// Side-by-side table for two saved runs (for example two models, or before and
// after a prompt fix). Usage: npm run eval:compare -- <before.json> <after.json>
import fs from 'node:fs';
import { compareRuns } from './lib/report.mjs';

const [before, after] = process.argv.slice(2);
if (!before || !after) { console.error('Usage: npm run eval:compare -- <before.json> <after.json>'); process.exit(1); }
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
console.log(compareRuns(read(before), read(after)));
