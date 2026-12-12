import { applyFile } from "./hl-enrich-lib.mjs";

const files = {

// ============================== UNIT 1 ==============================

"ib-phys-hl-1/unit-1/lesson-1-1.ts": {
  sections: [
    String.raw`labeledFigure({width:460,height:200,shapes:[{t:"rect",x:30,y:70,w:160,h:75,rx:8,fill:"#dbeafe",stroke:"#334155",strokeWidth:2},{t:"rect",x:270,y:70,w:160,h:75,rx:8,fill:"#dcfce7",stroke:"#334155",strokeWidth:2}],labels:[{text:"frame S (ground) + clocks",at:[110,165],anchor:"middle"},{text:"frame S' moving at V",at:[350,165],anchor:"middle"}],caption:"Two inertial frames in relative motion."})`,
    String.raw`compareTables({title:"Galilean (classical)",columns:["quantity","same in all frames"],rows:[["velocity","adds: v = v' + V"],["time interval","same"],["length","same"]]},{title:"Einstein (special relativity)",columns:["quantity","behaviour"],rows:[["speed of light","c in every frame"],["time interval","dilated (moving clocks slow)"],["length","contracted along motion"]]},{caption:"Galilean relativity vs special relativity."})`,
    String.raw`graphFigure({x:[0,1],y:[0,8],grid:true,axes:true,series:[{kind:"points",points:[[0,1],[0.5,1.1547],[0.8,1.6667],[0.9,2.294],[0.95,3.203],[0.99,7.089]],label:"\\gamma",color:"#2563eb"}],points:[{at:[0.8,1.6667],label:"0.8c -> 1.67"},{at:[0.9,2.294],label:"0.9c -> 2.29"}],caption:"Lorentz factor vs speed as a fraction of c."})`,
    String.raw`labeledFigure({width:460,height:190,shapes:[{t:"rect",x:40,y:70,w:330,h:34,rx:6,fill:"#dbeafe",stroke:"#334155",strokeWidth:2},{t:"rect",x:40,y:120,w:200,h:34,rx:6,fill:"#fef3c7",stroke:"#334155",strokeWidth:2}],labels:[{text:"L0 = proper length (rest frame)",at:[205,70],target:[205,52],anchor:"middle"},{text:"L = L0/gamma (moving frame)",at:[140,120],target:[140,102],anchor:"middle"},{text:"motion",at:[390,140],anchor:"middle"}],caption:"Length contraction along the direction of motion."})`,
    String.raw`labeledFigure({width:460,height:190,shapes:[{t:"circle",cx:90,cy:95,r:30,fill:"#fef3c7",stroke:"#334155",strokeWidth:2},{t:"rect",x:230,y:60,w:170,h:70,rx:8,fill:"#dbeafe",stroke:"#334155",strokeWidth:2}],labels:[{text:"moving clock runs slow",at:[90,150],anchor:"middle"},{text:"Delta t = gamma Delta t0",at:[315,130],target:[315,112],anchor:"middle"},{text:"train at 0.8c",at:[315,45],target:[300,60],anchor:"middle"}],caption:"Time dilation: the moving clock ticks slower."})`,
    String.raw`labeledFigure({width:460,height:190,shapes:[{t:"circle",cx:80,cy:100,r:16,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2},{t:"circle",cx:190,cy:100,r:10,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2},{t:"circle",cx:300,cy:100,r:5,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2}],labels:[{text:"proper frame: full lifetime",at:[80,150],anchor:"middle"},{text:"moving frame: time dilated",at:[190,150],anchor:"middle"},{text:"Earth frame: length contracted",at:[300,150],anchor:"middle"}],caption:"Muon decay: the two effects are consistent views of one spacetime interval."})`,
  ],
  worked: [
    String.raw`vectorFigure({vectors:[{label:"train V = 30 m/s",deg:0,len:3},{label:"passenger v' = 1.5 m/s",deg:0,len:1.2}],resultant:{label:"v = 31.5 m/s",deg:0,len:3.4},view:{x:[-0.5,4.5],y:[-1.5,2.5]},caption:"Galilean addition: v = v' + V = 1.5 + 30 = 31.5 m/s."})`,
    String.raw`graphFigure({x:[0,1],y:[0,8],grid:true,axes:true,series:[{kind:"points",points:[[0,1],[0.5,1.1547],[0.8,1.6667],[0.9,2.294],[0.99,7.089]],label:"\\gamma",color:"#2563eb"}],points:[{at:[0.8,1.6667],label:"gamma = 1.67"}],caption:"Read gamma at v = 0.8c from the Lorentz-factor curve."})`,
  ],
  q: {
    "physhl-u1-gsr-q4": String.raw`vectorFigure({vectors:[{label:"ship A: 0.6c",deg:0,len:2.6},{label:"ship B: 0.6c opposite",deg:180,len:2.6}],view:{x:[-4,4],y:[-1.5,1.5]},caption:"Head-on approach at 0.6c each — use relativistic velocity addition."})`,
    "physhl-u1-gsr-q12": String.raw`graphFigure({x:[0,1],y:[0,4],grid:true,axes:true,series:[{kind:"points",points:[[0,1],[0.5,1.1547],[0.8,1.6667],[0.9,2.294],[0.99,7.089]],label:"\\gamma",color:"#2563eb"}],points:[{at:[0.866,2],label:"gamma = 2.0"}],caption:"Find the speed giving gamma = 2.0."})`,
    "physhl-u1-tl-q3": String.raw`labeledFigure({width:440,height:190,shapes:[{t:"circle",cx:80,cy:100,r:14,fill:"url(#g-rose)",stroke:"#334155",strokeWidth:2},{t:"rect",x:200,y:70,w:200,h:60,rx:8,fill:"#dbeafe",stroke:"#334155",strokeWidth:2}],labels:[{text:"muon at 0.995c",at:[80,150],anchor:"middle"},{text:"proper lifetime 2.2 us",at:[300,150],target:[300,132],anchor:"middle"},{text:"gamma ~ 10",at:[300,45],target:[300,70],anchor:"middle"}],caption:"Earth-frame lifetime is dilated by gamma."})`,
    "physhl-u1-tl-q13": String.raw`labeledFigure({width:460,height:180,shapes:[{t:"rect",x:40,y:65,w:380,h:32,rx:6,fill:"#dbeafe",stroke:"#334155",strokeWidth:2},{t:"rect",x:40,y:115,w:228,h:32,rx:6,fill:"#fef3c7",stroke:"#334155",strokeWidth:2}],labels:[{text:"L0 = 20 m proper",at:[230,65],target:[230,47],anchor:"middle"},{text:"L = 20/1.67 = 12 m",at:[154,115],target:[154,97],anchor:"middle"}],caption:"Rod carried at 0.8c contracts to 12 m."})`,
    "physhl-u1-tl-q16": String.raw`labeledFigure({width:460,height:190,shapes:[{t:"rect",x:50,y:80,w:80,h:50,rx:8,fill:"#dbeafe",stroke:"#334155",strokeWidth:2},{t:"circle",cx:390,y:105,r:16,fill:"url(#g-amber)",stroke:"#334155",strokeWidth:2}],labels:[{text:"ship at 0.8c",at:[90,150],anchor:"middle"},{text:"star 8.0 ly away",at:[390,150],anchor:"middle"},{text:"gamma = 1.67",at:[250,60],anchor:"middle"}],caption:"Earth measures 8 ly / 0.8c = 10 yr; ship measures less."})`,
  },
  newQ: String.raw`        {
          id: "physhl-u1-tl-q17",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The figure shows the Lorentz factor $\\gamma$ as a function of speed $v$ in units of $c$. (a) Read off the value of $\\gamma$ at $v = 0.8c$. (b) A rod of proper length $10$ m travels at this speed. Calculate its length in the Earth frame. (c) A clock on the same craft records a journey of $5.0$ yr. Calculate the time elapsed on Earth. (d) State which quantity is the proper length and proper time here.",
          figure: graphFigure({x:[0,1],y:[0,8],grid:true,axes:true,series:[{kind:"points",points:[[0,1],[0.5,1.1547],[0.8,1.6667],[0.9,2.294],[0.99,7.089]],label:"\\gamma",color:"#2563eb"}],points:[{at:[0.8,1.6667],label:"v = 0.8c, gamma = 1.67"},{at:[0.6,1.25],label:"0.6c -> 1.25"}],caption:"Lorentz factor against speed as a fraction of c."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Time dilation and length contraction", statement: "$\\Delta t = \\gamma \\Delta t_0$ and $L = L_0/\\gamma$ with $\\gamma = 1/\\sqrt{1-v^2/c^2}$." },
            ],
            steps: [
              { reasoning: "Read $\\gamma$ at $v = 0.8c$ from the graph.", working: "\\gamma = 1.67", marks: 1, markCode: "M" },
              { reasoning: "Apply $L = L_0/\\gamma$.", working: "L = \\frac{10}{1.67} = 6.0\\ \\text{m}", marks: 1, markCode: "M" },
              { reasoning: "Apply $\\Delta t = \\gamma \\Delta t_0$.", working: "\\Delta t = 1.67 \\times 5.0 = 8.4\\ \\text{yr}", marks: 1, markCode: "M" },
              { reasoning: "Identify the rest-frame quantities.", working: "\\text{Proper length and proper time are measured in the frame where they are at rest} = \\text{the craft frame}", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) $1.67$ (b) $6.0$ m (c) $8.4$ yr (d) craft/rest frame",
            commonErrors: ["Dividing instead of multiplying for time dilation, or forgetting that length contracts."],
          },
        }`,
},

"ib-phys-hl-1/unit-1/lesson-1-2.ts": {
  sections: [
    String.raw`leverFigure({leftDist:2,rightDist:1,caption:"Torque tau = F r sin(theta): force times perpendicular distance from pivot."})`,
    String.raw`labeledFigure({width:440,height:200,shapes:[{t:"rect",x:60,y:90,w:120,h:60,rx:8,fill:"#dbeafe",stroke:"#334155",strokeWidth:2},{t:"path",d:"M 60 120 L 20 60",stroke:"#dc2626",strokeWidth:3,fill:"none"}],labels:[{text:"lever arm r",at:[120,120],target:[120,155],anchor:"middle"},{text:"force F at angle theta",at:[30,45],target:[45,60],anchor:"middle"},{text:"pivot",at:[190,165],target:[185,152],anchor:"middle"}],caption:"Only the perpendicular component F sin(theta) produces torque."})`,
    String.raw`acctTable(["body","I about centre","ranking"],[["hoop, I = MR^2","1.00 MR^2","largest"],["solid disc, I = (1/2)MR^2","0.50 MR^2","middle"],["solid sphere, I = (2/5)MR^2","0.40 MR^2","smallest"]],{title:"Moment of inertia for same M and R",caption:"Mass distribution farther from the axis gives larger I."})`,
    String.raw`processFigure([{title:"Torque tau = Fr"},{title:"tau = I alpha"},{title:"alpha = angular acceleration"},{title:"omega builds up"}],{layout:"row",caption:"Rotational analogue of F = ma."})`,
    String.raw`labeledFigure({width:440,height:190,shapes:[{t:"circle",cx:90,cy:95,r:26,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2},{t:"path",d:"M 130 95 L 220 60",stroke:"#dc2626",strokeWidth:3,fill:"none"},{t:"path",d:"M 130 95 L 220 130",stroke:"#dc2626",strokeWidth:3,fill:"none"}],labels:[{text:"arms out: large I, slow spin",at:[90,150],anchor:"middle"},{text:"arms in: small I",at:[290,45],anchor:"middle"},{text:"L = I omega conserved",at:[290,160],anchor:"middle"}],caption:"Skater pulls arms in: I falls so omega rises."})`,
    String.raw`labeledFigure({width:460,height:200,shapes:[{t:"circle",cx:120,cy:110,r:55,fill:"none",stroke:"#334155",strokeWidth:3},{t:"circle",cx:300,cy:110,r:20,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2},{t:"path",d:"M 120 55 A 55 55 0 0 1 175 75",stroke:"#16a34a",strokeWidth:3,fill:"none"}],labels:[{text:"child moves inward",at:[120,190],anchor:"middle"},{text:"I decreases",at:[300,160],anchor:"middle"},{text:"omega increases",at:[250,40],anchor:"middle"}],caption:"Angular momentum L = mvr is conserved."})`,
  ],
  worked: [
    String.raw`leverFigure({leftDist:1.5,rightDist:0.5,caption:"tau = 40 N x 0.25 m = 10 N m."})`,
    String.raw`graphFigure({x:[0,25],y:[0,10],grid:true,axes:true,series:[{kind:"points",points:[[0,0],[20,10]],label:"L = I\\omega",color:"#2563eb"}],points:[{at:[20,10],label:"I = 0.5, omega = 20"}],caption:"Angular momentum L = I omega for the flywheel."})`,
  ],
  q: {
    "physhl-u1-torque-q3": String.raw`leverFigure({leftDist:0.5,rightDist:0.35,caption:"Metre rule pivoted at 30 cm: weight 2 N at 50 cm left, 5 N at 50 cm right."})`,
    "physhl-u1-torque-q9": String.raw`leverFigure({leftDist:0.25,rightDist:0.1,caption:"tau = F r = 40 N x 0.25 m = 10 N m."})`,
    "physhl-u1-torque-q12": String.raw`labeledFigure({width:460,height:190,shapes:[{t:"rect",x:200,y:90,w:60,h:16,rx:4,fill:"#334155"},{t:"rect",x:60,y:70,w:80,h:40,rx:6,fill:"#dbeafe",stroke:"#334155",strokeWidth:2},{t:"rect",x:320,y:70,w:80,h:40,rx:6,fill:"#fef3c7",stroke:"#334155",strokeWidth:2}],labels:[{text:"pivot",at:[230,130],anchor:"middle"},{text:"300 N at 1.2 m left",at:[100,150],anchor:"middle"},{text:"child 2 on right",at:[360,150],anchor:"middle"}],caption:"Balance clockwise and anticlockwise moments."})`,
    "physhl-u1-torque-q16": String.raw`labeledFigure({width:440,height:190,shapes:[{t:"circle",cx:150,cy:100,r:55,fill:"none",stroke:"#334155",strokeWidth:3},{t:"path",d:"M 150 45 L 150 20",stroke:"#dc2626",strokeWidth:3,fill:"none"}],labels:[{text:"hoop I = MR^2",at:[150,175],anchor:"middle"},{text:"tangential force F",at:[160,15],anchor:"middle"},{text:"tau = Fr",at:[270,100],anchor:"middle"}],caption:"Tangential pull on the hoop rim."})`,
    "physhl-u1-am-q9": String.raw`graphFigure({x:[0,25],y:[0,15],grid:true,axes:true,series:[{kind:"points",points:[[0,0],[20,10]],label:"L = I\\omega",color:"#2563eb"}],points:[{at:[20,10],label:"L = 10 J s"}],caption:"L = I omega with I = 0.50 kg m^2, omega = 20 rad/s."})`,
    "physhl-u1-am-q13": String.raw`processFigure([{title:"tau = 50 N m"},{title:"I = 2.0 kg m^2"},{title:"t = 0.40 s"},{title:"Delta L = tau t"}],{layout:"row",caption:"Impulse of torque changes angular momentum."})`,
    "physhl-u1-am-q16": String.raw`labeledFigure({width:460,height:190,shapes:[{t:"circle",cx:140,cy:105,r:60,fill:"none",stroke:"#334155",strokeWidth:3},{t:"circle",cx:140,cy:105,r:18,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2},{t:"path",d:"M 200 105 A 60 60 0 0 1 195 60",stroke:"#16a34a",strokeWidth:3,fill:"none"}],labels:[{text:"stool + person spin",at:[140,185],anchor:"middle"},{text:"person moves inward",at:[300,60],anchor:"middle"},{text:"omega increases",at:[300,150],anchor:"middle"}],caption:"Person on rotating stool: L conserved."})`,
  },
  newQ: String.raw`        {
          id: "physhl-u1-am-q17",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The figure shows a merry-go-round of moment of inertia $200$ kg m$^2$ spinning at $0.50$ rad s$^{-1}$ with a child of mass $30$ kg standing at the rim of radius $2.0$ m. The child then moves to a radius of $1.0$ m. (a) Calculate the initial angular momentum. (b) Calculate the child's contribution to the moment of inertia at the rim. (c) Calculate the new angular speed after the child moves in. (d) State the principle used.",
          figure: labeledFigure({width:460,height:200,shapes:[{t:"circle",cx:150,cy:105,r:70,fill:"none",stroke:"#334155",strokeWidth:3},{t:"circle",cx:150,cy:105,r:16,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2},{t:"path",d:"M 210 60 A 70 70 0 0 1 220 100",stroke:"#16a34a",strokeWidth:3,fill:"none"},{t:"circle",cx:212,cy:52,r:10,fill:"#fef3c7",stroke:"#334155",strokeWidth:2}],labels:[{text:"I = 200 kg m^2, omega = 0.50 rad/s",at:[150,190],anchor:"middle"},{text:"child m = 30 kg",at:[330,50],anchor:"middle"},{text:"moves from r = 2.0 m to 1.0 m",at:[330,140],anchor:"middle"}],caption:"Angular momentum is conserved as the child moves inward."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Angular momentum", statement: "$L = I\\omega$ is conserved when no external torque acts." },
            ],
            steps: [
              { reasoning: "Initial angular momentum of the system.", working: "L = 200 \\times 0.50 = 100\\ \\text{kg m}^2\\text{rad/s}", marks: 1, markCode: "M" },
              { reasoning: "Child's moment of inertia at rim $mr^2$.", working: "I_{child} = 30 \\times 2.0^2 = 120\\ \\text{kg m}^2", marks: 1, markCode: "M" },
              { reasoning: "Set $L$ constant: $100 = (200 + 30 \\times 1.0^2)\\,\\omega$.", working: "\\omega = \\frac{100}{230} = 0.43\\ \\text{rad/s}", marks: 1, markCode: "M" },
              { reasoning: "Name the conservation law.", working: "\\text{Conservation of angular momentum (no external torque)}", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) $100$ kg m² rad/s (b) $120$ kg m² (c) $0.43$ rad/s (d) conservation of angular momentum",
            commonErrors: ["Using only the merry-go-round's I and ignoring the child's contribution."],
          },
        }`,
},

"ib-phys-hl-1/unit-1/lesson-1-3.ts": {
  sections: [
    String.raw`inclinedPlaneFigure({caption:"Rolling without slipping: static friction provides the torque that spins the object up."})`,
    String.raw`acctTable(["object","I","KE_rot fraction"],[["hoop","MR^2","1/2"],["solid cylinder","(1/2)MR^2","1/3"],["solid sphere","(2/5)MR^2","2/7"]],{title:"Rolling objects, same M and R",caption:"Smaller I means more energy goes into translation."})`,
    String.raw`curveGraph({xLabel:"omega (rad/s)",yLabel:"KE_rot (J)",x:[0,25],y:[0,60],points:[[0,0],[5,3.1],[10,12.6],[15,28.3],[20,50.3],[25,78.5]],markPoints:[{at:[20,50.3],label:"I = 0.25"}],caption:"Rotational KE = (1/2) I omega^2 — parabola in omega."})`,
    String.raw`labeledFigure({width:440,height:190,shapes:[{t:"circle",cx:120,cy:110,r:40,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2.5},{t:"path",d:"M 120 70 L 120 40",stroke:"#dc2626",strokeWidth:3,fill:"none"},{t:"path",d:"M 75 150 A 40 40 0 0 0 165 150",stroke:"#16a34a",strokeWidth:2.5,fill:"none"}],labels:[{text:"v = omega r",at:[120,175],anchor:"middle"},{text:"contact point instantaneously at rest",at:[120,30],anchor:"middle"},{text:"rolling wheel",at:[270,100],anchor:"middle"}],caption:"Rolling without slipping links v and omega."})`,
    String.raw`processFigure([{title:"mgh lost"},{title:"KE_trans = (1/2)mv^2"},{title:"KE_rot = (1/2)I omega^2"},{title:"v = omega r links them"}],{layout:"row",caption:"Energy conservation for rolling down an incline."})`,
    String.raw`inclinedPlaneFigure({caption:"A sphere launched up a rough incline: friction both decelerates translation and spins it down."})`,
  ],
  worked: [
    String.raw`graphFigure({x:[0,25],y:[0,80],grid:true,axes:true,series:[{kind:"points",points:[[0,0],[20,50]],label:"KE = (1/2)I\\omega^2",color:"#2563eb"}],points:[{at:[20,50],label:"I = 0.25, omega = 20"}],caption:"KE_rot = (1/2)(0.25)(20)^2 = 50 J."})`,
    String.raw`curveGraph({xLabel:"v (m/s)",yLabel:"KE_total (J)",x:[0,8],y:[0,120],points:[[0,0],[2,10],[4,40],[5,62.5],[6,90],[8,160]],markPoints:[{at:[5,62.5],label:"v = 5 m/s"}],caption:"Total KE = (1/2)mv^2 + (1/2)I omega^2 for the rolling disc."})`,
  ],
  q: {
    "physhl-u1-rke-q9": String.raw`graphFigure({x:[0,25],y:[0,80],grid:true,axes:true,series:[{kind:"points",points:[[0,0],[15,22.5]],label:"KE = (1/2)I\\omega^2",color:"#2563eb"}],points:[{at:[15,22.5],label:"I = 0.40, omega = 15"}],caption:"Rotational KE of the wheel."})`,
    "physhl-u1-rke-q10": String.raw`labeledFigure({width:440,height:190,shapes:[{t:"circle",cx:110,cy:100,r:38,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2.5},{t:"path",d:"M 110 62 L 110 30",stroke:"#dc2626",strokeWidth:3,fill:"none"},{t:"path",d:"M 70 145 A 38 38 0 0 0 150 145",stroke:"#16a34a",strokeWidth:2.5,fill:"none"}],labels:[{text:"v = 5.0 m/s",at:[110,170],anchor:"middle"},{text:"disc I = (1/2)MR^2",at:[270,80],anchor:"middle"},{text:"omega = v/R = 25 rad/s",at:[270,140],anchor:"middle"}],caption:"Total KE = translational + rotational."})`,
    "physhl-u1-rke-q11": String.raw`inclinedPlaneFigure({caption:"Solid cylinder rolls from rest through vertical height h — compare with sliding."})`,
    "physhl-u1-rke-q13": String.raw`inclinedPlaneFigure({caption:"Solid sphere, I = (2/5)MR^2, released from rest down the incline."})`,
    "physhl-u1-roll-q9": String.raw`labeledFigure({width:440,height:180,shapes:[{t:"circle",cx:120,cy:100,r:42,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2.5},{t:"path",d:"M 120 58 L 120 25",stroke:"#dc2626",strokeWidth:3,fill:"none"}],labels:[{text:"r = 0.35 m",at:[120,160],anchor:"middle"},{text:"v = 7.0 m/s",at:[250,80],anchor:"middle"},{text:"omega = v/r",at:[250,140],anchor:"middle"}],caption:"omega = v/r = 7.0/0.35 = 20 rad/s."})`,
    "physhl-u1-roll-q10": String.raw`labeledFigure({width:440,height:180,shapes:[{t:"circle",cx:120,cy:100,r:36,fill:"none",stroke:"#334155",strokeWidth:3},{t:"path",d:"M 120 64 L 120 30",stroke:"#dc2626",strokeWidth:3,fill:"none"},{t:"path",d:"M 84 140 A 36 36 0 0 0 156 140",stroke:"#16a34a",strokeWidth:2.5,fill:"none"}],labels:[{text:"hoop r = 0.25 m",at:[120,160],anchor:"middle"},{text:"omega = 40 rad/s",at:[260,80],anchor:"middle"},{text:"v = omega r",at:[260,140],anchor:"middle"}],caption:"v = omega r = 40 x 0.25 = 10 m/s."})`,
    "physhl-u1-roll-q12": String.raw`labeledFigure({width:460,height:190,shapes:[{t:"circle",cx:120,cy:105,r:38,fill:"none",stroke:"#334155",strokeWidth:3},{t:"circle",cx:320,cy:105,r:38,fill:"none",stroke:"#334155",strokeWidth:3},{t:"path",d:"M 40 170 L 400 170",stroke:"#334155",strokeWidth:2.5}],labels:[{text:"solid disc I = (1/2)MR^2",at:[120,165],anchor:"middle"},{text:"hoop I = MR^2",at:[320,165],anchor:"middle"},{text:"same incline, same release",at:[230,60],anchor:"middle"}],caption:"Different I means different speeds at the bottom."})`,
    "physhl-u1-roll-q16": String.raw`inclinedPlaneFigure({caption:"Solid sphere R = 0.12 m rolls from rest — find v at the bottom."})`,
  },
  newQ: String.raw`        {
          id: "physhl-u1-roll-q17",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The figure shows a solid sphere of mass $2.0$ kg and radius $0.10$ m ($I = \\frac{2}{5}MR^2$) released from rest at the top of a rough incline through a vertical height $h = 1.8$ m. (a) State the energy transformation. (b) Write an expression for the total kinetic energy at the bottom in terms of $v$, using $\\omega = v/r$. (c) Calculate the speed at the bottom. (d) State the fraction of the total KE that is rotational. (Use $g = 9.81$ m s$^{-2}$.)",
          figure: inclinedPlaneFigure({caption:"Solid sphere released from rest through vertical height h = 1.8 m."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Rolling energy", statement: "$Mgh = \\frac{1}{2}Mv^2 + \\frac{1}{2}I\\omega^2$ with $\\omega = v/r$." },
            ],
            steps: [
              { reasoning: "State the energy change.", working: "\\text{gravitational PE} \\to \\text{translational KE} + \\text{rotational KE}", marks: 1, markCode: "M" },
              { reasoning: "Substitute $I$ and $\\omega = v/r$.", working: "Mgh = \\frac{1}{2}Mv^2 + \\frac{1}{2}\\left(\\frac{2}{5}MR^2\\right)\\left(\\frac{v}{R}\\right)^2 = \\frac{7}{10}Mv^2", marks: 1, markCode: "M" },
              { reasoning: "Solve for $v$.", working: "v = \\sqrt{\\frac{10gh}{7}} = \\sqrt{\\frac{10 \\times 9.81 \\times 1.8}{7}} = 5.0\\ \\text{m/s}", marks: 1, markCode: "M" },
              { reasoning: "Rotational fraction $= (2/7)/(1) $ of total KE i.e. $\\frac{1}{7}Mv^2 / \\frac{7}{10}Mv^2$.", working: "\\text{fraction} = \\frac{2}{7} \\approx 0.29", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) $mgh \\to$ KE (b) $\\frac{7}{10}Mv^2$ (c) $5.0$ m/s (d) $2/7 \\approx 0.29$",
            commonErrors: ["Ignoring the rotational KE term or using $I = MR^2$ for a solid sphere."],
          },
        }`,
},

};

for (const [rel, data] of Object.entries(files)) applyFile(rel, data);
