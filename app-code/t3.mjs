for (const [f, ids] of [['lesson-u8-frac-dec-mul.ts',['bank-u8-frac-dec-mul-q200']],['lesson-u8-dec-convert.ts',['bank-u8-dec-convert-q110']]]) {
  const m = await import('./src/content/courses/shared-practice-bank/unit-8/'+f);
  for (const q of m.lesson.questions) {
    if (ids.includes(q.id)) {
      console.log(q.id); console.log('STEM:', q.stem); console.log('ANS:', q.markscheme.finalAnswer);
      console.log('STEPS:', JSON.stringify(q.markscheme.steps).slice(0,600)); console.log('---');
    }
  }
}
