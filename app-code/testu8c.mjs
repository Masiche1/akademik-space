const files = ['lesson-u8-equiv2.ts','lesson-u8-fracof.ts','lesson-u8-add.ts'];
for (const f of files) {
  const m = await import('./src/content/courses/shared-practice-bank/unit-8/'+f);
  for (const q of m.lesson.questions) {
    const fa = q.markscheme?.finalAnswer||'';
    if (fa.includes('\\') || fa.includes('user ====') || fa.includes('-21')) {
      console.log(f, q.id, JSON.stringify(fa.slice(0,80)));
    }
  }
}
// check fracof last item stem
const m2 = await import('./src/content/courses/shared-practice-bank/unit-8/lesson-u8-fracof.ts');
const last = m2.lesson.questions[m2.lesson.questions.length-1];
console.log('LAST:', last.id, last.stem.slice(0,120));
