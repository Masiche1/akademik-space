import { parseLin } from "./src/content/courses/shared-practice-bank/unit-7/syslib.ts";
for (const s of ["2x+y=11","x/2+y/3=5","(1/2)x+(2/3)y=4","0.5x+1.5y=7","3(x+y)=12","x-2y=-3","-x+y=5","(x+y)/2=4","2x=2y+6"]) {
  try { const l=parseLin(s); console.log(s,"=> a="+l.a.n+"/"+l.a.d,"b="+l.b.n+"/"+l.b.d,"e="+l.e.n+"/"+l.e.d); }
  catch(e){ console.log(s,"ERR",(e as Error).message); }
}
