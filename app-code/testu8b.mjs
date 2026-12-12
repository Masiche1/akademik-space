import { readdirSync } from 'fs';
const dir = './src/content/courses/shared-practice-bank/unit-8';
const files = readdirSync(dir).filter(f => f.startsWith('lesson-') && !['lesson-u8-decimals.ts','lesson-u8-integers.ts','lesson-u8-percent.ts'].includes(f));
const samples = [];
for (const f of files) {
  const m = await import('./src/content/courses/shared-practice-bank/unit-8/' + f);
  const qs = m.lesson.questions;
  // sample: first, middle, last + a few random
  const idx = [0, Math.floor(qs.length/2), qs.length-1, 5, 17];
  for (const i of idx) if (qs[i] && !samples.find(s=>s.q===qs[i])) samples.push({f, q: qs[i]});
}
for (const {f, q} of samples.slice(0, 40)) {
  console.log(f.replace('lesson-','').replace('.ts',''), '|', q.id, '|', q.stem.slice(0,70).replace(/\n/g,' '), '=>', q.markscheme.finalAnswer);
}
