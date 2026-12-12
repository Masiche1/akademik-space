const erf=(x)=>{const s=x<0?-1:1;x=Math.abs(x);const t=1/(1+0.3275911*x);const y=1-(((((1.061405429*t-1.453152027)*t+1.421413741)*t-0.284496736)*t+0.254829592)*t)*Math.exp(-x*x);return s*y};
const ncdf=(z)=>0.5*(1+erf(z/Math.SQRT2));
console.log('q48',(1-ncdf(10/Math.sqrt(369))).toFixed(4));
console.log('q50',(1-ncdf((0-50)/Math.sqrt(164))).toFixed(4));
