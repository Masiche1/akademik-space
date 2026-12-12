for (const f of ['idx-laws','idx-frac','idx-eq','idx-adv']) {
  const m = await import(`./src/content/courses/shared-practice-bank/unit-10/lesson-u10-${f}.ts`);
  const qs = m.lesson.questions;
  console.log(`=== ${f}: ${qs.length} ===`);
  // print every 5th + first 3
  const idxs = [...new Set([0,1,2,Math.floor(qs.length/4),Math.floor(qs.length/2),qs.length-2,qs.length-1])];
  for (const i of idxs.sort((a,b)=>a-b)) {
    const q = qs[i];
    console.log(q.id, '|', q.stem.slice(0,80).replace(/\n/g,' '));
    console.log('   =>', q.markscheme.finalAnswer);
  }
}
