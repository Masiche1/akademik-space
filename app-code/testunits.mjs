import { sharedPracticeBank } from './src/content/courses/shared-practice-bank/index.ts';
for (const u of sharedPracticeBank.units) {
  let n = 0;
  for (const l of u.lessons) for (const c of l.concepts) n += c.questions.length;
  console.log(u.id, u.title?.slice(0,40), n);
}
