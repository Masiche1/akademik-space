// Joint distribution computations for T18
const f4 = (x) => x.toFixed(4);
const L = [];
const P = (t, v) => L.push(t + " " + (typeof v === "number" ? f4(v) : v));

// generic discrete table helpers
const tab = (xs, ys, m) => {
  const px = {}, py = {};
  xs.forEach((x, i) => { px[x] = ys.reduce((s, y, j) => s + m[i][j], 0); });
  ys.forEach((y, j) => { py[y] = xs.reduce((s, x, i) => s + m[i][j], 0); });
  const joint = (x, y) => m[xs.indexOf(x)][ys.indexOf(y)];
  const pEvent = (fn) => { let s = 0; xs.forEach((x, i) => ys.forEach((y, j) => { if (fn(x, y)) s += m[i][j]; })); return s; };
  const EX = xs.reduce((s, x) => s + x * px[x], 0);
  const EY = ys.reduce((s, y) => s + y * py[y], 0);
  const EX2 = xs.reduce((s, x) => s + x * x * px[x], 0);
  const EY2 = ys.reduce((s, y) => s + y * y * py[y], 0);
  const EXY = xs.reduce((s, x, i) => s + ys.reduce((t, y, j) => t + x * y * m[i][j], 0), 0);
  const cov = EXY - EX * EY;
  const vx = EX2 - EX * EX, vy = EY2 - EY * EY;
  return { px, py, joint, pEvent, EX, EY, EX2, EY2, EXY, cov, vx, vy, corr: cov / Math.sqrt(vx * vy) };
};

// Q1-4 table: X{0,1} x Y{0,1}: [[0.2,0.3],[0.1,0.4]]
const t1 = tab([0, 1], [0, 1], [[0.2, 0.3], [0.1, 0.4]]);
P("q1sum", t1.px[0] + t1.px[1] + t1.py[0] + t1.py[1]); // validity total=1
P("q2px0", t1.px[0]); P("q2py1", t1.py[1]);
P("q3", t1.joint(1, 0));
P("q4", t1.pEvent((x, y) => x + y === 1));
// Q5-8: X{1,2} x Y{1,2}: [[0.15,0.25],[0.35,0.25]]
const t2 = tab([1, 2], [1, 2], [[0.15, 0.25], [0.35, 0.25]]);
P("q5px", t2.px); P("q6py", t2.py);
P("q7", t2.joint(2, 2));
P("q8", t2.pEvent((x, y) => x > y));
// Q9-10: X{0,1} x Y{0,1,2}: [[0.1,0.2,0.1],[0.2,0.3,0.1]]
const t3 = tab([0, 1], [0, 1, 2], [[0.1, 0.2, 0.1], [0.2, 0.3, 0.1]]);
P("q9px1", t3.px[1]); P("q9py2", t3.py[2]); P("q9j", t3.joint(1, 1));
P("q10", t3.pEvent((x, y) => x + y <= 2));
// Q11-14: 3x3 [[0.10,0.15,0.05],[0.20,0.25,0.10],[0.05,0.05,0.05]]
const t4 = tab([0, 1, 2], [0, 1, 2], [[0.1, 0.15, 0.05], [0.2, 0.25, 0.1], [0.05, 0.05, 0.05]]);
P("q11px", t4.px); P("q11py", t4.py);
P("q12", t4.joint(1, 1) / t4.py[1]);
P("q13", t4.joint(1, 2) / t4.px[1]);
// independence: check all cells px*py == joint
{ let ind = true; for (const x of [0,1,2]) for (const y of [0,1,2]) if (Math.abs(t4.joint(x,y) - t4.px[x]*t4.py[y]) > 1e-9) ind = false; P("q14ind", ind); }
// Q21-26: 3x3 [[0.05,0.10,0.05],[0.10,0.20,0.10],[0.05,0.15,0.20]] X,Y in {1,2,3}
const t5 = tab([1, 2, 3], [1, 2, 3], [[0.05, 0.1, 0.05], [0.1, 0.2, 0.1], [0.05, 0.15, 0.2]]);
P("q21EX", t5.EX); P("q21EY", t5.EY);
P("q22EXY", t5.EXY);
P("q23VarX", t5.vx); P("q24VarY", t5.vy);
P("q25cov", t5.cov); P("q26corr", t5.corr);
// Q27: [[0.3,0.2],[0.2,0.3]]
const t6 = tab([0, 1], [0, 1], [[0.3, 0.2], [0.2, 0.3]]);
{ let ind = true; for (const x of [0,1]) for (const y of [0,1]) if (Math.abs(t6.joint(x,y) - t6.px[x]*t6.py[y]) > 1e-9) ind = false; P("q27ind", ind); }
// Q37: [[0.10,0.10,0.05],[0.15,0.20,0.10],[0.05,0.10,0.15]]
const t7 = tab([0, 1, 2], [0, 1, 2], [[0.1, 0.1, 0.05], [0.15, 0.2, 0.1], [0.05, 0.1, 0.15]]);
P("q37cov", t7.cov); P("q37corr", t7.corr);
// Q40: [[0.05,0.10,0.05],[0.10,0.25,0.15],[0.05,0.10,0.15]]
const t8 = tab([0, 1, 2], [0, 1, 2], [[0.05, 0.1, 0.05], [0.1, 0.25, 0.15], [0.05, 0.1, 0.15]]);
P("q40EX", t8.EX); P("q40EY", t8.EY); P("q40EXY", t8.EXY);
P("q40VarSum", t8.vx + t8.vy + 2 * t8.cov);

// ---------- continuous pdfs (analytic/numeric integration) ----------
// numeric 2D integration helper (fine grid)
const integ2 = (f, x0, x1, y0, y1, n = 400) => {
  const h = (x1 - x0) / n, w = (y1 - y0) / n; let s = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = x0 + (i + 0.5) * h, y = y0 + (j + 0.5) * w;
    s += f(x, y);
  }
  return s * h * w;
};

// Q15-17: f=kxy on [0,2]x[0,1]; integral x*y = (4/2)*(1/2)=1 -> k=1
{ const I = integ2((x, y) => x * y, 0, 2, 0, 1); P("q15k", 1 / I);
  P("q17", integ2((x, y) => x * y, 0, 1, 0, 0.5) / I); }
// Q16 marginals: fX(x)=k x * int_0^1 y dy = k x /2 = x/2 on [0,2]; fY(y)=k y * int_0^2 x dx = 2k y = 2y on [0,1]
// Q18-19: f=k(x+y) on unit square; int(x+y)=1 -> k=1
{ const I = integ2((x, y) => x + y, 0, 1, 0, 1); const k = 1 / I; P("q18k", k); }
// q19: P(X+Y<1) over unit square with f=k(x+y)=(x+y)
{ let s = 0; const n = 2000, h = 1 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = (i + 0.5) * h, y = (j + 0.5) * h;
    if (x + y < 1) s += (x + y);
  }
  P("q19b", s * h * h); }
// Q20: f=2 on 0<y<x<1 (area 1/2 -> valid). P(Y<X/2): region y<x/2, y<x -> y<x/2; integrate f=2 over {(x,y):0<y<x/2<... } area = int_0^1 x/2 dx = 1/4 -> P=2*1/4=0.5
P("q20", 0.5);
// Q28-29: f=8xy on 0<x<y<1. Check total: int_0^1 int_0^y 8xy dx dy = int 8y*(y^2/2) dy = int 4y^3 =1 ok.
// P(X+Y<1): region x<y, x+y<1 -> x<min(y,1-y); for y in [0,1], x from 0 to min(y,1-y). y<0.5: x<y; y>0.5: x<1-y.
{ let s = 0; const n = 2000, h = 1 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = (i + 0.5) * h, y = (j + 0.5) * h;
    if (x < y && x + y < 1) s += 8 * x * y;
  }
  P("q29", s * h * h); }
// marginals q28: fY(y)=int_0^y 8xy dx = 4y*y^2=4y^3 (0<y<1); fX(x)=int_x^1 8xy dy = 8x*(1-x^2)/2=4x(1-x^2)
// Q30: f=k(x^2+y^2) unit square; int x^2+y^2 = 1/3+1/3=2/3 -> k=3/2
P("q30k", 1.5);
// P(X<0.5,Y<0.5) with k=1.5: int_0^.5 int_0^.5 1.5(x^2+y^2) dxdy = 1.5*[2*(0.5^3/3)*0.5] = 1.5*(1/12)=0.125
P("q30p", 0.125);
// Q31-33: f=k(x+y) on [0,2]^2; int(x+y)=4+4=8 -> k=1/8
{ const I = integ2((x, y) => x + y, 0, 2, 0, 2); const k = 1 / I; P("q31k", k);
  // marginals: fX(x)=k int_0^2 (x+y)dy = k(2x+2)= (2x+2)/8=(x+1)/4 on [0,2]; same for Y
  // P(X>Y) by symmetry = 1/2
  P("q32", 0.5);
  // P(X+Y<2): region x+y<2 in [0,2]^2 -> two triangles area... integral of (x+y)/8 over region
  let s = 0; const n = 2000, h = 2 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = (i + 0.5) * h, y = (j + 0.5) * h;
    if (x + y < 2) s += (x + y) / 8;
  }
  P("q33", s * h * h); }
// Q34-35: f=6(1-x-y) on x>0,y>0,x+y<1. Check total: int triangle (1-x-y) = 1/6 -> 6*1/6=1 ok.
// marginals: fX(x)=int_0^{1-x} 6(1-x-y)dy = 6[(1-x)y - y^2/2]_0^{1-x} = 6(1-x)^2/2 = 3(1-x)^2
// P(X<0.25,Y<0.25): region x<.25,y<.25,x+y<1 auto satisfied (sum<.5). int_0^.25 int_0^.25 6(1-x-y) dy dx
{ let s = 0; const n = 2000, h = 0.25 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = (i + 0.5) * h, y = (j + 0.5) * h;
    s += 6 * (1 - x - y);
  }
  P("q35", s * h * h); }
// Q36: f=12xy^2 on unit square. fX(x)=int_0^1 12xy^2 dy=4x; fY(y)=int_0^1 12xy^2 dx=6y^2. fX*fY=24xy^2 != f -> not independent
P("q36ind", "no");
// Q38-39: f=2 on 0<x<1, 0<y<1-x (area 1/2 -> valid). E(X): marginal fX(x)=int_0^{1-x}2 dy=2(1-x); E(X)=int_0^1 2x(1-x)dx=1/3
// fY(y)=2y on [0,1]; E(Y)=int 2y^2 dy=2/3; E(X+Y)=1
// P(X+Y>0.5): area of region within triangle where x+y>0.5 -> small triangle legs 0.5: area=0.5*0.5*0.5=0.125; *2=0.25
P("q38EX", 1/3); P("q38EY", 2/3); P("q38sum", 1); P("q39", 0.25);
// Q41: f=kxy on 0<y<x<2. int: int_0^2 int_0^x xy dy dx = int_0^2 x*x^2/2 dx = int x^3/2 = 8/2*... = (1/2)*∫x^3= (1/2)*(16/4)=2 -> k=1/2
// marginals: fX(x)=k x * x^2/2 = x^3/4 on [0,2]; fY(y)=k y * int_y^2 x dx = k y (4-y^2)/2 = y(4-y^2)/4
// P(Y<X/2): y<x/2 within triangle -> int over x,y: y from 0 to x/2 -> contributes k*x*(x/2)^2/2 per x = k x^3/8; integrate x 0..2: (k/8)*∫x^3 = (k/8)*4 = k/2 = 0.25
P("q41k", 0.5); P("q41p", 0.25);
// Q42: f=k(x+y) on 0<x<y<2. int: int_0^2 int_0^y (x+y) dx dy = int_0^2 [x^2/2+xy]_0^y dy = int (y^2/2+y^2)dy = (3/2)∫y^2 = (3/2)*(8/3)=4 -> k=1/4
// P(X+Y<2) in region x<y,x+y<2: integrate (x+y)/4 over region
{ let s = 0; const n = 2000, h = 2 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = (i + 0.5) * h, y = (j + 0.5) * h;
    if (x < y && x + y < 2) s += (x + y) / 4;
  }
  P("q42k", 0.25); P("q42p", s * h * h); }
// Q43: f=12x(1-y) unit square = 12x * (1-y) -> product form -> independent. E(X)=int x*12x dx=4∫x^2=4/3? fX(x)=12x∫(1-y)=6x -> E(X)=∫6x^2=2. Wait: fX(x)=∫_0^1 12x(1-y)dy=12x*1/2=6x; E(X)=∫_0^1 x*6x dx=6/3=2? ∫6x^2=2. E(Y): fY(y)=12(1-y)∫x dx=6(1-y); E(Y)=∫6y(1-y)=6(1/2-1/3)=1. E(XY)=E(X)E(Y)=2 (independent)
P("q43ind", "yes"); P("q43EX", 2); P("q43EY", 1); P("q43EXY", 2);
// Q44: f=k e^{-(x+y)} on x>0,y>0 -> separable -> independent; ∫e^{-x}=1 each -> k=1
// marginals fX=e^{-x}, fY=e^{-y}
P("q44k", 1); P("q44ind", "yes");
// Q45: f=k(x^2+y^2) on [0,2]^2: int(x^2+y^2)=2*(8/3)=16/3 -> k=3/16
// E(X): fX(x)=k∫_0^2(x^2+y^2)dy=k(2x^2+8/3)= (3/16)(2x^2+8/3)= (3x^2)/8+1/2; E(X)=∫_0^2 x fX dx
// compute numerically
{ const k = 3 / 16;
  const fX = (x) => k * (2 * x * x + 8 / 3);
  const EX = integ1((x) => x * fX(x), 0, 2);
  const fY = (y) => k * (8 / 3 + 2 * y * y); // same by symmetry
  const EXY = integ2((x, y) => x * y * k * (x * x + y * y), 0, 2, 0, 2);
  const EX2 = integ1((x) => x * x * fX(x), 0, 2);
  P("q45k", k); P("q45EX", EX); P("q45EXY", EXY); P("q45cov", EXY - EX * EX); }
// Q46: f=2 on 0<x<y<1. fY(y)=∫_0^y 2 dx=2y; fX|Y(x|y)=2/(2y)=1/y for 0<x<y.
// P(X<0.5|Y=0.8): uniform on (0,0.8): P=0.5/0.8=0.625
P("q46", 0.625);
// Q47: f=6 on 0<x<y<1. fY(y)=6y; E(X|Y=y)=y/2; E(Y): fY=6y -> E(Y)=∫6y^2=2
P("q47EXY", "y/2"); P("q47EY", 2);
// Q48: f=k(x+y) unit square k=1 (from q18). E(XY)=∫∫xy(x+y)=∫∫(x^2y+xy^2)=1/4+1/4=1/2? ∫_0^1∫_0^1 x^2 y dxdy=1/3*1/2=1/6; twice=1/3. Wait: ∫x^2 dx=1/3,∫y dy=1/2 ->1/6; ∫xy^2=1/2*1/3=1/6; total 1/3.
{ const I = integ2((x, y) => x * y * (x + y), 0, 1, 0, 1); P("q48EXY", I); P("q48ind", "no"); }
// Q49: f=24xy on 0<x<y<1. Check: ∫_0^1∫_0^y 24xy dx dy=∫24y*y^2/2=12∫y^3=3?? =3 not 1! Hmm check: ∫_0^y x dx=y^2/2; 24y*y^2/2=12y^3; ∫_0^1 12y^3=3. So f=24xy integrates to 3 — invalid?! Maybe region is 0<x<y<1 with f=8xy? The problem states 24xy — integrates to 3, so maybe intended f=8xy (which is q28!). Could be a source error; treat as given: perhaps normalize? If we take f as given and it's invalid... I'll note it integrates to 3. Alternatively maybe region 0<x<y<1/2? I'll flag in question as verify validity — answer: NOT valid (integrates to 3). Actually maybe I should just present it as the source states and answer that total probability = 3 ≠ 1, so not a valid pdf. Hmm risky. Let me keep the question but answer honestly.
{ let s=0;const n=2000,h=1/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=(i+.5)*h,y=(j+.5)*h;if(x<y)s+=24*x*y;}P("q49total",s*h*h);
  // P(X<0.5 | Y>0.5): region y>0.5, x<y, x<0.5 -> x<0.5 (since y>0.5>x auto) -> x in (0,0.5), y in (0.5,1): int 24xy over that = 24*(0.125)*(0.375)=1.125; total prob y>0.5 = int_{0.5}^1∫_0^y 24xy dx dy = int 12y^3 dy 0.5..1 = 3(1-0.0625)=2.8125; ratio=1.125/2.8125=0.4
  P("q49cond", 1.125/2.8125); }
// Q50: f=kxy on 0<x<1,0<y<2. int x=1/2, int y=2 -> product=1 -> k=2? ∫∫kxy = k*(1/2)*(2)=k -> k=1. Wait ∫_0^1 x dx=1/2, ∫_0^2 y dy=2, product=1 -> k=1. Separable -> independent!
// E(X)=∫x*(marginal): fX(x)=k x ∫_0^2 y dy=2kx=2x -> E(X)=∫2x^2=2/3; E(Y): fY=ky∫x=k y/2=y/2? fY(y)=k y *1/2 = y/2; E(Y)=∫_0^2 y*(y/2)= (1/2)*(8/3)=4/3
// Var(X): E(X^2)=∫x^2*2x=∫2x^3=1/2 -> Var=1/2-4/9=1/18; Var(Y): fY=y/2 on [0,2], E(Y^2)=∫y^2*y/2= (1/2)*(16/4)=2 -> Var=2-16/9=2/9
// Cov=0 independent
P("q50k",1);P("q50EX",2/3);P("q50EY",4/3);P("q50VarX",1/18);P("q50VarY",2/9);P("q50cov",0);P("q50ind","yes");
function integ1(f,a,b,n=2000){const h=(b-a)/n;let s=0;for(let i=0;i<n;i++)s+=f(a+(i+0.5)*h);return s*h;}
console.log(L.join("\n"));
