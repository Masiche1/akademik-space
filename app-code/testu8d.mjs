for (const f of ['lesson-u8-equiv2.ts','lesson-u8-equiv.ts','lesson-u8-simplify-equiv.ts']) {
  const m = await import('./src/content/courses/shared-practice-bank/unit-8/'+f);
  for (const q of m.lesson.questions) {
    if ((q.stem||'').includes('difference of')) {
      console.log(q.id, '|', q.stem.slice(0,140));
      console.log('  ans:', q.markscheme?.finalAnswer);
    }
  }
}
// verify a few fracof orig answers
const m2 = await import('./src/content/courses/shared-practice-bank/unit-8/lesson-u8-fracof.ts');
for (const q of m2.lesson.questions.slice(-12,-2)) {
  console.log(q.id, '|', q.stem.slice(0,80), '=>', q.markscheme?.finalAnswer);
}
