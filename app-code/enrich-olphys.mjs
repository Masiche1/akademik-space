import fs from "node:fs";
import path from "node:path";

const base = path.resolve("src/content/courses/cie-o-level-physics");

const files = {
  "unit-1/lesson-1-1.ts": {
    sections: [
      `graphFigure({x:[0,10],y:[0,50],series:[{kind:"points",points:[[0,0],[10,50]],label:"distance"}],caption:"Distance-time graph: gradient gives speed."})`,
      `vectorFigure({vectors:[{label:"velocity",deg:20,len:2.4},{label:"force",deg:110,len:2}],resultant:{label:"resultant",deg:45,len:2.8},caption:"Vectors have magnitude and direction."})`,
      `graphFigure({x:[0,5],y:[10,30],series:[{kind:"points",points:[[0,10],[5,30]],label:"v=u+at"}],points:[{at:[0,10],label:"u"},{at:[5,30],label:"v"}],caption:"Velocity-time gradient gives acceleration."})`,
      `graphFigure({x:[0,10],y:[0,50],series:[{kind:"points",points:[[0,0],[5,25],[10,50]],label:"distance"}],caption:"Gradient = speed."})`,
      `graphFigure({x:[0,10],y:[0,20],series:[{kind:"points",points:[[0,10],[10,20]],label:"velocity"}],caption:"Gradient = acceleration; area = distance."})`,
      `graphFigure({x:[0,10],y:[0,20],series:[{kind:"points",points:[[0,0],[4,8],[10,8]],label:"steady then constant"},{kind:"points",points:[[0,4],[4,12],[10,4]],label:"speed up then slow"}],caption:"Compare distance-time and velocity-time sketches."})`,
    ],
    worked: [
      `graphFigure({x:[0,5],y:[0,30],series:[{kind:"points",points:[[0,10],[5,30]],label:"v"}],points:[{at:[0,10],label:"u=10 m/s"},{at:[5,30],label:"v=30 m/s"}],caption:"a=(v-u)/t from the v-t gradient."})`,
      `graphFigure({x:[0,5],y:[0,20],series:[{kind:"points",points:[[0,0],[5,20]],label:"v"}],points:[{at:[5,20],label:"v=20 m/s"}],caption:"Area under v-t = distance travelled."})`,
    ],
    q: {
      "olphys-u1-motion-quantities-q2": `graphFigure({x:[0,50],y:[0,400],series:[{kind:"points",points:[[0,0],[50,400]],label:"s-t"}],caption:"Runner: 400 m in 50 s."})`,
      "olphys-u1-motion-quantities-q3": `graphFigure({x:[0,6],y:[0,12],series:[{kind:"points",points:[[0,0],[6,12]],label:"v-t"}],caption:"Velocity rises from 0 to 12 m/s in 6 s."})`,
      "olphys-u1-motion-graphs-q3": `graphFigure({x:[0,10],y:[0,20],series:[{kind:"points",points:[[0,0],[4,20],[10,20]],label:"v"}],caption:"Accelerate for 4 s, then constant velocity."})`,
      "olphys-u1-motion-graphs-q12": `graphFigure({x:[0,4],y:[0,20],series:[{kind:"points",points:[[0,20],[4,0]],label:"v"}],caption:"Uniform deceleration from 20 m/s to rest."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u1-motion-graphs-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows a velocity-time graph for a cyclist. (a) Calculate the acceleration during the first 5 s. (b) Calculate the total distance travelled. (c) Calculate the average speed for the whole journey.",
          figure: graphFigure({x:[0,15],y:[0,20],series:[{kind:"points",points:[[0,0],[5,20],[15,20]],label:"v"}],points:[{at:[5,20],label:"20 m/s"},{at:[15,20],label:"constant"}],caption:"Velocity-time graph for the cyclist."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Motion graphs", statement: "$a$ = gradient of $v$-$t$; distance = area; average speed = total distance / total time." },
            ],
            steps: [
              { reasoning: "Read $u=0$, $v=20$ m/s and $t=5$ s from the graph.", working: "u = 0,\\ v = 20\\ \\text{m/s},\\ t = 5\\ \\text{s}", marks: 1, markCode: "M" },
              { reasoning: "Use $a=(v-u)/t$.", working: "a = \\frac{20-0}{5}", marks: 1, markCode: "M" },
              { reasoning: "Calculate acceleration and area under the graph.", working: "a = 4\\ \\text{m/s}^2;\\ s = \\frac{1}{2}\\times5\\times20 + 20\\times10", marks: 1, markCode: "M" },
              { reasoning: "State distance and average speed with units.", working: "s = 250\\ \\text{m},\\ v_{avg} = \\frac{250}{15} = 16.7\\ \\text{m/s}", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) $4$ m/s² (b) $250$ m (c) $16.7$ m/s",
            commonErrors: ["Using the final velocity as average speed without finding the area."],
          },
        }`,
  },

  "unit-1/lesson-1-2.ts": {
    sections: [
      `labeledFigure({width:460,height:190,shapes:[{t:"rect",x:20,y:50,w:190,h:85,rx:10,fill:"#dbeafe",stroke:"#334155",strokeWidth:2},{t:"rect",x:250,y:50,w:190,h:85,rx:10,fill:"#dcfce7",stroke:"#334155",strokeWidth:2}],labels:[{text:"Scalar — magnitude only",at:[115,150],anchor:"middle"},{text:"Vector — magnitude + direction",at:[345,150],anchor:"middle"}],caption:"Compare scalar and vector quantities."})`,
      `vectorFigure({vectors:[{label:"20 m/s east",deg:0,len:2.6},{label:"50 N downward",deg:270,len:2.2},{label:"100 m north",deg:90,len:2.8}],view:{x:[-1,5],y:[-3,4]},caption:"Direction is essential for vectors."})`,
      `forceDiagram({body:{label:"mass m"},forces:[{label:"W=mg",deg:270,len:2.4}],caption:"Weight is the gravitational force on a mass."})`,
      `graphFigure({x:[0,3],y:[0,30],series:[{kind:"points",points:[[0,0],[1,9.8],[2,19.6],[3,29.4]],label:"free fall"}],caption:"In a vacuum, v-t is a straight line of gradient g."})`,
      `forceDiagram({body:{label:"mass m"},forces:[{label:"W=mg",deg:270,len:2.4}],view:{x:[-4,4],y:[-2,4]},caption:"Weight depends on g; mass does not."})`,
      `forceDiagram({body:{label:"falling object"},forces:[{label:"weight W",deg:270,len:2.6},{label:"air resistance",deg:90,len:1.7}],caption:"Drag opposes motion and increases with speed."})`,
    ],
    worked: [
      `forceDiagram({body:{label:"5 kg"},forces:[{label:"W=mg",deg:270,len:2.4}],caption:"W = mg = 5 × 9.8 = 49 N."})`,
      `graphFigure({x:[0,4],y:[0,20],series:[{kind:"points",points:[[0,0],[2,19.6]],label:"vacuum"},{kind:"points",points:[[0,0],[1,8],[2,12],[3,12],[4,12]],label:"with air"}],caption:"Without air resistance all objects share the same v-t gradient."})`,
    ],
    q: {
      "olphys-u1-scalars-vectors-q3": `forceDiagram({body:{label:"60 kg"},forces:[{label:"W=mg",deg:270,len:2.8}],caption:"W = 60 × 9.8 = 588 N on Earth."})`,
      "olphys-u1-scalars-vectors-q12": `vectorFigure({vectors:[{label:"Earth W=588 N",deg:270,len:2.4},{label:"Moon W=96 N",deg:90,len:1.6}],view:{x:[-1,3],y:[-3,2]},caption:"Same mass; different gravitational field strength."})`,
      "olphys-u1-free-fall-q3": `graphFigure({x:[0,6],y:[0,16],series:[{kind:"points",points:[[0,0],[1,9.8],[2,15],[3,15.5],[4,15.8],[5,16],[6,16]],label:"terminal velocity"}],caption:"Drag grows until it balances weight."})`,
      "olphys-u1-free-fall-q12": `forceDiagram({body:{label:"mass m"},forces:[{label:"W=mg",deg:270,len:2.4}],caption:"Weight changes with g while mass stays fixed."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u1-free-fall-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure compares the velocity-time graph of an object falling in a vacuum with the same object falling with air resistance. (a) Calculate the velocity after 2 s in a vacuum. (b) State the terminal velocity shown. (c) Explain why the two graphs differ.",
          figure: graphFigure({x:[0,6],y:[0,20],series:[{kind:"points",points:[[0,0],[2,19.6],[4,19.6]],label:"vacuum"},{kind:"points",points:[[0,0],[1,8],[2,12],[3,14],[4,15],[5,15.5],[6,15.8]],label:"air resistance"}],caption:"Vacuum: straight line. With air: curve level to terminal velocity."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Free fall", statement: "$v=gt$ in a vacuum; terminal velocity occurs when drag equals weight." },
            ],
            steps: [
              { reasoning: "Read $g=9.8$ m/s² and $t=2$ s.", working: "v = gt = 9.8 \\times 2", marks: 1, markCode: "M" },
              { reasoning: "Calculate vacuum velocity and read terminal velocity.", working: "v = 19.6\\ \\text{m/s};\\ v_t \\approx 16\\ \\text{m/s}", marks: 1, markCode: "A" },
              { reasoning: "Explain that air resistance increases until it balances weight.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) $19.6$ m/s (b) $16$ m/s (c) drag increases until it equals weight",
            commonErrors: ["Thinking terminal velocity means the object stops accelerating because gravity stops."],
          },
        }`,
  },

  "unit-1/lesson-1-3.ts": {
    sections: [
      `graphFigure({x:[0,10],y:[0,30],series:[{kind:"points",points:[[0,5],[10,25]],label:"v=u+at"}],caption:"Choose the suvat equation containing the known and unknown variables."})`,
      `processFigure([{title:"List u,v,a,s,t"},{title:"Find unknown"},{title:"Choose equation"},{title:"Substitute and solve"}],{layout:"row",caption:"Systematic suvat method."})`,
      `geo({view:{x:[-1,8],y:[-1,6]},elements:[{t:"line",through:[[-0.5,0],[7.5,0]]},{t:"curve",points:[[0,5],[2,4.2],[4,2.6],[6,0.6],[7,0]],smooth:true,arrow:true},{t:"circle",center:[7,0],r:0.2,fill:"url(#g-blue)"},{t:"segment",from:[7,0],to:[7,-0.8],arrow:true},{t:"label",at:[7.4,-0.8],text:"g",offset:[0.3,0]}],caption:"Dropped object: u=0 and a=g downward."})`,
      `graphFigure({x:[0,5],y:[0,30],series:[{kind:"points",points:[[0,10],[5,30]],label:"v"}],caption:"v=u+at gives a straight-line v-t graph."})`,
      `graphFigure({x:[0,10],y:[0,50],series:[{kind:"points",points:[[0,0],[10,50]],label:"s-t"}],caption:"Gradient of s-t gives speed."})`,
      `graphFigure({x:[0,12],y:[0,25],series:[{kind:"points",points:[[0,0],[4,12],[12,12]],label:"accelerate then steady"},{kind:"points",points:[[0,3],[4,10],[12,10]],label:"decelerate then steady"}],caption:"Sketch consistent d-t and v-t graphs."})`,
    ],
    worked: [
      `graphFigure({x:[0,5],y:[0,30],series:[{kind:"points",points:[[0,10],[5,30]],label:"v"}],points:[{at:[5,30],label:"v=30 m/s"}],caption:"a=(30-10)/5=4 m/s²."})`,
      `graphFigure({x:[0,10],y:[0,25],series:[{kind:"points",points:[[0,0],[5,20],[15,20]],label:"v"}],caption:"Area under v-t gives distance."})`,
    ],
    q: {
      "olphys-u1-suvat-q2": `graphFigure({x:[0,10],y:[0,25],series:[{kind:"points",points:[[0,5],[10,25]],label:"v"}],caption:"Velocity changes from 5 to 25 m/s in 10 s."})`,
      "olphys-u1-suvat-q3": `graphFigure({x:[0,2],y:[0,20],series:[{kind:"points",points:[[0,0],[2,19.6]],label:"drop"}],caption:"u=0, a=g=9.8 m/s²."})`,
      "olphys-u1-motion-analysis-q3": `graphFigure({x:[0,4],y:[0,20],series:[{kind:"points",points:[[0,0],[4,20]],label:"v"}],caption:"Acceleration = gradient; distance = area."})`,
      "olphys-u1-motion-analysis-q12": `graphFigure({x:[0,10],y:[0,25],series:[{kind:"points",points:[[0,15],[4,15],[10,25]] ,label:"v"}],caption:"Constant speed sections on a v-t graph."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u1-motion-analysis-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows a velocity-time graph for a car. (a) Calculate the acceleration during the first 5 s. (b) Calculate the distance travelled while accelerating. (c) Calculate the total distance travelled. (d) State the car's acceleration after 5 s.",
          figure: graphFigure({x:[0,15],y:[0,25],series:[{kind:"points",points:[[0,0],[5,20],[15,20]],label:"v"}],points:[{at:[5,20],label:"20 m/s"},{at:[15,20],label:"steady"}],caption:"Velocity-time graph for the car."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "v-t graph", statement: "Gradient = acceleration; area = distance." },
            ],
            steps: [
              { reasoning: "Read $u=0$, $v=20$ m/s, $t=5$ s.", working: "u = 0,\\ v = 20,\\ t = 5", marks: 1, markCode: "M" },
              { reasoning: "Calculate acceleration.", working: "a = \\frac{20-0}{5} = 4\\ \\text{m/s}^2", marks: 1, markCode: "A" },
              { reasoning: "Calculate areas for both sections.", working: "s_1 = \\frac{1}{2}\\times5\\times20 = 50\\ \\text{m};\\ s_2 = 20\\times10 = 200\\ \\text{m}", marks: 1, markCode: "M" },
              { reasoning: "State total distance and final acceleration.", working: "s = 250\\ \\text{m};\\ a = 0", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) $4$ m/s² (b) $50$ m (c) $250$ m (d) $0$",
            commonErrors: ["Forgetting the second section is at constant velocity so acceleration is zero."],
          },
        }`,
  },

  "unit-2/lesson-2-1.ts": {
    sections: [
      `vectorFigure({vectors:[{label:"weight W=mg",deg:270,len:2.4},{label:"momentum p=mv",deg:0,len:2.6}],view:{x:[-1,4],y:[-3,2]},caption:"Weight is a force; momentum is mass × velocity."})`,
      `forceDiagram({body:{label:"object"},forces:[{label:"applied F",deg:0,len:2.4},{label:"weight W",deg:270,len:2}],caption:"Newton's laws relate resultant force, mass and acceleration."})`,
      `forceDiagram({body:{label:"moving object"},forces:[{label:"driving force",deg:0,len:2.6},{label:"friction",deg:180,len:1.8}],caption:"Friction opposes relative motion."})`,
      `labeledFigure({width:420,height:220,shapes:[{t:"rect",x:80,y:70,w:180,h:80,rx:8,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2.5},line(70,110,250,110,"#dc2626",3),line(310,110,390,110,"#dc2626",3)],labels:[{text:"block",at:[170,110],anchor:"middle"},{text:"force F downward",at:[330,90],target:[320,108]},{text:"area A",at:[170,180],target:[170,152],anchor:"middle"}],caption:"Pressure = force ÷ area."})`,
      `labeledFigure({width:440,height:200,shapes:[{t:"rect",x:50,y:60,w:120,h:90,rx:8,fill:"#dbeafe",stroke:"#334155",strokeWidth:2},{t:"rect",x:270,y:60,w:120,h:90,rx:8,fill:"#fef3c7",stroke:"#334155",strokeWidth:2}],labels:[{text:"same volume",at:[110,170],anchor:"middle"},{text:"density = mass ÷ volume",at:[330,170],anchor:"middle"}],caption:"Compare masses in equal volumes."})`,
      `fluidPressureFigure({caption:"Pressure in a fluid increases with depth: P = hρg + P₀."})`,
    ],
    worked: [
      `forceDiagram({body:{label:"2 kg"},forces:[{label:"F=ma",deg:0,len:2.6},{label:"weight",deg:270,len:1.4}],caption:"F = ma = 2 × 3 = 6 N."})`,
      `labeledFigure({width:420,height:210,shapes:[{t:"rect",x:90,y:80,w:220,h:70,rx:8,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2.5},line(80,115,320,115,"#dc2626",3),line(340,115,400,115,"#dc2626",3)],labels:[{text:"F=100 N",at:[360,95],target:[350,112]},{text:"A=0.5 m²",at:[210,180],target:[210,152],anchor:"middle"}],caption:"P = F/A."})`,
    ],
    q: {
      "olphys-u2-forces-momentum-q2": `forceDiagram({body:{label:"5 kg"},forces:[{label:"W=mg",deg:270,len:2.2}],caption:"Weight = mg."})`,
      "olphys-u2-forces-momentum-q3": `forceDiagram({body:{label:"1000 kg"},forces:[{label:"F=ma",deg:0,len:2.4},{label:"weight",deg:270,len:1.3}],caption:"Required force = 1000 × 2 = 2000 N."})`,
      "olphys-u2-pressure-q2": `labeledFigure({width:400,height:190,shapes:[{t:"rect",x:100,y:75,w:200,h:60,rx:8,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2.5},line(90,105,300,105,"#dc2626",3)],labels:[{text:"F=50 N",at:[320,90],target:[305,102]},{text:"A=2 m²",at:[200,170],target:[200,140],anchor:"middle"}],caption:"P = F/A."})`,
      "olphys-u2-pressure-q3": `labeledFigure({width:460,height:210,shapes:[{t:"path",d:"M120 80 L180 150 L120 150 Z",fill:"#e0f2fe",stroke:"#334155",strokeWidth:2.5},{t:"path",d:"M280 80 L340 150 L280 150 Z",fill:"#fee2e2",stroke:"#334155",strokeWidth:2.5}],labels:[{text:"sharp — small area",at:[120,50],anchor:"middle"},{text:"blunt — large area",at:[310,50],anchor:"middle"},{text:"same force gives larger pressure",at:[230,190],anchor:"middle"}],caption:"Sharp blades reduce area and increase pressure."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u2-pressure-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The graph shows how gauge pressure in a liquid varies with depth. (a) Calculate the pressure at 15 m depth. (b) Calculate the depth at which the pressure is 1800 Pa. (c) State what the gradient of the graph represents.",
          figure: graphFigure({x:[0,20],y:[0,2400],series:[{kind:"points",points:[[0,0],[10,1200],[20,2400]],label:"P-depth"}],points:[{at:[15,1800],label:"(15 m, 1800 Pa)"}],caption:"Pressure versus depth for the liquid."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Fluid pressure", statement: "$P=h\\rho g$ for gauge pressure; gradient = $\\rho g$." },
            ],
            steps: [
              { reasoning: "Read the pressure at 15 m from the graph.", working: "P = 1800\\ \\text{Pa}", marks: 1, markCode: "A" },
              { reasoning: "Use the gradient: 120 Pa per metre, so 1800 Pa corresponds to 15 m.", working: "h = \\frac{1800}{120} = 15\\ \\text{m}", marks: 1, markCode: "M" },
              { reasoning: "State that the gradient equals rho g.", working: "\\text{gradient} = \\rho g", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) $1800$ Pa (b) $15$ m (c) $\\rho g$",
            commonErrors: ["Reading pressure at the surface instead of using depth."],
          },
        }`,
  },

  "unit-2/lesson-2-2.ts": {
    sections: [
      `forceDiagram({body:{label:"object"},forces:[{label:"forward force",deg:0,len:2.4},{label:"backward force",deg:180,len:2.4}],caption:"First law: balanced forces mean constant velocity."})`,
      `forceDiagram({body:{label:"mass m"},forces:[{label:"resultant F",deg:0,len:2.8},{label:"weight",deg:270,len:1.4}],caption:"Second law: F = ma."})`,
      `vectorFigure({vectors:[{label:"action on object",deg:0,len:2.4},{label:"reaction on person",deg:180,len:2.4}],view:{x:[-4,4],y:[-1,2]},caption:"Third law: forces are equal, opposite and act on different bodies."})`,
      `forceDiagram({body:{label:"block"},forces:[{label:"applied force",deg:0,len:2.6},{label:"friction",deg:180,len:1.8}],caption:"Kinetic friction opposes sliding."})`,
      `vectorFigure({vectors:[{label:"30 N forward",deg:0,len:3},{label:"10 N backward",deg:180,len:1}],resultant:{label:"20 N",deg:0,len:2},caption:"Resultant force is the vector sum."})`,
      `forceDiagram({body:{label:"5 kg",w:3,h:1.2},forces:[{label:"weight",deg:270,len:2},{label:"normal",deg:90,len:1.8},{label:"applied",deg:0,len:2},{label:"friction",deg:180,len:1.4}],caption:"Free-body diagram shows every force on the object."})`,
    ],
    worked: [
      `forceDiagram({body:{label:"2 kg"},forces:[{label:"F=ma",deg:0,len:2.6},{label:"weight",deg:270,len:1.3}],caption:"F = 2 × 5 = 10 N."})`,
      `forceDiagram({body:{label:"10 kg"},forces:[{label:"30 N",deg:0,len:2.8},{label:"5 N friction",deg:180,len:1.5}],caption:"Resultant force and acceleration."})`,
    ],
    q: {
      "olphys-u2-newtons-laws-q2": `forceDiagram({body:{label:"4 kg"},forces:[{label:"F=20 N",deg:0,len:2.4}],caption:"a = F/m."})`,
      "olphys-u2-newtons-laws-q12": `vectorFigure({vectors:[{label:"30 N forward",deg:0,len:3},{label:"10 N backward",deg:180,len:1}],resultant:{label:"20 N",deg:0,len:2},caption:"Two horizontal forces on a 5 kg mass."})`,
      "olphys-u2-friction-q2": `forceDiagram({body:{label:"car"},forces:[{label:"2000 N driving",deg:0,len:2.8},{label:"500 N friction",deg:180,len:1.4}],caption:"Resultant = driving - friction."})`,
      "olphys-u2-friction-q15": `forceDiagram({body:{label:"10 kg"},forces:[{label:"30 N pull",deg:0,len:2.8},{label:"5 N friction",deg:180,len:1.5}],caption:"Resultant force before acceleration."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u2-friction-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure shows the horizontal forces acting on a 5 kg trolley. (a) Calculate the resultant force. (b) Calculate the acceleration. (c) State the direction of the friction force.",
          figure: vectorFigure({vectors:[{label:"40 N applied",deg:0,len:3},{label:"15 N friction",deg:180,len:1.4}],resultant:{label:"25 N",deg:0,len:2.2},caption:"Horizontal forces on the trolley."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Newton's second law", statement: "$F=ma$ and friction opposes motion." },
            ],
            steps: [
              { reasoning: "Subtract opposite forces.", working: "F = 40 - 15 = 25\\ \\text{N}", marks: 1, markCode: "M" },
              { reasoning: "Use $a=F/m$.", working: "a = \\frac{25}{5} = 5\\ \\text{m/s}^2", marks: 1, markCode: "A" },
              { reasoning: "Friction acts opposite to motion, to the left.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) $25$ N (b) $5$ m/s² (c) opposite to motion",
            commonErrors: ["Adding the friction force instead of subtracting it."],
          },
        }`,
  },

  "unit-2/lesson-2-3.ts": {
    sections: [
      `leverFigure({leftDist:2,rightDist:1,caption:"Moment = force × perpendicular distance from pivot."})`,
      `leverFigure({leftDist:3,rightDist:1.5,caption:"For balance, anticlockwise moment equals clockwise moment."})`,
      `leverFigure({leftDist:4,rightDist:2,caption:"A lever multiplies force by the ratio of distances."})`,
      `stabilityFigure({caption:"Stable when the vertical through the centre of gravity stays within the base."})`,
      `stabilityFigure({caption:"Lower centre of gravity and wider base improve stability."})`,
      `hydraulicFigure({caption:"Pressure is transmitted equally through the fluid."})`,
    ],
    worked: [
      `leverFigure({leftDist:1,rightDist:0.5,caption:"M = 10 × 0.5 = 5 N m."})`,
      `hydraulicFigure({caption:"Equal pressure: F₂ = 50 × (0.01/0.001) = 500 N."})`,
    ],
    q: {
      "olphys-u2-moments-q2": `leverFigure({leftDist:1,rightDist:0.3,caption:"20 N at 0.3 m from pivot."})`,
      "olphys-u2-moments-q3": `leverFigure({leftDist:1.5,rightDist:2,caption:"Balance the see-saw moments."})`,
      "olphys-u2-centre-gravity-q3": `stabilityFigure({caption:"Wide base and low centre of gravity improve stability."})`,
      "olphys-u2-centre-gravity-q12": `hydraulicFigure({caption:"Input 80 N on a small piston; pressure is transmitted to the large piston."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u2-centre-gravity-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure shows a light bar pivoted at its centre. A 40 N force acts at 2 m on one side. (a) Calculate the moment of the 40 N force. (b) Calculate the force needed at 4 m on the other side to balance it. (c) State the condition for equilibrium.",
          figure: leverFigure({leftDist:2,rightDist:4,caption:"Pivoted bar: F₁ = 40 N at d₁ = 2 m; find F₂ at d₂ = 4 m."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Moments", statement: "$M=Fd$; equilibrium when clockwise moment = anticlockwise moment." },
            ],
            steps: [
              { reasoning: "Calculate the applied moment.", working: "M = 40 \\times 2 = 80\\ \\text{N m}", marks: 1, markCode: "M" },
              { reasoning: "Set opposing moment equal to 80 N m.", working: "F_2 = \\frac{80}{4} = 20\\ \\text{N}", marks: 1, markCode: "A" },
              { reasoning: "State equal and opposite moments about the pivot.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) $80$ N m (b) $20$ N (c) moments balance",
            commonErrors: ["Using force ratio instead of moment ratio."],
          },
        }`,
  },

  "unit-3/lesson-3-1.ts": {
    sections: [
      `labeledFigure({width:430,height:210,shapes:[{t:"rect",x:80,y:80,w:200,h:55,rx:8,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2.5},line(60,108,330,108,"#dc2626",3),line(350,108,410,108,"#dc2626",3)],labels:[{text:"force F",at:[370,88],target:[360,105]},{text:"displacement s",at:[180,175],target:[180,138],anchor:"middle"}],caption:"Work is done when a force moves through a distance."})`,
      `processFigure([{title:"Useful output"},{title:"Wasted output"},{title:"Efficiency = useful/input × 100%"}],{layout:"row",caption:"Efficiency compares useful energy with total input."})`,
      `pendulumFigure({caption:"Energy is conserved but transfers between stores."})`,
      `processFigure([{title:"Chemical store"},{title:"Kinetic store"},{title:"Thermal store"},{title:"Sound store"}],{layout:"row",caption:"Useful devices transfer energy between stores."})`,
      `pendulumFigure({caption:"Total energy stays constant when friction is negligible."})`,
      `processFigure([{title:"Renewable input"},{title:"Useful output"},{title:"Lower waste"}],{layout:"row",caption:"Renewable sources can reduce wasted fuel energy."})`,
    ],
    worked: [
      `labeledFigure({width:420,height:210,shapes:[{t:"rect",x:80,y:80,w:180,h:60,rx:8,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2.5},line(70,110,320,110,"#16a34a",3),line(340,110,400,110,"#16a34a",3)],labels:[{text:"m=2 kg",at:[170,45],anchor:"middle"},{text:"h=5 m",at:[360,110],target:[262,110]}],caption:"GPE = mgh."})`,
      `pendulumFigure({caption:"At the top: maximum GPE. At the bottom: maximum KE."})`,
    ],
    q: {
      "olphys-u3-work-energy-q2": `labeledFigure({width:400,height:190,shapes:[{t:"rect",x:90,y:80,w:180,h:50,rx:8,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2.5},line(80,105,320,105,"#dc2626",3)],labels:[{text:"F=10 N",at:[340,90],target:[325,102]},{text:"s=3 m",at:[180,165],target:[180,133],anchor:"middle"}],caption:"W = Fs."})`,
      "olphys-u3-work-energy-q3": `labeledFigure({width:400,height:190,shapes:[{t:"circle",cx:180,cy:100,r:35,fill:"url(#g-amber)",stroke:"#334155",strokeWidth:2.5},line(180,100,250,60,"#dc2626",3)],labels:[{text:"m=0.5 kg",at:[180,165],anchor:"middle"},{text:"v=4 m/s",at:[280,50],target:[240,65]}],caption:"KE = ½mv²."})`,
      "olphys-u3-energy-transfers-q12": `acctTable(["Energy","Joules"],[["Input","500"],["Useful output","350"],["Wasted","150"]],{title:"Energy budget",caption:"Efficiency = useful ÷ input."})`,
      "olphys-u3-energy-transfers-q15": `pendulumFigure({caption:"Mass lifted through 10 m gains GPE = mgh."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u3-energy-transfers-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The table shows the energy budget of a device. (a) Calculate its efficiency. (b) Calculate the percentage of energy wasted. (c) State one way the wasted energy might be reduced.",
          figure: acctTable(["Energy", "J"], [["Input", "800"], ["Useful output", "560"], ["Wasted", "240"]], {title:"Device energy budget", caption:"Useful output + wasted = input."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Efficiency", statement: "$\\eta=\\frac{\\text{useful output}}{\\text{input}}\\times100\\%$." },
            ],
            steps: [
              { reasoning: "Use the table values.", working: "\\eta = \\frac{560}{800} \\times 100\\%", marks: 1, markCode: "M" },
              { reasoning: "Calculate efficiency and wasted percentage.", working: "\\eta = 70\\%;\\ \\text{wasted} = 30\\%", marks: 1, markCode: "A" },
              { reasoning: "Suggest reducing friction, heat loss or improving the mechanism.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) $70$% (b) $30$% (c) reduce friction/heat loss",
            commonErrors: ["Dividing wasted energy by useful output instead of input."],
          },
        }`,
  },

  "unit-3/lesson-3-2.ts": {
    sections: [
      `graphFigure({x:[0,20],y:[0,200000],series:[{kind:"points",points:[[0,0],[10,50000],[20,200000]],label:"KE vs v for m=1000 kg"}],caption:"KE = ½mv² is quadratic in speed."})`,
      `graphFigure({x:[0,10],y:[0,100],series:[{kind:"points",points:[[0,0],[5,49],[10,98]],label:"GPE vs h for m=2 kg"}],caption:"GPE = mgh increases linearly with height."})`,
      `processFigure([{title:"GPE store"},{title:"KE store"},{title:"Thermal store"}],{layout:"row",caption:"Energy transfers between stores but total is conserved."})`,
      `pendulumFigure({caption:"At the highest point GPE is greatest; at the lowest point KE is greatest."})`,
      `processFigure([{title:"Chemical"},{title:"Kinetic"},{title:"Thermal"},{title:"Radiation"}],{layout:"row",caption:"Energy can be stored or transferred between stores."})`,
      `acctTable(["Store","Energy J"],[["Input","500"],["Useful","400"],["Wasted","100"]],{title:"Energy budget",caption:"Efficiency = useful/input."})`,
    ],
    worked: [
      `graphFigure({x:[0,20],y:[0,200000],series:[{kind:"points",points:[[0,0],[20,200000]],label:"KE"}],points:[{at:[20,200000],label:"200000 J"}],caption:"KE = ½mv²."})`,
      `pendulumFigure({caption:"GPE converts to KE and back with negligible loss."})`,
    ],
    q: {
      "olphys-u3-ke-gpe-q2": `graphFigure({x:[0,10],y:[0,100],series:[{kind:"points",points:[[0,0],[5,49]],label:"GPE"}],caption:"GPE = mgh for a 2 kg mass."})`,
      "olphys-u3-ke-gpe-q3": `graphFigure({x:[0,10],y:[0,50000],series:[{kind:"points",points:[[0,0],[10,50000]],label:"KE"}],caption:"KE = ½mv² for a 500 kg mass."})`,
      "olphys-u3-energy-conservation-q3": `inclinedPlaneFigure({angleDeg:25,caption:"Mass falls through 20 m: GPE converts to KE."})`,
      "olphys-u3-energy-conservation-q12": `inclinedPlaneFigure({angleDeg:20,caption:"Frictionless slope through a vertical height of 8 m."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u3-energy-conservation-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table gives the energy changes for a 2 kg mass falling from rest through 8 m. Take g = 9.8 N/kg. (a) Verify that the GPE lost equals 156.8 J. (b) Calculate the KE gained at the bottom. (c) Calculate the speed at the bottom. (d) State the principle illustrated.",
          figure: acctTable(["Energy change", "J"], [["GPE lost", "156.8"], ["KE gained", "156.8"], ["Thermal", "0"]], {title:"Energy changes", caption:"Total energy is conserved."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Energy", statement: "$GPE=mgh$; $KE=\\frac{1}{2}mv^2$; energy is conserved." },
            ],
            steps: [
              { reasoning: "Check GPE lost.", working: "mgh = 2 \\times 9.8 \\times 8 = 156.8\\ \\text{J}", marks: 1, markCode: "M" },
              { reasoning: "Conservation gives KE gained.", working: "KE = 156.8\\ \\text{J}", marks: 1, markCode: "A" },
              { reasoning: "Use $KE=\\frac12mv^2$.", working: "v = \\sqrt{\\frac{2 \\times 156.8}{2}} = 12.5\\ \\text{m/s}", marks: 1, markCode: "M" },
              { reasoning: "State conservation of energy.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) $156.8$ J (b) $156.8$ J (c) $12.5$ m/s (d) conservation of energy",
            commonErrors: ["Forgetting to square-root twice the KE divided by mass."],
          },
        }`,
  },

  "unit-3/lesson-3-3.ts": {
    sections: [
      `graphFigure({x:[0,10],y:[0,600],series:[{kind:"points",points:[[0,0],[10,600]],label:"W=Fs"}],caption:"Work = force × distance in the force direction."})`,
      `graphFigure({x:[0,30],y:[0,600],series:[{kind:"points",points:[[0,0],[30,600]],label:"P=W/t"}],caption:"Power = work ÷ time."})`,
      `acctTable(["Device","Power","Time h","Energy kWh"],[["Heater","1 kW","2","2"],["Lamp","0.1 kW","10","1"],["Total","","","3"]],{title:"Energy use",caption:"1 kWh = 1000 Wh = 3.6 MJ."})`,
      `labeledFigure({width:440,height:220,shapes:[{t:"rect",x:60,y:80,w:320,h:70,rx:10,fill:"#dbeafe",stroke:"#334155",strokeWidth:2.5},line(70,145,430,145,"#16a34a",3),line(450,145,500,145,"#f59e0b",3)],labels:[{text:"useful output",at:[220,60],anchor:"middle"},{text:"wasted energy",at:[470,125],target:[455,142]}],caption:"Efficiency = useful output ÷ input."})`,
      `labeledFigure({width:440,height:210,shapes:[{t:"rect",x:70,y:75,w:300,h:60,rx:10,fill:"url(#g-amber)",stroke:"#334155",strokeWidth:2.5},line(60,105,390,105,"#dc2626",3),line(410,105,460,105,"#f59e0b",3)],labels:[{text:"input work",at:[220,55],anchor:"middle"},{text:"heat and sound lost",at:[430,85],target:[415,102]}],caption:"Some input energy is always dissipated."})`,
      `processFigure([{title:"Reduce friction"},{title:"Insulate heat loss"},{title:"Maintain parts"},{title:"Higher efficiency"}],{layout:"row",caption:"Machines are improved by reducing energy losses."})`,
    ],
    worked: [
      `labeledFigure({width:430,height:210,shapes:[{t:"rect",x:80,y:80,w:170,h:55,rx:8,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2.5},line(70,108,330,108,"#16a34a",3)],labels:[{text:"F=50 N",at:[350,90],target:[335,105]},{text:"s=10 m",at:[165,175],target:[165,138],anchor:"middle"}],caption:"W = Fs."})`,
      `acctTable(["Quantity","J"],[["Useful","400"],["Input","500"]],{caption:"η = useful/input."})`,
    ],
    q: {
      "olphys-u3-work-power-q2": `graphFigure({x:[0,30],y:[0,600],series:[{kind:"points",points:[[0,0],[30,600]],label:"W"}],caption:"Work done versus time."})`,
      "olphys-u3-work-power-q3": `labeledFigure({width:430,height:210,shapes:[{t:"rect",x:90,y:85,w:170,h:55,rx:8,fill:"url(#g-blue)",stroke:"#334155",strokeWidth:2.5},line(80,113,330,113,"#16a34a",3)],labels:[{text:"load 500 kg",at:[175,50],anchor:"middle"},{text:"h=20 m",at:[355,113],target:[262,113]}],caption:"Power = work/time for the crane."})`,
      "olphys-u3-efficiency-q2": `acctTable(["Energy","J"],[["Input","800"],["Useful","600"]],{title:"Efficiency",caption:"η = useful/input."})`,
      "olphys-u3-efficiency-q12": `acctTable(["Energy","J"],[["Input","1000"],["Useful","350"],["Wasted","650"]],{title:"Power station",caption:"Efficiency = useful ÷ input."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u3-efficiency-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table shows the energy transfers for a machine operating for 25 s. (a) Calculate its efficiency. (b) Calculate the useful power output. (c) Calculate the wasted energy per second. (d) State one reason efficiency cannot be 100%.",
          figure: acctTable(["Energy", "J"], [["Input", "2000"], ["Useful output", "1200"], ["Wasted", "800"]], {title:"Machine energy budget", caption:"Time = 25 s."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Efficiency and power", statement: "$\\eta=\\frac{\\text{useful}}{\\text{input}}$; $P=\\frac{W}{t}$." },
            ],
            steps: [
              { reasoning: "Calculate efficiency.", working: "\\eta = \\frac{1200}{2000} \\times 100\\% = 60\\%", marks: 1, markCode: "A" },
              { reasoning: "Calculate useful power.", working: "P = \\frac{1200}{25} = 48\\ \\text{W}", marks: 1, markCode: "M" },
              { reasoning: "Calculate wasted power.", working: "P_{waste} = \\frac{800}{25} = 32\\ \\text{W}", marks: 1, markCode: "M" },
              { reasoning: "State that some energy is always dissipated as heat/sound.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) $60$% (b) $48$ W (c) $32$ W (d) energy is dissipated",
            commonErrors: ["Using input energy instead of useful energy for power."],
          },
        }`,
  },

  "unit-4/lesson-4-1.ts": {
    sections: [
      `transverseWaveFigure({wavelength:4,caption:"v = fλ for a transverse wave."})`,
      `longitudinalWaveFigure({caption:"Longitudinal waves have compressions and rarefactions."})`,
      `longitudinalWaveFigure({caption:"Sound travels by particle vibrations in a medium."})`,
      `mirrorFigure({thetaI:40,caption:"Reflection follows the laws of reflection."})`,
      `refractionFigure({n1:1,n2:1.5,theta1Deg:30,caption:"Refraction changes direction at a boundary."})`,
      `diffractionFigure({caption:"Waves spread after passing through a gap."})`,
    ],
    worked: [
      `transverseWaveFigure({wavelength:2,caption:"v = fλ."})`,
      `refractionFigure({n1:1,n2:1.5,theta1Deg:35,caption:"Ray bends towards normal in glass."})`,
    ],
    q: {
      "olphys-u4-wave-properties-q2": `transverseWaveFigure({wavelength:2,caption:"v = 340 m/s and f = 170 Hz."})`,
      "olphys-u4-wave-properties-q3": `longitudinalWaveFigure({caption:"Transverse vs longitudinal particle motion."})`,
      "olphys-u4-wave-behaviour-q3": `diffractionFigure({caption:"Sound spreads around obstacles; light does not noticeably diffract."})`,
      "olphys-u4-wave-behaviour-q15": `echoFigure({distance:50,speed:340,time:0.3,caption:"Echoes are reflected sound."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u4-wave-behaviour-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure shows a wave passing through a narrow gap. (a) State what is meant by diffraction. (b) Explain why the wavelength affects the amount of spreading. (c) State one condition for maximum diffraction.",
          figure: diffractionFigure({caption:"Gap width is comparable with λ."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "definition", name: "Diffraction", statement: "Waves spread out after passing through a gap or around an obstacle." },
            ],
            steps: [
              { reasoning: "Define diffraction.", marks: 1, markCode: "M" },
              { reasoning: "Explain that spreading is greatest when gap width ≈ wavelength.", marks: 1, markCode: "M" },
              { reasoning: "State maximum diffraction when aperture ≈ λ.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Diffraction is spreading through a gap; maximum when gap ≈ λ.",
            commonErrors: ["Confusing diffraction with refraction."],
          },
        }`,
  },

  "unit-4/lesson-4-2.ts": {
    sections: [
      `longitudinalWaveFigure({caption:"Sound is produced by vibrating sources."})`,
      `transverseWaveFigure({caption:"Frequency determines pitch; amplitude determines loudness."})`,
      `echoFigure({distance:66,speed:330,time:0.4,caption:"Ultrasound echoes locate objects."})`,
      `transverseWaveFigure({wavelength:0.68,caption:"v = fλ for wave calculations."})`,
      `refractionFigure({n1:1,n2:1.33,theta1Deg:40,caption:"Sound and light waves can be reflected and refracted."})`,
      `transverseWaveFigure({wavelength:0.5,caption:"Electromagnetic waves do not need a medium."})`,
    ],
    worked: [
      `echoFigure({distance:66,speed:330,time:0.4,caption:"d = vt/2."})`,
      `transverseWaveFigure({wavelength:0.68,caption:"v = fλ."})`,
    ],
    q: {
      "olphys-u4-sound-q3": `echoFigure({distance:66,speed:340,time:0.39,caption:"Echo returns after 0.5 s."})`,
      "olphys-u4-wave-calculations-q2": `transverseWaveFigure({wavelength:0.34,caption:"f = 1000 Hz."})`,
      "olphys-u4-wave-calculations-q3": `transverseWaveFigure({wavelength:0.5,caption:"v = 340 m/s, f = 680 Hz."})`,
      "olphys-u4-wave-calculations-q15": `transverseWaveFigure({wavelength:2,caption:"Compare sound and radio wavelengths."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u4-wave-calculations-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows a sonar pulse travelling to the seabed and back. The pulse takes 0.8 s for the return journey and the speed of sound in water is 1500 m/s. (a) Calculate the depth of the seabed. (b) Calculate the time for a pulse to reach an object 3000 m below the ship. (c) State why the factor of two is needed.",
          figure: echoFigure({distance:600,time:0.8,speed:1500,caption:"Sonar pulse travels down and back."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Echo", statement: "$d=\\frac{vt}{2}$ because the pulse travels to the reflector and back." },
            ],
            steps: [
              { reasoning: "Use total distance = v t.", working: "d = \\frac{1500 \\times 0.8}{2}", marks: 1, markCode: "M" },
              { reasoning: "Calculate depth.", working: "d = 600\\ \\text{m}", marks: 1, markCode: "A" },
              { reasoning: "Calculate one-way time to 3000 m.", working: "t = \\frac{3000}{1500} = 2\\ \\text{s}", marks: 1, markCode: "M" },
              { reasoning: "Explain the return journey doubles the measured time.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) $600$ m (b) $2$ s (c) pulse travels there and back",
            commonErrors: ["Forgetting to divide by 2."],
          },
        }`,
  },

  "unit-4/lesson-4-3.ts": {
    sections: [
      `emSpectrumFigure({caption:"Electromagnetic spectrum ordered by frequency."})`,
      `emSpectrumFigure({caption:"Radio → microwave → infrared → visible → UV → X-ray → gamma."})`,
      `emSpectrumFigure({caption:"Each region has characteristic uses."})`,
      `transverseWaveFigure({caption:"Light behaves as an electromagnetic wave."})`,
      `emSpectrumFigure({caption:"White light contains many wavelengths."})`,
      `mirrorFigure({thetaI:35,caption:"Light interactions include reflection, refraction and absorption."})`,
    ],
    worked: [
      `emSpectrumFigure({caption:"f = c/λ."})`,
      `graphFigure({x:[0,1.5e11],y:[0,600],series:[{kind:"points",points:[[0,0],[1.5e11,500]],label:"distance-time"}],caption:"Light travel time to the Sun."})`,
    ],
    q: {
      "olphys-u4-em-spectrum-q3": `emSpectrumFigure({caption:"λ = 300 nm is ultraviolet."})`,
      "olphys-u4-em-spectrum-q12": `emSpectrumFigure({caption:"f = 6×10¹⁴ Hz lies in the visible region."})`,
      "olphys-u4-light-waves-q2": `prismFigure({caption:"White light disperses into a spectrum."})`,
      "olphys-u4-light-waves-q15": `emSpectrumFigure({caption:"λ = 600 nm visible light."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u4-light-waves-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The graph shows the relationship between frequency and wavelength for EM waves in a vacuum. (a) Calculate the frequency of a wave of wavelength 600 nm. (b) State the speed used. (c) Explain why all EM waves have the same speed in a vacuum.",
          figure: graphFigure({x:[0,1e-6],y:[0,3e15],series:[{kind:"points",points:[[1e-7,3e15],[6e-7,5e14],[1e-6,3e14]],label:"f=c/λ"}],points:[{at:[6e-7,5e14],label:"600 nm"}],caption:"Frequency versus wavelength for EM waves."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "EM wave", statement: "$c=f\\lambda$ with $c=3\\times10^8$ m/s in vacuum." },
            ],
            steps: [
              { reasoning: "Convert wavelength to metres.", working: "\\lambda = 600 \\times 10^{-9} = 6 \\times 10^{-7}\\ \\text{m}", marks: 1, markCode: "M" },
              { reasoning: "Use $f=c/\\lambda$.", working: "f = \\frac{3 \\times 10^8}{6 \\times 10^{-7}} = 5 \\times 10^{14}\\ \\text{Hz}", marks: 1, markCode: "A" },
              { reasoning: "Explain that c is constant for all EM waves in vacuum.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) $5 \\times 10^{14}$ Hz (b) $3 \\times 10^8$ m/s (c) c is constant",
            commonErrors: ["Using 600 nm directly without converting to metres."],
          },
        }`,
  },

  "unit-5/lesson-5-1.ts": {
    sections: [
      `mirrorFigure({thetaI:45,caption:"Angle of incidence equals angle of reflection."})`,
      `refractionFigure({n1:1,n2:1.5,theta1Deg:35,caption:"Light bends towards the normal entering a denser medium."})`,
      `refractionFigure({n1:1.5,n2:1,theta1Deg:50,tir:true,caption:"Total internal reflection occurs beyond the critical angle."})`,
      `convexLensFigure({f:2,u:5,h:1.6,caption:"Convex lens converges rays to a real image."})`,
      `concaveLensFigure({f:2,u:5,h:1.6,caption:"Concave lens diverges rays; image is virtual."})`,
      `convexLensFigure({f:2,u:6,h:1.4,caption:"Three principal rays locate the image."})`,
    ],
    worked: [
      `refractionFigure({n1:1,n2:1.5,theta1Deg:40,caption:"Refraction at air-glass boundary."})`,
      `concaveLensFigure({f:2,u:4,h:1.4,caption:"Virtual upright magnified image."})`,
    ],
    q: {
      "olphys-u5-reflection-refraction-q3": `refractionFigure({n1:1.5,n2:1,theta1Deg:48,tir:true,caption:"Critical angle and TIR."})`,
      "olphys-u5-reflection-refraction-q15": `refractionFigure({n1:1,n2:1.5,theta1Deg:40,caption:"Air to glass refraction."})`,
      "olphys-u5-lenses-q2": `concaveLensFigure({caption:"Concave lens image properties."})`,
      "olphys-u5-lenses-q15": `convexLensFigure({f:2,u:5,h:1.6,caption:"Object inside focal length gives virtual image."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u5-reflection-refraction-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows a ray entering glass of refractive index 1.5 from air at 30°. (a) State whether the ray bends towards or away from the normal. (b) Use sin i = n sin r to calculate sin r. (c) Calculate the critical angle for glass. (d) Explain one application of total internal reflection.",
          figure: refractionFigure({n1:1,n2:1.5,theta1Deg:30,caption:"Air (n=1) to glass (n=1.5)."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Refraction", statement: "$\\sin i=n\\sin r$; critical angle $\\sin C=1/n$." },
            ],
            steps: [
              { reasoning: "Light enters denser glass, so it bends towards the normal.", marks: 1, markCode: "M" },
              { reasoning: "Calculate sin r.", working: "\\sin r = \\frac{\\sin 30^\\circ}{1.5} = \\frac{0.5}{1.5} = 0.333", marks: 1, markCode: "M" },
              { reasoning: "Calculate critical angle.", working: "\\sin C = \\frac{1}{1.5} = 0.667,\\ C = 41.8^\\circ", marks: 1, markCode: "A" },
              { reasoning: "Give an application such as optical fibres or prisms.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) towards normal (b) $\\sin r=0.333$ (c) $41.8^\\circ$ (d) optical fibres",
            commonErrors: ["Using n in the wrong place in Snell's law."],
          },
        }`,
  },

  "unit-5/lesson-5-2.ts": {
    sections: [
      `mirrorFigure({thetaI:40,caption:"Laws of reflection."})`,
      `refractionFigure({n1:1,n2:1.5,theta1Deg:40,caption:"Snell's law for refraction."})`,
      `refractionFigure({n1:1.5,n2:1,theta1Deg:50,tir:true,caption:"Total internal reflection beyond critical angle."})`,
      `convexLensFigure({f:2,u:5,h:1.6,caption:"Convex lens converging."})`,
      `concaveLensFigure({f:2,u:5,h:1.6,caption:"Concave lens diverging."})`,
      `convexLensFigure({f:2,u:6,h:1.4,caption:"Real inverted image when u > f."})`,
    ],
    worked: [
      `refractionFigure({n1:1,n2:1.33,theta1Deg:50,caption:"Air to water refraction."})`,
      `convexLensFigure({f:2,u:5,h:2,caption:"m = 5/2 = 2.5×."})`,
    ],
    q: {
      "olphys-u5-optics-laws-q3": `refractionFigure({n1:1,n2:1.33,theta1Deg:50,caption:"Air to water."})`,
      "olphys-u5-optics-laws-q12": `refractionFigure({n1:1.5,n2:1,theta1Deg:42,tir:true,caption:"Critical angle for n=1.5."})`,
      "olphys-u5-lens-images-q3": `labeledFigure({width:420,height:200,shapes:[{t:"path",d:"M190 40 L150 170 L230 170 Z",fill:"#e0f2fe",stroke:"#334155",strokeWidth:2.5},line(70,150,330,150,"#334155",2)],labels:[{text:"object 3 cm",at:[80,130],target:[110,145]},{text:"image 9 cm",at:[350,130],target:[310,145]}],caption:"Magnification = image/object."})`,
      "olphys-u5-lens-images-q12": `labeledFigure({width:430,height:210,shapes:[{t:"path",d:"M210 40 L165 180 L255 180 Z",fill:"#e0f2fe",stroke:"#334155",strokeWidth:2.5},line(80,140,340,140,"#334155",2)],labels:[{text:"object 2 cm",at:[90,120],target:[130,136]},{text:"image 6 cm",at:[350,120],target:[300,136]},{text:"u=15 cm",at:[220,205],target:[220,182],anchor:"middle"}],caption:"Image three times object height."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u5-lens-images-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows a convex lens of focal length 10 cm with an object placed 30 cm away. The object is 4 cm tall. (a) Use the lens formula to calculate the image distance. (b) Calculate the image height. (c) State whether the image is real or virtual. (d) State whether it is upright or inverted.",
          figure: convexLensFigure({f:10,u:30,h:4,caption:"f=10 cm, u=30 cm, object height=4 cm."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Thin lens", statement: "$\\frac{1}{f}=\\frac{1}{u}+\\frac{1}{v}$; $m=\\frac{v}{u}$." },
            ],
            steps: [
              { reasoning: "Use the lens formula.", working: "\\frac{1}{v} = \\frac{1}{10} - \\frac{1}{30} = \\frac{2}{30}", marks: 1, markCode: "M" },
              { reasoning: "Calculate image distance.", working: "v = 15\\ \\text{cm}", marks: 1, markCode: "A" },
              { reasoning: "Calculate magnification and image height.", working: "m = \\frac{15}{30} = 0.5,\\ h_i = 0.5 \\times 4 = 2\\ \\text{cm}", marks: 1, markCode: "M" },
              { reasoning: "State real and inverted because u > f and v > 0.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) $15$ cm (b) $2$ cm (c) real (d) inverted",
            commonErrors: ["Using u=f instead of the lens formula."],
          },
        }`,
  },

  "unit-5/lesson-5-3.ts": {
    sections: [
      `eyeFigure({caption:"Main parts of the human eye."})`,
      `eyeFigure({caption:"Lens changes shape to focus near and far objects."})`,
      `eyeFigure({caption:"A real inverted image forms on the retina."})`,
      `concaveLensFigure({caption:"Short sightedness: image forms before retina."})`,
      `convexLensFigure({caption:"Long sightedness: image would form behind retina."})`,
      `eyeFigure({caption:"Presbyopia is loss of near focusing ability."})`,
    ],
    worked: [
      `eyeFigure({caption:"Light converges on the retina."})`,
      `concaveLensFigure({caption:"Correction for myopia."})`,
    ],
    q: {
      "olphys-u5-eye-structure-q2": `eyeFigure({caption:"Image on the retina."})`,
      "olphys-u5-eye-structure-q12": `pupilFigure({smallDiameter:2,largeDiameter:4,caption:"Pupil diameters in bright and dim light."})`,
      "olphys-u5-vision-defects-q2": `concaveLensFigure({caption:"Concave lens for short sightedness."})`,
      "olphys-u5-vision-defects-q15": `concaveLensFigure({caption:"Diverging correction."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u5-vision-defects-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure compares pupil diameter in bright and dim light. (a) Calculate the factor by which the pupil area increases. (b) Explain why more light enters in dim conditions. (c) State one other way the eye controls brightness.",
          figure: pupilFigure({smallDiameter:2,largeDiameter:4,caption:"Pupil diameter: 2 mm bright, 4 mm dim."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Area", statement: "$A=\\pi r^2$; area scales as $d^2$." },
            ],
            steps: [
              { reasoning: "Area ratio = (4/2)^2.", working: "\\left(\\frac{4}{2}\\right)^2 = 4", marks: 1, markCode: "M" },
              { reasoning: "State area increases fourfold.", marks: 1, markCode: "A" },
              { reasoning: "Explain larger pupil admits more light; mention iris or exposure.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) $4$ times (b) larger pupil admits more light (c) iris adjusts pupil",
            commonErrors: ["Answering 2 instead of 4 — area depends on diameter squared."],
          },
        }`,
  },

  "unit-6/lesson-6-1.ts": {
    sections: [
      `ivGraph({resistance:6,caption:"V = IR for an ohmic resistor."})`,
      `seriesCircuit({top:[{type:"resistor",label:"R₁"},{type:"resistor",label:"R₂"}],caption:"Series: same current everywhere."})`,
      `parallelCircuit({branches:[{type:"lamp",label:"lamp"},{type:"resistor",label:"heater"},{type:"resistor",label:"TV"}],caption:"Parallel: same voltage across branches."})`,
      `barMagnetFigure({caption:"Field lines leave N and enter S."})`,
      `electromagnetFigure({caption:"Current in a coil magnetises an iron core."})`,
      `generatorFigure({caption:"Changing flux linkage induces an e.m.f."})`,
    ],
    worked: [
      `ivGraph({resistance:6,caption:"Ohm's law graph."})`,
      `transformerFigure({caption:"Step-down transformer example."})`,
    ],
    q: {
      "olphys-u6-circuits-q2": `seriesCircuit({top:[{type:"resistor",label:"6 V, 0.5 A"}],caption:"Simple circuit for R=V/I."})`,
      "olphys-u6-circuits-q3": `seriesCircuit({top:[{type:"resistor",label:"4 Ω"},{type:"resistor",label:"4 Ω"}],caption:"Series resistors."})`,
      "olphys-u6-magnetism-q2": `electromagnetFigure({caption:"Ways to strengthen an electromagnet."})`,
      "olphys-u6-magnetism-q3": `generatorFigure({caption:"Electromagnetic induction in a generator."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u6-magnetism-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows two resistors in parallel across a 24 V supply. (a) Calculate the total resistance. (b) Calculate the current in each branch. (c) Calculate the total current. (d) Explain why the voltage is the same across each branch.",
          figure: parallelCircuit({branches:[{type:"resistor",label:"12 Ω"},{type:"resistor",label:"6 Ω"}],caption:"Parallel resistors across 24 V."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Parallel circuit", statement: "$\\frac{1}{R}=\\frac{1}{R_1}+\\frac{1}{R_2}$; $I=V/R$; same V across branches." },
            ],
            steps: [
              { reasoning: "Calculate total resistance.", working: "\\frac{1}{R} = \\frac{1}{12}+\\frac{1}{6} = \\frac{3}{12}", marks: 1, markCode: "M" },
              { reasoning: "State total resistance and branch currents.", working: "R = 4\\ \\Omega;\\ I_1 = 2\\ \\text{A},\\ I_2 = 4\\ \\text{A}", marks: 1, markCode: "A" },
              { reasoning: "Add branch currents for total current.", working: "I = 2+4 = 6\\ \\text{A}", marks: 1, markCode: "M" },
              { reasoning: "Explain parallel branches share the same potential difference.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) $4$ Ω (b) $2$ A and $4$ A (c) $6$ A (d) same voltage",
            commonErrors: ["Adding resistances for a parallel circuit."],
          },
        }`,
  },

  "unit-6/lesson-6-2.ts": {
    sections: [
      `seriesCircuit({top:[{type:"resistor",label:"R₁"},{type:"resistor",label:"R₂"}],caption:"Series circuit rules."})`,
      `parallelCircuit({branches:[{type:"resistor",label:"R₁"},{type:"resistor",label:"R₂"}],caption:"Parallel circuit rules."})`,
      `parallelCircuit({branches:[{type:"lamp",label:"lamp"},{type:"resistor",label:"heater"}],cells:1,caption:"Household appliances are wired in parallel."})`,
      `labeledFigure({width:430,height:210,shapes:[{t:"rect",x:80,y:85,w:160,h:50,rx:8,fill:"url(#g-amber)",stroke:"#334155",strokeWidth:2.5},line(70,110,360,110,"#dc2626",3)],labels:[{text:"230 V, 5 A",at:[160,45],anchor:"middle"},{text:"P=VI",at:[380,110],target:[250,110]}],caption:"P = VI = 230 × 5 = 1150 W."})`,
      `seriesCircuit({top:[{type:"fuse",label:"fuse"},{type:"resistor",label:"appliance"}],caption:"Fuse protects against excessive current."})`,
      `parallelCircuit({branches:[{type:"resistor",label:"socket"},{type:"lamp",label:"light"}],caption:"Mains appliances share 230 V."})`,
    ],
    worked: [
      `parallelCircuit({branches:[{type:"resistor",label:"10 Ω"},{type:"resistor",label:"10 Ω"}],caption:"Parallel resistance."})`,
      `acctTable(["Quantity","Value"],[["P","1150 W"],["t","2 h"],["E","2.3 kWh"]],{caption:"Energy used."})`,
    ],
    q: {
      "olphys-u6-series-parallel-q3": `seriesCircuit({top:[{type:"resistor",label:"20 Ω"},{type:"resistor",label:"20 Ω"}],caption:"Series resistors across 12 V."})`,
      "olphys-u6-series-parallel-q12": `seriesCircuit({top:[{type:"lamp",label:"6 V"},{type:"lamp",label:"6 V"}],caption:"Two bulbs in series across 12 V."})`,
      "olphys-u6-electric-power-q3": `acctTable(["Quantity","Value"],[["Power","100 W"],["Time","5 h"],["Energy","0.5 kWh"]],{title:"Energy use",caption:"E = Pt."})`,
      "olphys-u6-electric-power-q12": `seriesCircuit({top:[{type:"fuse",label:"fuse"},{type:"resistor",label:"fault"}],caption:"Fuse melts during a fault."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u6-electric-power-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows two resistors in parallel across a 30 V supply. (a) Calculate the total resistance. (b) Calculate the current in each branch. (c) Calculate the total current. (d) Calculate the power dissipated in the 10 Ω resistor.",
          figure: parallelCircuit({branches:[{type:"resistor",label:"10 Ω"},{type:"resistor",label:"15 Ω"}],caption:"Parallel resistors across 30 V."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Parallel circuit", statement: "$\\frac{1}{R}=\\frac{1}{R_1}+\\frac{1}{R_2}$; $I=V/R$; $P=I^2R$." },
            ],
            steps: [
              { reasoning: "Calculate total resistance.", working: "\\frac{1}{R} = \\frac{1}{10}+\\frac{1}{15} = \\frac{5}{30}", marks: 1, markCode: "M" },
              { reasoning: "State R and branch currents.", working: "R = 6\\ \\Omega;\\ I_{10} = 3\\ \\text{A},\\ I_{15} = 2\\ \\text{A}", marks: 1, markCode: "A" },
              { reasoning: "Add branch currents.", working: "I = 3+2 = 5\\ \\text{A}", marks: 1, markCode: "M" },
              { reasoning: "Calculate power in 10 Ω resistor.", working: "P = I^2R = 3^2 \\times 10 = 90\\ \\text{W}", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) $6$ Ω (b) $3$ A and $2$ A (c) $5$ A (d) $90$ W",
            commonErrors: ["Using total current for the branch power calculation."],
          },
        }`,
  },

  "unit-6/lesson-6-3.ts": {
    sections: [
      `barMagnetFigure({caption:"Magnetic field direction and poles."})`,
      `electromagnetFigure({caption:"Electromagnet strength depends on current, turns and core."})`,
      `motorEffectFigure({caption:"Force on a current-carrying conductor in a magnetic field."})`,
      `generatorFigure({caption:"Electromagnetic induction produces an e.m.f."})`,
      `generatorFigure({caption:"A generator converts kinetic energy to electrical energy."})`,
      `transformerFigure({caption:"Transformer steps voltage up or down."})`,
    ],
    worked: [
      `electromagnetFigure({caption:"Strengthening an electromagnet."})`,
      `transformerFigure({caption:"Step-down transformer."})`,
    ],
    q: {
      "olphys-u6-magnetic-fields-q2": `electromagnetFigure({caption:"Increasing electromagnet strength."})`,
      "olphys-u6-magnetic-fields-q3": `motorEffectFigure({caption:"Fleming's left-hand rule."})`,
      "olphys-u6-induction-q3": `transformerFigure({caption:"Np=500, Ns=2000, Vp=240 V."})`,
      "olphys-u6-induction-q15": `transformerFigure({caption:"Ideal transformer voltage-turns relation."})`,
    },
    newQ: String.raw`        {
          id: "cieolp-u6-induction-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The table gives the transformer data. (a) State whether it is step-up or step-down. (b) Calculate the secondary voltage. (c) Explain why the primary current increases when the secondary current increases.",
          figure: acctTable(["Quantity", "Value"], [["Primary turns", "200"], ["Secondary turns", "800"], ["Primary voltage", "230 V"]], {title:"Transformer data", caption:"Ideal transformer."}),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Transformer", statement: "$\\frac{V_s}{V_p}=\\frac{N_s}{N_p}$; power is conserved." },
            ],
            steps: [
              { reasoning: "Secondary has more turns, so step-up.", marks: 1, markCode: "M" },
              { reasoning: "Calculate Vs.", working: "V_s = 230 \\times \\frac{800}{200} = 920\\ \\text{V}", marks: 1, markCode: "A" },
              { reasoning: "Explain power conservation: higher output current requires higher input current.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) step-up (b) $920$ V (c) power conserved",
            commonErrors: ["Inverting the turns ratio."],
          },
        }`,
  },
};

function ensureImport(src, names) {
  const wanted = [...new Set(names)].sort();
  if (wanted.length === 0) return src;
  const importLine = `import { ${wanted.join(", ")} } from "../figures.ts";\n`;
  if (src.includes('from "../figures.ts"')) {
    const re = /import \{([^}]*)\} from "\.\.\/figures\.ts";/;
    return src.replace(re, (m, list) => {
      const cur = list.split(",").map((s) => s.trim()).filter(Boolean);
      const all = [...new Set([...cur, ...wanted])].sort();
      return `import { ${all.join(", ")} } from "../figures.ts";`;
    });
  }
  return src.replace(/(import type \{ Lesson \} from "[^"]+";\n)/, `$1${importLine}`);
}

function figureNames(expr) {
  const names = new Set();
  for (const m of expr.matchAll(/\b([A-Za-z][A-Za-z0-9]*)\s*\(/g)) names.add(m[1]);
  return [...names];
}

function addSectionFigures(src, exprs) {
  let i = 0;
  const out = src.replace(/^( {12}heading: "[^"]+",)\n( {12})body:/gm, (m, h, ind) => {
    const expr = exprs[i++];
    if (!expr) throw new Error(`extra section at ${i}`);
    return `${h}\n${ind}figure: ${expr},\n${ind}body:`;
  });
  if (i !== exprs.length) throw new Error(`expected ${exprs.length} sections, inserted ${i}`);
  return out;
}

function addWorkedFigures(src, exprs) {
  let i = 0;
  const out = src.replace(/^( {8}workedExample: \{\n)( {10})(problem:)/gm, (m, a, ind, p) => {
    const expr = exprs[i++];
    if (!expr) throw new Error(`extra worked example at ${i}`);
    return `${a}${ind}figure: ${expr},\n${ind}${p}`;
  });
  if (i !== exprs.length) throw new Error(`expected ${exprs.length} worked examples, inserted ${i}`);
  return out;
}

function addQuestionFigure(src, id, expr) {
  const idIdx = src.indexOf(`id: "${id}"`);
  if (idIdx < 0) throw new Error(`missing question ${id}`);
  const stemIdx = src.indexOf('stem: "', idIdx);
  if (stemIdx < 0) throw new Error(`missing stem for ${id}`);
  const eol = src.indexOf("\n", stemIdx);
  if (eol < 0) throw new Error(`missing eol for ${id}`);
  const before = src.slice(0, eol + 1);
  const after = src.slice(eol + 1);
  if (after.startsWith("          figure:")) throw new Error(`figure already present for ${id}`);
  return before + `          figure: ${expr},\n` + after;
}

function addNewQuestion(src, newQ) {
  const marker = "\n      ],\n    },\n  ],\n  notes:";
  const idx = src.lastIndexOf(marker);
  if (idx < 0) throw new Error("notes marker not found");
  return src.slice(0, idx) + "\n" + newQ + src.slice(idx);
}

for (const [rel, data] of Object.entries(files)) {
  const file = path.join(base, rel);
  let src = fs.readFileSync(file, "utf8");
  if (src.includes('from "../figures.ts"') && src.includes('cieolp-u')) {
    console.log(`skip already updated ${rel}`);
    continue;
  }
  const allExprs = [
    ...data.sections,
    ...data.worked,
    ...Object.values(data.q),
    data.newQ,
  ];
  const names = allExprs.flatMap(figureNames).filter((n) =>
    ["graphFigure","vectorFigure","forceDiagram","freeBodyFigure","vectorArrowFigure","transverseWaveFigure","longitudinalWaveFigure","mirrorFigure","refractionFigure","convexLensFigure","concaveLensFigure","eyeFigure","emSpectrumFigure","pendulumFigure","leverFigure","inclinedPlaneFigure","springFigure","buoyancyFigure","fluidPressureFigure","seriesCircuit","parallelCircuit","ivGraph","electromagnetFigure","transformerFigure","barMagnetFigure","motorEffectFigure","generatorFigure","thermometerFigure","diffractionFigure","echoFigure","prismFigure","pupilFigure","labeledFigure","curveGraph","acctTable","compareTables","processFigure"].includes(n)
  );
  src = ensureImport(src, names);
  src = addSectionFigures(src, data.sections);
  src = addWorkedFigures(src, data.worked);
  for (const [id, expr] of Object.entries(data.q)) src = addQuestionFigure(src, id, expr);
  src = addNewQuestion(src, data.newQ);
  fs.writeFileSync(file, src);
  console.log(`updated ${rel}`);
}
