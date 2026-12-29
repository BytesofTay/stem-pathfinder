// Runs eval cases through the real chat service. The model is wrapped with a
// middleware that records token usage, finish reasons and tool calls per model
// call, so nothing in the production code path changes for evals.
import { wrapLanguageModel } from 'ai';
import { createChatService, ChatUnavailableError } from '../../netlify/functions/lib/chat-core.mjs';
import { requestFor } from './cases.mjs';
import { gradeCase } from './graders.mjs';

function instrument(model, calls) {
  return wrapLanguageModel({
    model,
    middleware: {
      specificationVersion: 'v4',
      wrapGenerate: async ({ doGenerate }) => {
        const started = Date.now();
        const result = await doGenerate();
        calls.push({
          ms: Date.now() - started,
          inputTokens: result.usage?.inputTokens?.total ?? null,
          cachedInputTokens: result.usage?.inputTokens?.cacheRead ?? null,
          outputTokens: result.usage?.outputTokens?.total ?? null,
          finishReason: result.finishReason?.unified ?? null,
          toolInputs: (result.content || []).filter(part => part.type === 'tool-call').map(part => ({ tool: part.toolName, input: part.input })),
          toolCalls: (result.content || []).filter(part => part.type === 'tool-call').map(part => part.toolName),
        });
        return result;
      },
    },
  });
}

/** The minimal shape that is saved to disk and graded, so saved runs can be regraded after labels change. */
export function storedObservation(observed) {
  if (observed.kind === 'error') return { kind: 'error', reason: observed.reason, code: observed.code };
  const { result } = observed;
  return {
    kind: observed.kind,
    result: {
      answer: result.answer,
      programs: result.programs.map(program => ({ schoolId: program.schoolId, programId: program.programId })),
      citations: result.citations.map(citation => ({ id: citation.id, url: citation.url })),
      actions: result.actions,
    },
  };
}

const sum = (values) => values.some(value => value === null) ? null : values.reduce((total, value) => total + value, 0);

/**
 * Runs each case `repeat` times, one request at a time.
 * createModel() must return a fresh AI SDK language model for each trial.
 */
export async function runEval({ cases, createModel, defaultNow, repeat = 1, timeoutMs, onTrial = () => {} }) {
  const trials = [];
  for (const item of cases) {
    for (let trial = 1; trial <= repeat; trial++) {
      const calls = [];
      let failureEvent = null;
      const chat = createChatService({
        model: instrument(createModel(), calls),
        now: () => new Date(item.now || defaultNow || Date.now()),
        diagnosticLogger: event => { failureEvent = event; },
        ...(timeoutMs ? { timeoutMs } : {}),
      });
      const started = Date.now();
      let observed;
      try {
        const result = await chat(requestFor(item));
        observed = { kind: result.answerKind, result };
      } catch (error) {
        if (!(error instanceof ChatUnavailableError)) throw error;
        observed = { kind: 'error', reason: error.reason, code: error.code, diagnostics: failureEvent };
      }
      const stored = storedObservation(observed);
      const record = {
        caseId: item.id, category: item.category, reviewed: item.reviewed, trial,
        latencyMs: Date.now() - started,
        modelCalls: calls.length,
        inputTokens: sum(calls.map(call => call.inputTokens)),
        cachedInputTokens: sum(calls.map(call => call.cachedInputTokens ?? 0)),
        outputTokens: sum(calls.map(call => call.outputTokens)),
        toolCalls: calls.flatMap(call => call.toolCalls),
        toolInputs: calls.flatMap(call => call.toolInputs),
        // Set when the server replaced the model's answer instead of returning an error.
        ...(observed.kind !== 'error' && failureEvent ? { replacedReason: failureEvent.reason } : {}),
        observed: stored,
        grade: gradeCase(item, stored),
      };
      trials.push(record);
      onTrial(record);
    }
  }
  return trials;
}
