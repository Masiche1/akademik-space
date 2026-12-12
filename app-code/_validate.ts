import { parseSys, solveSys2, parseLin3, solveSys3 } from "./src/content/courses/shared-practice-bank/unit-7/syslib.ts";
import data from "./_sets.json" with { type: "json" };
for (const [strand, sets] of Object.entries(data)) {
  for (const s of sets as any[]) {
    if (!s.num) continue;
    for (const it of s.items ?? []) {
      if (!it.eqs) continue;
      try {
        if (it.eqs.length === 3) {
          const rows = it.eqs.map(parseLin3);
          const r = solveSys3(rows);
          console.log(strand, "set"+s.num, "q"+it.q, "3x3", r.sol ? "ok" : "NOSOL");
        } else {
          const sys = parseSys(it.eqs);
          const sol = solveSys2(sys);
          const vs = ["a","b","c","d","k"].filter(v=>it.eqs.join("").includes(v));
          console.log(strand, "set"+s.num, "q"+it.q, sol.kind, sol.kind==="unique"?`x=${sol.x.n}/${sol.x.d} y=${sol.y.n}/${sol.y.d}`:"", vs.length?"PARAM?":"");
        }
      } catch(e){ console.log(strand,"set"+s.num,"q"+it.q,"ERR",(e as Error).message.slice(0,80)); }
    }
  }
}
