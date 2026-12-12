// Temporary helper: emits TypeScript literal text for figure/question objects.
export function emitStr(s) {
  return JSON.stringify(s);
}

export function emit(v, ind) {
  const pad = " ".repeat(ind);
  const padIn = " ".repeat(ind + 2);
  if (v === null || v === undefined) return "null";
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  if (typeof v === "string") return emitStr(v);
  if (Array.isArray(v)) {
    if (v.length === 0) return "[]";
    const items = v.map((x) => padIn + emit(x, ind + 2));
    return "[\n" + items.join(",\n") + ",\n" + pad + "]";
  }
  const keys = Object.keys(v);
  if (keys.length === 0) return "{}";
  const props = keys.map((k) => {
    const key = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
    return padIn + key + ": " + emit(v[k], ind + 2);
  });
  return "{\n" + props.join(",\n") + ",\n" + pad + "}";
}

export function questionLines(q, idText, ind) {
  const pad = " ".repeat(ind);
  const pad2 = " ".repeat(ind + 2);
  const pad3 = " ".repeat(ind + 4);
  const pad4 = " ".repeat(ind + 6);
  const lines = [];
  lines.push(pad + "{");
  lines.push(pad2 + `id: ${emitStr(idText)}, difficulty: ${emitStr(q.difficulty)}, totalMarks: ${q.totalMarks},`);
  lines.push(pad2 + "stem: " + emitStr(q.stem) + ",");
  if (q.figure) {
    lines.push(pad2 + "figure: " + emit(q.figure, ind + 2) + ",");
  }
  const r = q.response;
  if (r.type === "open") {
    lines.push(pad2 + 'response: { type: "open" },');
  } else if (r.type === "mcq") {
    lines.push(pad2 + 'response: { type: "mcq", choices: [');
    for (const c of r.choices) {
      lines.push(pad3 + `{ id: ${emitStr(c.id)}, text: ${emitStr(c.text)} },`);
    }
    lines.push(pad3 + `], correctChoiceId: ${emitStr(r.correctChoiceId)} },`);
  } else if (r.type === "numeric") {
    const parts = r.parts
      .map((p) => {
        let s = `{ label: ${emitStr(p.label)}, answer: ${p.answer}`;
        if (p.unit !== undefined) s += `, unit: ${emitStr(p.unit)}`;
        if (p.tolerance !== undefined) s += `, tolerance: ${p.tolerance}`;
        s += " }";
        return s;
      })
      .join(", ");
    const unordered = r.unordered ? ", unordered: true" : "";
    lines.push(pad2 + `response: { type: "numeric", parts: [${parts}]${unordered} },`);
  }
  const ms = q.markscheme;
  lines.push(pad2 + "markscheme: {");
  lines.push(pad3 + "principles: [");
  for (const p of ms.principles) {
    lines.push(pad4 + `{ kind: ${emitStr(p.kind)}, name: ${emitStr(p.name)}, statement: ${emitStr(p.statement)} },`);
  }
  lines.push(pad3 + "],");
  lines.push(pad3 + "steps: [");
  for (const s of ms.steps) {
    let step = `{ reasoning: ${emitStr(s.reasoning)}`;
    if (s.working !== undefined) step += `, working: ${emitStr(s.working)}`;
    step += `, marks: ${s.marks}, markCode: ${emitStr(s.markCode)} }`;
    lines.push(pad4 + step + ",");
  }
  lines.push(pad3 + "],");
  lines.push(pad3 + `finalAnswer: ${emitStr(ms.finalAnswer)},`);
  if (ms.commonErrors && ms.commonErrors.length) {
    lines.push(pad3 + "commonErrors: [" + ms.commonErrors.map(emitStr).join(", ") + "],");
  }
  lines.push(pad2 + "},");
  lines.push(pad + "},");
  return lines;
}
