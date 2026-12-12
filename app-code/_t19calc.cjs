function stats(vals, probs) {
  let E = 0, E2 = 0;
  for (let i = 0; i < vals.length; i++) { E += vals[i] * probs[i]; E2 += vals[i] * vals[i] * probs[i]; }
  return { E, E2, Var: E2 - E * E };
}
const show = (n, r) => console.log(n, JSON.stringify(r));

// q1
show('q1', stats([1,2,3,4],[0.1,0.2,0.4,0.3]));
// q4
show('q4', stats([0,1,2,3],[0.2,0.3,0.3,0.2]));
// q11
show('q11', stats([0,1,2,3,4],[0.15,0.2,0.3,0.25,0.1]));
// q13 k,2k,3k x=1,2,3
{ const k = 1/6; const vals=[1,2,3], pr=[k,2*k,3*k]; show('q13', stats(vals,pr)); }
// q21
show('q21', stats([-2,-1,0,1,2],[0.1,0.2,0.4,0.2,0.1]));
// q31 P=k(x+1), x=0..4
{ const w=[1,2,3,4,5]; const k=1/w.reduce((a,b)=>a+b,0); const vals=[0,1,2,3,4]; const pr=w.map(x=>k*x); show('q31 k='+k, stats(vals,pr)); }
// q39
show('q39', stats([-100,0,200,500],[0.2,0.3,0.4,0.1]));
// q49 P=k(2x+1) x=0..3
{ const w=[1,3,5,7]; const k=1/w.reduce((a,b)=>a+b,0); const vals=[0,1,2,3]; const pr=w.map(x=>k*x); const r=stats(vals,pr);
  console.log('q49', JSON.stringify({...r,k}));
  // Y=5-3X
  const E=5-3*r.E, V=9*r.Var; console.log('q49Y', E, V); }
// continuous
function cstats(f, lo, hi, n=2000000) {
  const h=(hi-lo)/n; let Z=0,E=0,E2=0;
  for(let i=0;i<n;i++){const x=lo+(i+0.5)*h; const w=f(x); Z+=w; E+=x*w; E2+=x*x*w;}
  E/=Z; E2/=Z; return {k:1/Z,E,Var:E2-E*E};
}
show('q22', cstats(x=>x,0,2));
show('q23', cstats(x=>1-x,0,1));
show('q32', cstats(x=>x*x,0,3));
show('q33', cstats(x=>4-x*x,0,2));
show('q41', cstats(x=>x*(2-x),0,2));
// q42 exp: k=2 rate2 -> E=0.5 Var=0.25 exact
// misc
console.log('q27 sd', Math.sqrt(500*500+800*800));
console.log('q37 varS', 25*144);
console.log('q44 sd', Math.sqrt(18));
console.log('q46 sd', Math.sqrt(2500*164));
console.log('q50 sd', Math.sqrt(288));
console.log('q18', 100/6-20/6);
