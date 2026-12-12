// Question/response/markscheme builders for the figure-question injector.

export const num = (label, answer, unit) => ({
  type: "numeric",
  parts: [{ label, answer, ...(unit ? { unit } : {}) }],
});

export const numParts = (parts, unordered) => ({
  type: "numeric",
  parts: parts.map((p) => ({ label: p[0], answer: p[1], ...(p[2] ? { unit: p[2] } : {}) })),
  ...(unordered ? { unordered: true } : {}),
});

export const mcq = (choices, correctChoiceId) => ({
  type: "mcq",
  choices: choices.map((c) => ({ id: c[0], text: c[1] })),
  correctChoiceId,
});

/** Raw markscheme parts: MS(principle, steps, commonErrors?).
 *  steps: array of strings (1 mark each) or [reasoning, working?, marks?, markCode?].
 *  The apply script derives `finalAnswer` from the question response. */
export const MS = (principle, steps, commonErrors) => ({ principle, steps, commonErrors });
