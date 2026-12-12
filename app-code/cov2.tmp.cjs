const fs=require('fs'),path=require('path');
const dirs=['us-math-prek','us-math-g7','us-math-g8','statistics','precalculus','ib-aa-sl-2','ib-aa-hl-2','ib-ai-hl-1','ib-ai-hl-2','ib-ai-sl-1','ib-ai-sl-2','ib-cas','myp-maths-y3','myp-maths-std-y4','myp-maths-std-y5','myp-maths-ext-y5','pyp-maths','edx-maths-y8','edx-maths-y9','edx-maths-y10','edx-maths-y11','edx-primary-maths-y2','edx-primary-maths-y4','edx-ial-pure-maths','edx-ial-further-maths','edx-ias-maths','edx-ias-pure-maths','edx-ias-further-maths','cie-igcse-maths-core','cie-ls-maths','cie-o-level-maths','cie-pre-u-maths','cie-primary-maths','shared-practice-bank'];
for(const d of dirs){
 const root=path.join('src/content/courses',d);
 if(!fs.existsSync(root)){console.log('MISSING',d);continue;}
 let total=0,withfig=0;
 (function walk(p){for(const e of fs.readdirSync(p,{withFileTypes:true})){const fp=path.join(p,e.name);
  if(e.isDirectory())walk(fp);else if(/^lesson-.*\.ts$/.test(e.name)){total++;
   if(fs.readFileSync(fp,'utf8').includes('figure:'))withfig++;}}})(root);
 console.log(String(withfig).padStart(3)+'/'+String(total).padEnd(4),d);
}
