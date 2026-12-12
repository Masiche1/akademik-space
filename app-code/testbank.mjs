import { sharedPracticeBank } from './src/content/courses/shared-practice-bank/index.ts';
let n = 0;
const ids = new Set();
const dups = [];
for (const u of sharedPracticeBank.units) {
  for (const l of u.lessons) {
    for (const c of l.concepts) {
      for (const q of c.questions) {
        n++;
        if (ids.has(q.id)) dups.push(q.id);
        ids.add(q.id);
      }
    }
  }
}
console.log('bank total:', n, 'dups:', dups.length ? dups.slice(0,10) : 'none');
