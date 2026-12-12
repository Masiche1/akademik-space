const ts=require('typescript');const fs=require('fs');const path=require('path');
const dirs=['us-math-prek','us-math-g7','us-math-g8','ib-ai-hl-1','ib-ai-hl-2','ib-ai-sl-1','ib-ai-sl-2','ib-cas','pyp-maths','edx-maths-y10','edx-maths-y11','edx-primary-maths-y2','edx-primary-maths-y4','edx-ial-further-maths','edx-ias-further-maths','cie-o-level-maths','shared-practice-bank','myp-maths-y3','myp-maths-std-y4','myp-maths-std-y5','myp-maths-ext-y5'];
let bad=0,checked=0;
for(const d of dirs){const root=path.join('src/content/courses',d);
 (function walk(p){for(const e of fs.readdirSync(p,{withFileTypes:true})){const fp=path.join(p,e.name);
  if(e.isDirectory())walk(fp);else if(e.name.endsWith('.ts')){checked++;
   const src=fs.readFileSync(fp,'utf8');
   const sf=ts.createSourceFile(fp,src,ts.ScriptTarget.Latest,true);
   const errs=sf.parseDiagnostics||[];
   if(errs.length){bad++;console.log(fp,'->',errs.slice(0,2).map(x=>{const q=sf.getLineAndCharacterOfPosition(x.start);return (q.line+1)+':'+(q.character+1)+' '+ts.flattenDiagnosticMessageText(x.messageText,' ').slice(0,60);}).join(' | '));}
  }}})(root);}
console.log('checked',checked,'bad',bad);
