// Loads and validates eval cases against the reviewed catalog, so a typo in a
// school ID or regex fails before any paid model call.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VERIFIED_PROGRAMS, DATA_REVISION } from '../../netlify/functions/lib/verified-programs.mjs';

export const CASES_PATH = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'cases.json');
export const OUTCOMES = ['answer', 'clarification', 'action', 'error'];
const INTERESTS = ['science', 'tech', 'medical', 'engineer', 'arts'];
const GRADES = ['K', ...Array.from({ length: 12 }, (_, index) => String(index + 1))];
const EXPECT_KEYS = ['outcome', 'programsIncludeAll', 'programsIncludeAny', 'programsExclude', 'noPrograms', 'gradeConstraint', 'interestConstraint', 'actions', 'citationIdsIncludeAll', 'answerMatches', 'answerNotMatches'];

export function loadCases(file = CASES_PATH) {
  return validateCases(JSON.parse(fs.readFileSync(file, 'utf8')));
}

export function validateCases(document, catalog = VERIFIED_PROGRAMS) {
  const problems = [];
  const schoolIds = new Set(catalog.map(program => program.schoolId));
  const programIds = new Set(catalog.map(program => program.programId));
  const seen = new Set();
  if (!Array.isArray(document?.cases) || !document.cases.length) throw new Error('cases.json must contain a non-empty cases array');
  for (const item of document.cases) {
    const where = `case ${item?.id ?? '(no id)'}`;
    if (typeof item.id !== 'string' || !/^[a-z0-9-]+$/.test(item.id)) problems.push(`${where}: id must be lowercase kebab-case`);
    if (seen.has(item.id)) problems.push(`${where}: duplicate id`);
    seen.add(item.id);
    if (typeof item.category !== 'string' || !item.category) problems.push(`${where}: category is required`);
    if (typeof item.reviewed !== 'boolean') problems.push(`${where}: reviewed must be true or false`);
    const messages = item.input?.messages;
    if (!Array.isArray(messages) || !messages.length || messages.at(-1).role !== 'user') problems.push(`${where}: input.messages must end with a user message`);
    if (!['en', 'es'].includes(item.input?.language)) problems.push(`${where}: input.language must be en or es`);
    for (const id of item.input?.comparisonSchoolIds || []) if (!schoolIds.has(id)) problems.push(`${where}: unknown comparison school ${id}`);
    for (const id of item.input?.context?.lastProgramIds || []) if (!programIds.has(id)) problems.push(`${where}: unknown program ${id}`);
    const expect = item.expect || {};
    for (const key of Object.keys(expect)) if (!EXPECT_KEYS.includes(key)) problems.push(`${where}: unknown expectation ${key}`);
    if (!Array.isArray(expect.outcome) || !expect.outcome.length || expect.outcome.some(value => !OUTCOMES.includes(value))) problems.push(`${where}: expect.outcome must list allowed outcomes`);
    for (const key of ['programsIncludeAll', 'programsIncludeAny', 'programsExclude', 'actions']) for (const id of expect[key] || []) if (!schoolIds.has(id)) problems.push(`${where}: ${key} has unknown school ${id}`);
    if (expect.gradeConstraint !== undefined && !GRADES.includes(expect.gradeConstraint)) problems.push(`${where}: gradeConstraint must be K or 1–12`);
    for (const interest of expect.interestConstraint || []) if (!INTERESTS.includes(interest)) problems.push(`${where}: unknown interest ${interest}`);
    for (const key of ['answerMatches', 'answerNotMatches']) for (const pattern of expect[key] || []) {
      try { new RegExp(pattern, 'iu'); } catch { problems.push(`${where}: ${key} has an invalid regex`); }
    }
  }
  if (problems.length) throw new Error('Invalid eval cases:\n' + problems.join('\n'));
  return document;
}

/** The request body sent to the chat service, with run-time placeholders filled. */
export function requestFor(item) {
  const input = structuredClone(item.input);
  if (input.context?.dataRevision === '$CURRENT') input.context.dataRevision = DATA_REVISION;
  return { comparisonSchoolIds: [], ...input };
}
