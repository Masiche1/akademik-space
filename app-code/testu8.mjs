import { readdirSync } from 'fs';
const dir = './src/content/courses/shared-practice-bank/unit-8';
let total = 0;
const ids = new Set();
const dups = [];
for (const f of readdirSync(dir).filter(f => f.startsWith('lesson-'))) {
  try {
    const m = await import('./src/content/courses/shared-practice-bank/unit-8/' + f);
    const les = m.lesson;
    const qs = les.questions || [];
    let bad = 0;
    for (const q of qs) {
      total++;
      if (ids.has(q.id)) dups.push(q.id);
      ids.add(q.id);
      if (!q.markscheme || !q.markscheme.steps || q.markscheme.steps.length === 0) bad++;
      if (!q.markscheme?.finalAnswer) bad++;
    }
    console.log(f, qs.length, 'questions', bad ? `BAD:${bad}` : 'ok');
  } catch (e) {
    console.log(f, 'IMPORT FAIL:', e.message);
  }
}
console.log('TOTAL', total, 'dups:', dups.length ? dups.slice(0, 10) : 'none');
