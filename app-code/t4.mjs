const m = await import('./src/content/courses/shared-practice-bank/unit-8/lesson-u8-frac-dec-mul.ts');
for (const q of m.lesson.questions) {
  if ((q.stem||'').includes('ascending') || (q.stem||'').includes('descending')) {
    console.log(q.id, '|', q.stem.slice(0,90));
    console.log('  =>', q.markscheme.finalAnswer);
  }
}
