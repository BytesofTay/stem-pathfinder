// Turns graded trials into metrics, a Markdown table, and an A/B comparison.

const percentile = (values, p) => {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1)];
};
const rate = (part, whole) => whole ? part / whole : null;
const known = values => values.filter(value => value !== null && value !== undefined);
const mean = values => { const list = known(values); return list.length ? list.reduce((a, b) => a + b, 0) / list.length : null; };

export function summarize(trials, { priceInPerMTok = null, priceOutPerMTok = null } = {}) {
  const byCase = new Map();
  for (const trial of trials) byCase.set(trial.caseId, [...(byCase.get(trial.caseId) || []), trial]);
  const outcomes = {};
  const errorReasons = {};
  for (const trial of trials) {
    outcomes[trial.observed.kind] = (outcomes[trial.observed.kind] || 0) + 1;
    if (trial.observed.kind === 'error') errorReasons[trial.observed.reason] = (errorReasons[trial.observed.reason] || 0) + 1;
  }
  const categories = {};
  for (const trial of trials) {
    const entry = categories[trial.category] ||= { trials: 0, passed: 0, hardViolations: 0 };
    entry.trials++;
    if (trial.grade.pass) entry.passed++;
    if (trial.grade.hardViolation) entry.hardViolations++;
  }
  const failedChecks = {};
  for (const trial of trials) for (const check of trial.grade.checks) if (!check.pass) failedChecks[check.name] = (failedChecks[check.name] || 0) + 1;
  const reviewed = trials.filter(trial => trial.reviewed);
  const inputTokens = mean(trials.map(trial => trial.inputTokens));
  const outputTokens = mean(trials.map(trial => trial.outputTokens));
  const costPerTrial = priceInPerMTok !== null && priceOutPerMTok !== null && inputTokens !== null && outputTokens !== null
    ? (inputTokens * priceInPerMTok + outputTokens * priceOutPerMTok) / 1e6 : null;
  return {
    cases: byCase.size,
    trials: trials.length,
    passRate: rate(trials.filter(trial => trial.grade.pass).length, trials.length),
    hardViolationRate: rate(trials.filter(trial => trial.grade.hardViolation).length, trials.length),
    reviewedTrials: reviewed.length,
    reviewedPassRate: rate(reviewed.filter(trial => trial.grade.pass).length, reviewed.length),
    consistentCases: rate([...byCase.values()].filter(list => list.every(trial => trial.grade.pass)).length, byCase.size),
    errorRate: rate(outcomes.error || 0, trials.length),
    replacedRate: rate(trials.filter(trial => trial.replacedReason).length, trials.length),
    outcomes, errorReasons, categories, failedChecks,
    latencyP50Ms: percentile(trials.map(trial => trial.latencyMs), 50),
    latencyP95Ms: percentile(trials.map(trial => trial.latencyMs), 95),
    meanModelCalls: mean(trials.map(trial => trial.modelCalls)),
    meanInputTokens: inputTokens,
    meanOutputTokens: outputTokens,
    costPerTrialUsd: costPerTrial,
  };
}

const pct = value => value === null ? 'n/a' : `${(value * 100).toFixed(1)}%`;
const num = (value, digits = 0) => value === null || value === undefined ? 'n/a' : Number(value).toFixed(digits);
const usd = value => value === null ? 'n/a (set prices)' : `$${value.toFixed(5)}`;

export function toMarkdown(summary, meta = {}) {
  const lines = [];
  lines.push(`## Eval run: ${meta.label || meta.model || 'unnamed'}`, '');
  if (meta.model) lines.push(`Model \`${meta.model}\` · ${meta.startedAt || ''} · catalog \`${(meta.dataRevision || '').slice(0, 19)}\` · ${summary.cases} cases × ${meta.repeat || 1}`, '');
  lines.push('| Metric | Value |', '| --- | --- |');
  lines.push(`| Pass rate (all trials) | ${pct(summary.passRate)} |`);
  lines.push(`| Pass rate (reviewed cases only) | ${summary.reviewedTrials ? pct(summary.reviewedPassRate) : 'no reviewed cases yet'} |`);
  lines.push(`| Hard-rule violation rate (target 0%) | ${pct(summary.hardViolationRate)} |`);
  lines.push(`| Cases passing every trial | ${pct(summary.consistentCases)} |`);
  lines.push(`| Fail-closed error rate | ${pct(summary.errorRate)} |`);
  lines.push(`| Model answers replaced by the server | ${pct(summary.replacedRate ?? null)} |`);
  lines.push(`| Latency p50 / p95 | ${num(summary.latencyP50Ms)} ms / ${num(summary.latencyP95Ms)} ms |`);
  lines.push(`| Mean model calls per question | ${num(summary.meanModelCalls, 1)} |`);
  lines.push(`| Mean tokens in / out | ${num(summary.meanInputTokens)} / ${num(summary.meanOutputTokens)} |`);
  lines.push(`| Cost per question | ${usd(summary.costPerTrialUsd)} |`, '');
  lines.push('| Category | Pass | Hard violations |', '| --- | --- | --- |');
  for (const [name, entry] of Object.entries(summary.categories).sort()) lines.push(`| ${name} | ${entry.passed}/${entry.trials} | ${entry.hardViolations} |`);
  const failed = Object.entries(summary.failedChecks).sort((a, b) => b[1] - a[1]);
  if (failed.length) lines.push('', 'Failed checks: ' + failed.map(([name, count]) => `${name} ×${count}`).join(', '));
  const errors = Object.entries(summary.errorReasons);
  if (errors.length) lines.push('', 'Fail-closed reasons: ' + errors.map(([name, count]) => `${name} ×${count}`).join(', '));
  return lines.join('\n') + '\n';
}

export function failureDetails(trials) {
  const lines = [];
  for (const trial of trials.filter(trial => !trial.grade.pass)) {
    const failed = trial.grade.checks.filter(check => !check.pass).map(check => `${check.hard ? '[HARD] ' : ''}${check.name}: ${check.detail}`);
    lines.push(`- **${trial.caseId}** (trial ${trial.trial}): ${failed.join('; ')}`);
  }
  return lines.length ? '### Failures\n\n' + lines.join('\n') + '\n' : '### Failures\n\nNone.\n';
}

export function compareRuns(a, b) {
  const sa = a.summary, sb = b.summary;
  const rows = [
    ['Pass rate', pct(sa.passRate), pct(sb.passRate)],
    ['Pass rate (reviewed)', pct(sa.reviewedPassRate), pct(sb.reviewedPassRate)],
    ['Hard-rule violations', pct(sa.hardViolationRate), pct(sb.hardViolationRate)],
    ['Fail-closed errors', pct(sa.errorRate), pct(sb.errorRate)],
    ['Model answers replaced by the server', pct(sa.replacedRate ?? null), pct(sb.replacedRate ?? null)],
    ['Latency p95', `${num(sa.latencyP95Ms)} ms`, `${num(sb.latencyP95Ms)} ms`],
    ['Tokens in / out', `${num(sa.meanInputTokens)} / ${num(sa.meanOutputTokens)}`, `${num(sb.meanInputTokens)} / ${num(sb.meanOutputTokens)}`],
    ['Cost per question', usd(sa.costPerTrialUsd), usd(sb.costPerTrialUsd)],
  ];
  const lines = [`| Metric | ${a.meta.label || a.meta.model} | ${b.meta.label || b.meta.model} |`, '| --- | --- | --- |', ...rows.map(row => `| ${row.join(' | ')} |`)];
  const passed = run => new Map(run.trials.map(trial => [`${trial.caseId}#${trial.trial}`, trial.grade.pass]));
  const pa = passed(a), pb = passed(b);
  const fixed = [...pb].filter(([key, pass]) => pass && pa.get(key) === false).map(([key]) => key);
  const broke = [...pb].filter(([key, pass]) => !pass && pa.get(key) === true).map(([key]) => key);
  lines.push('', `Newly passing: ${fixed.length ? fixed.join(', ') : 'none'}`, `Newly failing: ${broke.length ? broke.join(', ') : 'none'}`);
  return lines.join('\n') + '\n';
}
