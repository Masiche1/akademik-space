let total = 0;
for (const f of ['idx-laws','idx-frac','idx-eq','idx-adv']) {
  const m = await import(`./src/content/courses/shared-practice-bank/unit-10/lesson-u10-${f}.ts`);
  const qs = m.lesson.questions;
  total += qs.length;
  const bad = qs.filter(q => !q.markscheme?.finalAnswer || q.markscheme.steps.length === 0);
  console.log(f, qs.length, 'questions,', bad.length, 'bad');
  // spot check every ~7th
  for (let i = 0; i < qs.length; i += Math.max(1, Math.floor(qs.length/6))) {
    const q = qs[i];
    console.log(' ', q.stem.slice(0,70).replace(/\s+/g,' '), '=>', q.markscheme.finalAnswer);
  }
}
console.log('TOTAL', total);
