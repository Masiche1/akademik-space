import { readdirSync } from 'fs';
const dir = './src/content/courses/shared-practice-bank/unit-8';
let shown = 0;
for (const f of readdirSync(dir).filter(f => f.startsWith('lesson-u8-dec') || f.startsWith('lesson-u8-frac-dec'))) {
  const m = await import('./src/content/courses/shared-practice-bank/unit-8/' + f);
  const qs = m.lesson.questions;
  // sample: first of each set-ish + any suspicious answers
  for (const q of [qs[0], qs[Math.floor(qs.length/2)], qs[qs.length-1]]) {
    if (shown++ > 40) break;
    console.log(q.id, '|', (q.stem||'').slice(0,55).replace(/\n/g,' '), '=>', q.markscheme?.finalAnswer);
  }
}
// hunt bad answers: empty, 'NaN', 'undefined', '..' 
for (const f of readdirSync(dir).filter(f => f.includes('dec'))) {
  const m = await import('./src/content/courses/shared-practice-bank/unit-8/' + f);
  for (const q of m.lesson.questions) {
    const fa = q.markscheme?.finalAnswer || '';
    if (!fa || /NaN|undefined|\.\.\.|\\\\/.test(fa) && !fa.includes('overline')) {
      console.log('SUSPECT', q.id, JSON.stringify(fa.slice(0,60)));
    }
  }
}
