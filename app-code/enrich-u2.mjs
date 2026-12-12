import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIR = String.raw`C:\Users\HP\Desktop\Akademik Space\app-code\src\content\courses\cie-primary-science\unit-2`;

// acctTable(columns, rows, opts) — rows is array-of-arrays.
const FILES = {
  "lesson-2-1.ts": {
    concepts: [
      {
        sections: [
          `forcesFigure({forces:[{name:"push",direction:"right"},{name:"pull",direction:"left"}],objectLabel:"box",caption:"Pushes and pulls are forces that can start, stop or change motion."})`,
          `acctTable(["Force","What it does","Example"],[["Gravity","Pulls objects towards the Earth","A dropped ball"],["Friction","Slows rubbing surfaces","Brakes on a bike"],["Push","Moves something away","Kicking a ball"],["Pull","Moves something closer","Opening a drawer"]],{caption:"Common forces and what they do."})`,
        ],
        worked: `forcesFigure({forces:[{name:"gravity",direction:"down"}],objectLabel:"ball",caption:"Gravity pulls the dropped ball towards the Earth."})`,
        qfigs: {
          "Three objects need forces of 10 N": `acctTable(["Object","Force needed to move it"],[["Object 1","10 N"],["Object 2","20 N"],["Object 3","30 N"],["All three together","? N"]],{caption:"Each object needs its own push — the total is found by adding."})`,
        },
      },
      {
        sections: [
          `acctTable(["Vehicle","Speed"],[["Car","60 km/h"],["Bicycle","15 km/h"],["Runner","5 m/s"]],{caption:"Speed tells us how fast something moves."})`,
          `dataGraph([[0,0],[1,60],[2,120]],{x:[0,2.5],y:[0,150],label:"car: distance vs time",caption:"A car covering 120 km in 2 hours — distance grows steadily with time."})`,
        ],
        worked: `dataGraph([[0,0],[2,120]],{x:[0,3],y:[0,150],label:"120 km in 2 h",caption:"Speed = distance ÷ time = 120 ÷ 2 = 60 km/h."})`,
        qfigs: {
          "Two runners: Runner A runs 200 m": `acctTable(["Runner","Distance","Time","Speed"],[["Runner A","200 m","40 s","5 m/s"],["Runner B","180 m","30 s","6 m/s"]],{caption:"Work out each speed, then compare."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-s4-mo-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The graph shows the distance a cyclist travels from home over 4 hours. Between hour 1 (40 km) and hour 3 (100 km) the cyclist rides at a steady speed, then stops. Calculate the cyclist's speed between hours 1 and 3.",
      figure: `dataGraph([[0,0],[1,40],[2,70],[3,100],[4,100]],{x:[0,4],y:[0,120],label:"distance from home (km)",caption:"The cyclist stops after hour 3 — the line goes flat."})`,
      principles: [{ kind: "technique", name: "Speed", statement: "speed = distance ÷ time" }],
      steps: [
        { reasoning: "Read the distances: 40 km at hour 1 and 100 km at hour 3.", marks: 1, markCode: "M" },
        { reasoning: "Distance covered = $100 - 40 = 60$ km; time = $3 - 1 = 2$ h.", marks: 1, markCode: "M" },
        { reasoning: "Speed = $60 \\div 2 = 30$ km/h.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "30 km/h",
    },
  },

  "lesson-2-2.ts": {
    concepts: [
      {
        sections: [
          `acctTable(["Material","Property","Used for"],[["Glass","Transparent","Windows"],["Metal","Conducts electricity","Wires"],["Rubber","Flexible","Boot soles"],["Wood","Hard and opaque","Furniture"]],{caption:"We choose materials because of their properties."})`,
          `compareTables({title:"Glass",columns:["Property","Yes/No"],rows:[["Transparent","Yes"],["Conducts electricity","No"],["Waterproof","Yes"]]},{title:"Metal",columns:["Property","Yes/No"],rows:[["Transparent","No"],["Conducts electricity","Yes"],["Strong","Yes"]]},{caption:"Different materials suit different jobs."})`,
        ],
        worked: `compareTables({title:"Plastic",columns:["Property","Raincoat needs"],rows:[["Waterproof","Yes — keeps rain out"],["Does not tear easily","Yes — lasts longer"],["Transparent","No need"]]},{title:"Paper",columns:["Property","Raincoat needs"],rows:[["Waterproof","No — gets soggy"],["Does not tear easily","No — tears"],["Lightweight","Yes"]]},{caption:"Plastic suits a raincoat better than paper."})`,
        qfigs: {
          "6 objects are checked for transparency": `acctTable(["Result","Number of objects"],[["Transparent (see-through)","2"],["Opaque (not see-through)","4"]],{caption:"Results of the transparency test on 6 objects."})`,
        },
      },
      {
        sections: [
          `acctTable(["Material","In water?"],[["Sugar","Soluble — dissolves"],["Salt","Soluble — dissolves"],["Sand","Insoluble — settles"],["Oil","Insoluble — floats"]],{caption:"Soluble materials dissolve; insoluble ones do not."})`,
          `processFigure([{title:"Add the material to water",subtitle:"in a stirred beaker"},{title:"Stir",subtitle:"mix it well"},{title:"Observe",subtitle:"does it disappear?"},{title:"Decide",subtitle:"dissolved = soluble"}],{layout:"row",caption:"A simple solubility test."})`,
        ],
        worked: `dissolvingFigure({solute:"sand",caption:"Sand does not dissolve — it stays as visible grains settled at the bottom."})`,
        qfigs: {
          "6 powders in water": `acctTable(["Result","Number of powders"],[["Dissolve completely (soluble)","4"],["Leave residue (insoluble)","2"]],{caption:"Results of testing 6 powders in water."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-s5-so-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The table shows four powders tested in water. (a) Which powders are soluble? (b) Which are insoluble? (c) How could you recover a dissolved powder from the water?",
      figure: `acctTable(["Powder","What happens in water"],[["Powder A","Disappears completely"],["Powder B","Disappears completely"],["Powder C","Settles at the bottom"],["Powder D","Forms a separate oily layer"]],{caption:"Solubility test results for four powders."})`,
      principles: [{ kind: "definition", name: "Solubility", statement: "Soluble materials dissolve in water; insoluble ones do not." }],
      steps: [
        { reasoning: "Powders A and B disappear — they dissolve, so they are soluble.", marks: 1, markCode: "B" },
        { reasoning: "Powders C and D stay visible — they are insoluble.", marks: 1, markCode: "B" },
        { reasoning: "Evaporate the water — the dissolved powder is left behind.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "A and B soluble; C and D insoluble; evaporate the water to recover the powder",
    },
  },

  "lesson-2-3.ts": {
    concepts: [
      {
        sections: [
          `solarSystemFigure({caption:"The Sun is at the centre; eight planets orbit it."})`,
          `dayNightFigure({caption:"Earth spins on its axis — the sunlit side has day, the dark side has night."})`,
        ],
        worked: `dayNightFigure({caption:"Earth's rotation on its axis causes day and night."})`,
        qfigs: {
          "How many orbits does Earth complete in 3 years": `acctTable(["Time","Earth's orbits"],[["1 year","1"],["2 years","2"],["3 years","3"]],{caption:"Earth orbits the Sun once each year."})`,
        },
      },
      {
        sections: [
          `processFigure([{title:"Collect waste",subtitle:"paper, plastic, glass, metal"},{title:"Sort materials",subtitle:"separate by type"},{title:"Process",subtitle:"melt or pulp into new material"},{title:"Make new products",subtitle:"the cycle repeats"}],{layout:"cycle",loop:true,caption:"Recycling turns waste back into useful materials."})`,
          `compareTables({title:"Renewable",columns:["Resource","Why it renews"],rows:[["Sunlight","Always shining"],["Wind","Always blowing"],["Water (rivers)","Water cycle replaces it"],["Wood","Trees can be replanted"]]},{title:"Non-renewable",columns:["Resource","Problem"],rows:[["Coal","Runs out; pollutes when burned"],["Oil","Runs out; pollutes when burned"],["Natural gas","Runs out; pollutes when burned"]]},{caption:"Renewable resources replace themselves; non-renewables will run out."})`,
        ],
        worked: `acctTable(["Resource","Renewable or non-renewable?","Why"],[["Sunlight","Renewable","Always available"],["Coal","Non-renewable","Takes millions of years; pollutes"]],{caption:"Sunlight will always be available — it is renewable."})`,
        qfigs: {
          "10 items for recycling": `acctTable(["Material","Items collected"],[["Paper","4"],["Plastic","3"],["Glass","3"],["Total","10"]],{caption:"A class recycling sort."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-s6-en-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The table lists energy sources. (a) Name two renewable sources. (b) Name two non-renewable sources. (c) Explain one reason why burning coal causes pollution.",
      figure: `acctTable(["Energy source","Type","Burning it pollutes?"],[["Solar","Renewable","No"],["Wind","Renewable","No"],["Coal","Non-renewable","Yes — smoke and gases"],["Oil","Non-renewable","Yes — smoke and gases"],["Natural gas","Non-renewable","Yes — smoke and gases"]],{caption:"Energy sources classified by type."})`,
      principles: [{ kind: "definition", name: "Renewable energy", statement: "Replaces itself naturally and will not run out." }],
      steps: [
        { reasoning: "Solar and wind are renewable — they replace themselves naturally.", marks: 1, markCode: "B" },
        { reasoning: "Coal, oil and natural gas are non-renewable — they will run out.", marks: 1, markCode: "B" },
        { reasoning: "Burning coal releases smoke and harmful gases into the air.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Renewable: solar, wind; non-renewable: coal, oil, gas; burning coal releases smoke and polluting gases",
    },
  },

  "lesson-2-4.ts": {
    concepts: [
      {
        sections: [
          `shadowFigure({caption:"Light travels in straight lines — an opaque object blocks it and casts a shadow."})`,
          `circuitFigure({caption:"A complete loop lets current flow from the cell through the lamp and back."})`,
        ],
        worked: `circuitFigure({open:true,caption:"A disconnected wire breaks the loop — no current flows, so the torch goes off."})`,
        qfigs: {
          "You test 6 materials in a circuit": `acctTable(["Result","Number of materials"],[["Lamp lights — conductor","4"],["Lamp stays off — insulator","2"]],{caption:"Results of testing 6 materials in a circuit."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-ls-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The circuit shown has an open switch. (a) Will the lamp light? (b) What must you do to make the lamp light? (c) Name one safety rule when using electricity at home.",
      figure: `circuitFigure({open:true,caption:"The switch in the bottom wire is open — the loop is broken."})`,
      principles: [{ kind: "definition", name: "Circuit", statement: "Current flows only in a complete loop." }],
      steps: [
        { reasoning: "No — the open switch breaks the loop, so no current reaches the lamp.", marks: 1, markCode: "B" },
        { reasoning: "Close the switch to complete the circuit.", marks: 1, markCode: "B" },
        { reasoning: "e.g. never touch sockets or keep liquids away from plugs.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Lamp will not light; close the switch; e.g. keep water away from plugs",
    },
  },

  "lesson-2-5.ts": {
    concepts: [
      {
        sections: [
          `statesFigure({caption:"Solid keeps its shape, liquid takes the container's shape, gas fills all the space."})`,
          `dissolvingFigure({solute:"salt",caption:"When salt dissolves, its particles spread through the water — a solution."})`,
        ],
        worked: `dissolvingFigure({solute:"sugar",caption:"Sugar dissolves — its tiny particles spread through the warm water."})`,
        qfigs: {
          "dissolve sugar in 3 glasses": `acctTable(["Glass","Did the sugar fully dissolve?"],[["Glass 1","Yes"],["Glass 2","No — some sugar left"],["Glass 3","Yes"]],{caption:"Results of dissolving sugar in 3 glasses of water."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-mm-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The diagram shows the particles of a substance spread far apart, moving quickly. (a) Which state of matter is this? (b) What would the particles look like if the substance were a liquid? (c) Name one process that could change this gas into a liquid.",
      figure: `particleFigure("gas",{caption:"The particles are far apart and moving quickly — typical of a gas."})`,
      principles: [{ kind: "definition", name: "States of matter", statement: "Gas particles are far apart and move fast; liquid particles are close but free to move." }],
      steps: [
        { reasoning: "It is a gas — particles are far apart and moving quickly.", marks: 1, markCode: "B" },
        { reasoning: "As a liquid the particles would be close together but still able to move past each other.", marks: 1, markCode: "B" },
        { reasoning: "Condensation — cooling the gas turns it into a liquid.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Gas; particles close together but free to move; condensation",
    },
  },

  "lesson-2-6.ts": {
    concepts: [
      {
        sections: [
          `acctTable(["Material","Hard/Soft","Flexible/Stiff","Transparent/Opaque"],[["Wood","Hard","Stiff","Opaque"],["Rubber","Soft","Flexible","Opaque"],["Glass","Hard","Stiff","Transparent"],["Cloth","Soft","Flexible","Opaque"]],{caption:"Materials are grouped by properties you can test."})`,
          `acctTable(["Variable","In the paper-strength test","Treatment"],[["Independent variable","Material type","Changed on purpose"],["Dependent variable","Load held before tearing","Measured"],["Control variables","Strip size, method, repeats","Kept the same"]],{caption:"A fair test changes only one variable."})`,
        ],
        worked: `acctTable(["Paper","Load held before tearing (kg)"],[["Paper A","2"],["Paper B","3"],["Paper C","1"]],{caption:"Identical strips tested the same way — only the paper differs."})`,
        qfigs: {
          "three repeats of a strength test": `acctTable(["Repeat","Load held before tearing (kg)"],[["1","2"],["2","3"],["3","2"]],{caption:"Results of three repeats of the strength test."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-mt-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The table shows how much water three towel brands absorbed in identical tests. (a) Which brand absorbed the most water? (b) How much more did Brand A absorb than Brand C? (c) Suggest one way to make this test more reliable.",
      figure: `acctTable(["Brand","Water absorbed (ml)"],[["Brand A","45"],["Brand B","30"],["Brand C","20"]],{caption:"Water absorption results for three towel brands."})`,
      principles: [{ kind: "technique", name: "Fair testing", statement: "Change one variable, keep the rest the same, and repeat for reliability." }],
      steps: [
        { reasoning: "Brand A absorbed the most — 45 ml.", marks: 1, markCode: "B" },
        { reasoning: "$45 - 20 = 25$ ml more than Brand C.", marks: 1, markCode: "M" },
        { reasoning: "e.g. repeat the test more times or use more towels of each brand.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Brand A; 25 ml more; e.g. repeat the test",
    },
  },

  "lesson-2-7.ts": {
    concepts: [
      {
        sections: [
          `shadowFigure({caption:"Light travels in straight lines — an opaque object blocks it and casts a shadow."})`,
          `soundFigure({caption:"Vibrations push air particles — the sound waves travel to your ears."})`,
        ],
        worked: `shadowFigure({lowSun:true,caption:"A low sun sends light at a shallow angle, so the shadow stretches longer."})`,
        qfigs: {
          "You make 4 shadow tests": `acctTable(["Result","Number of objects"],[["Block light completely (opaque)","3"],["Let light through","1"]],{caption:"Results of 4 shadow tests."})`,
          "In 5 sound tests": `acctTable(["Pitch","Number of tests"],[["High","3"],["Low","2"]],{caption:"Results of 5 sound tests."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-sn-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The diagram shows a lamp, two identical sticks and a screen. Stick A is close to the lamp and stick B is far from it. (a) Which stick casts the larger shadow on the screen? (b) Explain why. (c) What happens to a shadow if you move the screen further away?",
      figure: `labeledFigure({width:340,height:200,shapes:[{t:"circle",cx:35,cy:100,r:18,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"rect",x:105,y:75,w:12,h:55,rx:4,fill:"url(#g-slate)",opacity:0.9,stroke:"#334155",strokeWidth:1.5},{t:"rect",x:235,y:85,w:12,h:55,rx:4,fill:"url(#g-slate)",opacity:0.9,stroke:"#334155",strokeWidth:1.5},{t:"rect",x:300,y:40,w:12,h:130,rx:4,fill:"url(#g-slate)",opacity:0.5,stroke:"#475569",strokeWidth:2},{t:"path",d:"M105 85 L312 60 L312 160 L105 130 Z",fill:"#1e293b",opacity:0.35},{t:"path",d:"M117 88 L312 105 L312 125 L117 120 Z",fill:"#1e293b",opacity:0.6}],labels:[{text:"lamp",at:[35,70],anchor:"middle"},{text:"stick A (close)",at:[111,145],anchor:"middle"},{text:"stick B (far)",at:[241,155],anchor:"middle"},{text:"screen",at:[306,185],anchor:"middle"}],caption:"Stick A is nearer the lamp than stick B."})`,
      principles: [{ kind: "principle", name: "Shadow size", statement: "The nearer an opaque object is to the light, the larger its shadow." }],
      steps: [
        { reasoning: "Stick A casts the larger shadow.", marks: 1, markCode: "B" },
        { reasoning: "Light spreads out from the lamp, so a nearer object blocks a wider beam.", marks: 1, markCode: "M" },
        { reasoning: "The shadow grows larger as the screen moves further away.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Stick A — nearer objects cast larger shadows; moving the screen away enlarges the shadow",
    },
  },

  "lesson-2-8.ts": {
    concepts: [
      {
        sections: [
          `forcesFigure({forces:[{name:"push",direction:"right"},{name:"friction",direction:"left",color:"#dc2626"},{name:"gravity",direction:"down"}],objectLabel:"box on a surface",caption:"Forces change motion — friction acts against sliding."})`,
          `magnetFigure("attract",{caption:"Magnets have north and south poles — unlike poles attract."})`,
        ],
        worked: `compareTables({title:"Ice",columns:["Surface","Friction"],rows:[["Very smooth","Very little — skates slide"]]},{title:"Shoe sole",columns:["Surface","Friction"],rows:[["Rough","A lot — grips the ground"]]},{caption:"Rougher surfaces give more friction."})`,
        qfigs: {
          "You test 6 metals with a magnet": `acctTable(["Result","Number of metals"],[["Attracted by magnet","2"],["Not attracted","4"]],{caption:"Results of testing 6 metals with a magnet."})`,
          "a block slides 10 cm, 12 cm and 11 cm": `acctTable(["Repeat","Distance slid (cm)"],[["1","10"],["2","12"],["3","11"]],{caption:"Results of three friction tests."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-fm-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The figure shows two magnets with like poles (N and N) facing each other. (a) Will the magnets attract or repel? (b) What would happen if you turned one magnet around so unlike poles faced? (c) Name two materials that a magnet will NOT attract.",
      figure: `magnetFigure("repel",{caption:"The facing poles are both north — like poles repel."})`,
      principles: [{ kind: "definition", name: "Magnetic poles", statement: "Like poles repel; unlike poles attract. Only iron, steel, nickel and cobalt are magnetic." }],
      steps: [
        { reasoning: "They repel — like poles push apart.", marks: 1, markCode: "B" },
        { reasoning: "They would attract — unlike (N and S) poles pull together.", marks: 1, markCode: "B" },
        { reasoning: "e.g. aluminium, copper, plastic, wood — only iron/steel-type materials are magnetic.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Repel; turning one around makes them attract; e.g. aluminium and plastic",
    },
  },

  "lesson-2-9.ts": {
    concepts: [
      {
        sections: [
          `flowerFigure({caption:"Petals attract pollinators; stamens are male; the pistil is female."})`,
          `processFigure([{title:"Seed",subtitle:"dispersed to a new place"},{title:"Germination",subtitle:"seed wakes up"},{title:"Seedling",subtitle:"first leaves grow"},{title:"Adult plant",subtitle:"grows and flowers"},{title:"Flower",subtitle:"reproduction begins"},{title:"Pollination & fertilisation",subtitle:"pollen reaches ovule"},{title:"Seed dispersal",subtitle:"new seeds travel"}],{layout:"cycle",loop:true,caption:"The flowering plant life cycle repeats continuously."})`,
        ],
        worked: `flowerFigure({caption:"Dandelion seeds have feathery parachutes that carry them on the wind."})`,
        qfigs: {
          "8 seeds travel by wind and 6 by animals": `acctTable(["Dispersal method","Number of seeds"],[["Wind","8"],["Animals","6"],["Total","14"]],{caption:"Results of a seed dispersal survey."})`,
          "12 flowering plants. 7 are pollinated by insects": `acctTable(["Pollinator","Number of plants"],[["Insects","7"],["Wind","5"],["Total","12"]],{caption:"Pollination survey of a garden."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-pr-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The diagram shows the flowering plant life cycle. (a) Which stage comes immediately after fertilisation? (b) At which stage does the plant produce flowers? (c) Why is the life cycle drawn as a loop?",
      figure: `processFigure([{title:"Seed"},{title:"Germination"},{title:"Seedling"},{title:"Adult plant"},{title:"Flower"},{title:"Pollination"},{title:"Fertilisation"},{title:"Seed dispersal"}],{layout:"cycle",loop:true,caption:"The flowering plant life cycle."})`,
      principles: [{ kind:"definition", name:"Life cycle", statement:"The stages a living thing goes through, repeating continuously." }],
      steps: [
        { reasoning: "Seed dispersal (then germination) comes after fertilisation forms the seed.", marks: 1, markCode: "B" },
        { reasoning: "The adult plant produces flowers.", marks: 1, markCode: "B" },
        { reasoning: "The cycle repeats — seeds grow into plants that flower and make new seeds.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Seed dispersal; adult plant; the cycle repeats as new seeds grow into new plants",
    },
  },

  "lesson-2-10.ts": {
    concepts: [
      {
        sections: [
          `acctTable(["Rock type","How it forms","Example"],[["Igneous","Molten rock cools","Granite, basalt"],["Sedimentary","Layers of sediment pressed","Sandstone, limestone"],["Metamorphic","Heat and pressure change rock","Marble, slate"]],{caption:"The three rock types form in different ways."})`,
          `processFigure([{title:"Igneous rock",subtitle:"cooled magma"},{title:"Weathering & erosion",subtitle:"breaks into sediment"},{title:"Sediment",subtitle:"sand, mud, shells"},{title:"Sedimentary rock",subtitle:"layers pressed together"},{title:"Heat & pressure",subtitle:"deep underground"},{title:"Metamorphic rock",subtitle:"changed rock"},{title:"Melting",subtitle:"becomes magma again"}],{layout:"cycle",loop:true,caption:"The rock cycle — rocks are always changing form."})`,
        ],
        worked: `acctTable(["Feature","Limestone"],[["Has layers","Yes"],["Contains fossils","Yes"],["Formed from","Compressed sediment and shells"],["Rock type","Sedimentary"]],{caption:"Limestone's layers and fossils show it is sedimentary."})`,
        qfigs: {
          "3 igneous rocks weather to sediment and 2 sedimentary rocks form": `acctTable(["Stage","Number of rocks"],[["Igneous rocks weathering","3"],["Sedimentary rocks forming","2"],["Total involved","5"]],{caption:"A simple rock cycle model."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-rs-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The diagram shows the rock cycle. (a) Name the process that turns sedimentary rock into metamorphic rock. (b) What must happen to metamorphic rock before it can become igneous again? (c) Which rock type forms when magma cools?",
      figure: `processFigure([{title:"Igneous rock"},{title:"Weathering"},{title:"Sediment"},{title:"Sedimentary rock"},{title:"Heat & pressure"},{title:"Metamorphic rock"},{title:"Melting"},{title:"Magma"}],{layout:"cycle",loop:true,caption:"The rock cycle repeats."})`,
      principles: [{ kind:"definition", name:"Rock cycle", statement:"Igneous → sediment → sedimentary → metamorphic → magma → igneous." }],
      steps: [
        { reasoning: "Heat and pressure deep underground change sedimentary rock into metamorphic rock.", marks: 1, markCode: "B" },
        { reasoning: "It must melt into magma first, then cool to become igneous.", marks: 1, markCode: "M" },
        { reasoning: "Igneous rock forms when magma (or lava) cools.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Heat and pressure; it must melt into magma; igneous",
    },
  },

  "lesson-2-11.ts": {
    concepts: [
      {
        sections: [
          `chainFigure(["Producer (plant)","Herbivore","Carnivore","Top predator"],{subs:["makes food","eats plants","eats herbivores","eats carnivores"],caption:"A food chain shows the direction of energy flow — arrows point from food to eater."})`,
          `acctTable(["Trophic level","Example","Share of energy"],[["Producer","Grass","Most — captures sunlight"],["Primary consumer","Rabbit","~10%"],["Secondary consumer","Fox","~1%"],["Top predator","Eagle","~0.1%"]],{caption:"Only about 10% of energy passes to the next level — most is lost as heat."})`,
        ],
        worked: `chainFigure(["grass","grasshopper","frog","snake","eagle"],{caption:"grass → grasshopper → frog → snake → eagle"})`,
        qfigs: {
          "100 units of energy enter grass": `acctTable(["Level","Energy (units)"],[["Grass (producer)","100"],["Rabbit (herbivore)","~10"],["Fox (carnivore)","~1"],["Eagle (top predator)","~0.1"]],{caption:"Only ~10% of energy transfers at each step."})`,
          "A food chain has 4 levels": `acctTable(["Level","Energy (units)"],[["Producer","1000"],["Level 2","~100"],["Level 3","~10"],["Level 4","~1"]],{caption:"Energy decreases at each level of the food chain."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-fc-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The diagram shows a food chain in a meadow. (a) Which organism is the producer? (b) If all the rabbits were removed, what would happen to the foxes and to the grass? Explain.",
      figure: `chainFigure(["grass","rabbit","fox"],{subs:["producer","herbivore","carnivore"],caption:"Energy flows grass → rabbit → fox."})`,
      principles: [{ kind:"definition", name:"Food chain", statement:"Energy flows producer → herbivore → carnivore; removing a link affects the whole chain." }],
      steps: [
        { reasoning: "Grass is the producer — it makes food using sunlight.", marks: 1, markCode: "B" },
        { reasoning: "Foxes would lose their food source and numbers would fall.", marks: 1, markCode: "M" },
        { reasoning: "With fewer rabbits eating it, the grass would grow more.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Grass; foxes decline (no food), grass increases (less eaten)",
    },
  },

  "lesson-2-12.ts": {
    concepts: [
      {
        sections: [
          `processFigure([{title:"Seed",subtitle:"needs water and warmth"},{title:"Germination",subtitle:"root and shoot emerge"},{title:"Seedling",subtitle:"first leaves"},{title:"Adult plant",subtitle:"grows tall"},{title:"Flower",subtitle:"reproduction"},{title:"Pollination",subtitle:"pollen transfer"},{title:"Fertilisation",subtitle:"seed forms"},{title:"Seed dispersal",subtitle:"wind, water, animals"}],{layout:"cycle",loop:true,caption:"The plant life cycle from seed to seed."})`,
          `compareTables({title:"Desert plant",columns:["Feature","Helps it survive"],rows:[["Thick stem","Stores water"],["Spines","Reduce water loss"],["Shallow wide roots","Catch rain quickly"]]},{title:"Pond plant",columns:["Feature","Helps it survive"],rows:[["Floating leaves","Reach sunlight"],["Soft stems","Float on water"],["Roots in mud","Anchor the plant"]]},{caption:"Plants are adapted to their habitats."})`,
        ],
        worked: `acctTable(["Cactus feature","How it helps"],[["Thick stem","Stores water for dry times"],["Spines","Reduce water loss; protect"],["Shallow wide roots","Absorb rain quickly"]],{caption:"A cactus survives the desert using these adaptations."})`,
        qfigs: {
          "10 seeds dispersed: 6 by wind": `acctTable(["Dispersal method","Number of seeds"],[["Wind","6"],["Animals","4"],["Total","10"]],{caption:"Seed dispersal in a garden."})`,
          "15 flowers pollinated by insects and 10 by wind": `acctTable(["Pollinator","Number of flowers"],[["Insects","15"],["Wind","10"],["Difference","5 more by insects"]],{caption:"Pollination study results."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-pg-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The table matches plants to their habitats. (a) Which plant is adapted to a dry habitat? (b) How does the water lily stay on the pond surface? (c) Suggest one adaptation a plant in a very windy place might have.",
      figure: `acctTable(["Plant","Habitat","Key adaptation"],[["Cactus","Desert","Thick stem stores water"],["Water lily","Pond","Floating leaves and stems"],["Ivy","Wall or woodland","Climbs with tendrils"]],{caption:"Plants matched to their habitats."})`,
      principles: [{ kind:"definition", name:"Adaptation", statement:"A feature that helps an organism survive in its habitat." }],
      steps: [
        { reasoning: "The cactus — its thick stem stores water for dry conditions.", marks: 1, markCode: "B" },
        { reasoning: "Its leaves and stems float, holding it on the water surface.", marks: 1, markCode: "B" },
        { reasoning: "e.g. strong flexible stem, deep roots, or seeds dispersed by wind.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Cactus; floating leaves/stems; e.g. strong roots or wind-dispersed seeds",
    },
  },

  "lesson-2-13.ts": {
    concepts: [
      {
        sections: [
          `shadowFigure({caption:"Opaque objects block light and cast shadows; the shadow's size changes with the light's position."})`,
          `seeingFigure({caption:"We see objects when light reflects off them into our eyes."})`,
        ],
        worked: `shadowFigure({lowSun:true,caption:"At sunrise the sun is low — light hits at a shallow angle and the shadow stretches far."})`,
        qfigs: {
          "You test 5 materials for shadows": `acctTable(["Result","Number of materials"],[["Make clear shadows (opaque)","3"],["Make no shadow","2"]],{caption:"Results of testing 5 materials for shadows."})`,
          "a stick's shadow is 20 cm at 9 am, 10 cm at noon and 25 cm at 5 pm": `dataGraph([[9,20],[12,10],[17,25]],{x:[8,18],y:[0,30],label:"shadow length (cm) vs time of day",caption:"Shadows are shortest at midday and longest morning/evening."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-lg-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The diagram shows a torch, an opaque block and a screen. The block is moved closer to the torch. (a) Predict what happens to the shadow's size on the screen. (b) Explain why using what you know about how light travels. (c) Name one material that would let light through and cast no shadow.",
      figure: `shadowFigure({caption:"The block can be moved closer to or further from the torch."})`,
      principles: [{ kind:"principle", name:"Light and shadows", statement:"Light travels in straight lines; nearer objects to the source cast larger shadows." }],
      steps: [
        { reasoning: "The shadow gets larger.", marks: 1, markCode: "B" },
        { reasoning: "Light spreads out from the torch, so a nearer object blocks a wider beam.", marks: 1, markCode: "M" },
        { reasoning: "e.g. glass or clear plastic — transparent materials let light through.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Shadow gets larger; light spreads from the torch; e.g. glass",
    },
  },

  "lesson-2-14.ts": {
    concepts: [
      {
        sections: [
          `compareTables({title:"Renewable",columns:["Source","Example"],rows:[["Solar","Sunlight"],["Wind","Moving air"],["Hydro","Flowing water"],["Wood","Replantable trees"]]},{title:"Non-renewable",columns:["Source","Example"],rows:[["Coal","Fossil fuel"],["Oil","Fossil fuel"],["Natural gas","Fossil fuel"],["Nuclear","Limited fuel"]]},{caption:"Renewable sources replace themselves; non-renewables will run out."})`,
          `acctTable(["Device","Energy in","Useful energy out","Wasted as"],[["Torch","Chemical (battery)","Light","Heat"],["Kettle","Electrical","Heat","Sound, a little light"],["Bicycle dynamo","Movement","Electrical","Heat"]],{caption:"Devices transfer energy — some is always wasted as heat."})`,
        ],
        worked: `processFigure([{title:"Wind moves the blades",subtitle:"movement energy"},{title:"Turbine spins the generator",subtitle:"movement → electrical"},{title:"Generator produces electricity",subtitle:"electrical energy"},{title:"Homes use the electricity",subtitle:"light, heat, movement"}],{layout:"row",caption:"A wind turbine turns wind energy into electrical energy."})`,
        qfigs: {
          "100 units of input energy but only 60 units": `acctTable(["Energy","Units"],[["Input energy","100"],["Useful work","60"],["Wasted (heat etc.)","40"]],{caption:"An energy budget for one device."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-en-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The table shows energy transfers for three devices. (a) Which device wastes the smallest share of its energy? (b) What energy transfer happens inside a torch? (c) Why is no device 100% efficient?",
      figure: `acctTable(["Device","Energy in","Useful out","Wasted"],[["Torch","Chemical","Light 70%","Heat 30%"],["Kettle","Electrical","Heat 90%","Sound/light 10%"],["Fan motor","Electrical","Movement 80%","Heat 20%"]],{caption:"Energy transfers for three devices."})`,
      principles: [{ kind:"definition", name:"Energy transfer", statement:"Energy changes form in devices; some is always wasted as heat." }],
      steps: [
        { reasoning: "The kettle wastes the least — only 10% — so it is the most efficient here.", marks: 1, markCode: "B" },
        { reasoning: "Chemical energy from the battery → light (and some heat).", marks: 1, markCode: "M" },
        { reasoning: "Some energy is always lost as heat or sound, so useful output is always less than input.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Kettle; chemical → light (+ heat); energy is always wasted as heat/sound",
    },
  },

  "lesson-2-15.ts": {
    concepts: [
      {
        sections: [
          `processFigure([{title:"Ice (solid)"},{title:"melt — heat"},{title:"Water (liquid)"},{title:"evaporate — heat"},{title:"Steam (gas)"},{title:"condense — cool"},{title:"Water (liquid)"},{title:"freeze — cool"}],{layout:"cycle",loop:true,caption:"Heating and cooling move water between solid, liquid and gas — all reversible."})`,
          `compareTables({title:"Reversible",columns:["Change","How to undo it"],rows:[["Melting ice","Freeze it again"],["Dissolving salt","Evaporate the water"],["Stretching a spring","Let go"]]},{title:"Irreversible",columns:["Change","Why it can't be undone"],rows:[["Burning toast","New substances formed"],["Cooking an egg","New substances formed"],["Rusting iron","New substance formed"]]},{caption:"Physical changes can be undone; chemical changes cannot."})`,
        ],
        worked: `dissolvingFigure({solute:"salt",caption:"Salt dissolves in water — evaporate the water and the salt is recovered unchanged."})`,
        qfigs: {
          "In 6 change tests, 4 are reversible": `acctTable(["Type","Number of tests"],[["Reversible","4"],["Irreversible","2"],["Total","6"]],{caption:"Results of 6 change tests."})`,
          "A kettle boils 500 mL of water": `acctTable(["Item","Amount"],[["Water in the kettle","500 mL"],["Evaporates as steam","200 mL"]],{caption:"What happens to the water when the kettle boils?"})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-ch-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The diagram shows how water changes state when heated and cooled. (a) Name the change when ice melts to water. (b) Name the change when steam condenses on a cold lid. (c) Which of these changes is irreversible, and why?",
      figure: `processFigure([{title:"Ice (solid)"},{title:"melt"},{title:"Water (liquid)"},{title:"evaporate"},{title:"Steam (gas)},{title:"condense"},{title:"Water (liquid)"},{title:"freeze"}],{layout:"cycle",loop:true,caption:"The states of water and the changes between them."})`,
      principles: [{ kind:"definition", name:"Changes of state", statement:"Melting, evaporation, condensation and freezing are all reversible physical changes." }],
      steps: [
        { reasoning: "Melting — solid to liquid.", marks: 1, markCode: "B" },
        { reasoning: "Condensation — gas to liquid on a cold surface.", marks: 1, markCode: "B" },
        { reasoning: "None of these — melting, evaporation, condensation and freezing are all reversible physical changes.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Melting; condensation; all of them are reversible",
    },
  },

  "lesson-2-16.ts": {
    concepts: [
      {
        sections: [
          `teethFigure({caption:"Incisors cut, canines tear, molars grind."})`,
          `circuitFigure({caption:"A circuit needs a cell, wires and a bulb in a complete loop."})`,
        ],
        worked: `circuitFigure({broken:true,caption:"One wire is disconnected — the loop is broken so no current flows and the bulb stays off."})`,
        qfigs: {
          "You build 4 circuits: 3 light the bulb": `acctTable(["Result","Number of circuits"],[["Bulb lights (complete circuit)","3"],["Bulb stays off (broken)","1"]],{caption:"Results of building 4 circuits."})`,
          "A class builds 5 circuits. 4 work": `acctTable(["Result","Number of circuits"],[["Working","4"],["Fails — has a break","1"],["Total","5"]],{caption:"Results of a class circuit test."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-th-q17",
      difficulty: "foundation",
      totalMarks: 3,
      stem: "Look at the circuit. The switch is open. (a) Will the bulb light? (b) What do you need to do to light the bulb? (c) Which part of the circuit gives the electricity?",
      figure: `circuitFigure({open:true,caption:"The switch is open — the loop is not complete."})`,
      principles: [{ kind:"definition", name:"Circuit", statement:"A complete loop is needed for electricity to flow." }],
      steps: [
        { reasoning: "No — the open switch means the loop is broken.", marks: 1, markCode: "B" },
        { reasoning: "Close the switch to complete the circuit.", marks: 1, markCode: "B" },
        { reasoning: "The cell (battery) supplies the electricity.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "No; close the switch; the cell",
    },
  },

  "lesson-2-17.ts": {
    concepts: [
      {
        sections: [
          `acctTable(["Group","Backbone?","Example"],[["Mammals","Yes","Dog"],["Birds","Yes","Robin"],["Reptiles","Yes","Lizard"],["Amphibians","Yes","Frog"],["Fish","Yes","Goldfish"],["Insects","No","Butterfly"],["Worms","No","Earthworm"]],{caption:"Vertebrates have backbones; invertebrates do not."})`,
          `magnetFigure("attract",{caption:"Magnets have north and south poles — like poles repel, unlike poles attract."})`,
        ],
        worked: `acctTable(["Animal","Backbone?","What it eats"],[["Butterfly","No — invertebrate","Plant nectar (herbivore)"],["Frog","Yes — vertebrate","Insects (carnivore)"],["Eagle","Yes — vertebrate","Small animals (carnivore)"]],{caption:"Butterflies have no backbone and eat plants."})`,
        qfigs: {
          "survey of 8 animals, 5 are vertebrates": `acctTable(["Group","Number found"],[["Vertebrates","5"],["Invertebrates","3"],["Total","8"]],{caption:"Results of an animal survey."})`,
          "6 pets are vertebrates and 4 are invertebrates": `acctTable(["Group","Number of pets"],[["Vertebrates","6"],["Invertebrates","4"],["Total","10"]],{caption:"Results of a class pet survey."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-am-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The figure shows two magnets with like poles (N and N) facing. (a) Will the magnets attract or repel? (b) Name two materials that magnets attract. (c) Why can't a magnet pick up an aluminium drinks can?",
      figure: `magnetFigure("repel",{caption:"Like poles (N and N) facing each other repel."})`,
      principles: [{ kind:"definition", name:"Magnetism", statement:"Like poles repel, unlike attract; only iron, steel, nickel and cobalt are magnetic." }],
      steps: [
        { reasoning: "They repel — like poles push apart.", marks: 1, markCode: "B" },
        { reasoning: "e.g. iron and steel (also nickel and cobalt).", marks: 1, markCode: "B" },
        { reasoning: "Aluminium is not a magnetic material, so the magnet's force does not attract it.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Repel; iron and steel; aluminium is not magnetic",
    },
  },

  "lesson-2-18.ts": {
    concepts: [
      {
        sections: [
          `acctTable(["Body part","Job it does"],[["Skull","Protects the brain"],["Ribs","Protect heart and lungs"],["Bones + muscles","Allow movement"],["Whole skeleton","Supports body and gives shape"]],{caption:"The skeleton supports, protects, moves and shapes the body."})`,
          `solarSystemFigure({caption:"The Sun is at the centre; eight planets orbit it."})`,
        ],
        worked: `dayNightFigure({caption:"Earth rotates on its axis — the sunlit side has day, the dark side has night."})`,
        qfigs: {
          "model with 9 planets, one is removed": `acctTable(["Model","Number of planets"],[["Before Pluto removed","9"],["After Pluto removed","8"]],{caption:"Counting the major planets."})`,
          "8 planets orbiting the Sun and 2 moons orbiting Earth": `acctTable(["Body","What it orbits","Number"],[["Planets","The Sun","8"],["Moons","Earth","2"],["Total orbiting bodies","—","10"]],{caption:"Counting orbiting bodies in the model."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-sx-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The diagram shows Earth and the Sun. (a) Which side of Earth has day? (b) What causes day and night? (c) How long does Earth take to spin once on its axis?",
      figure: `dayNightFigure({caption:"The sunlit side of Earth has day; the dark side has night."})`,
      principles: [{ kind:"definition", name:"Day and night", statement:"Caused by Earth's rotation on its axis once every 24 hours." }],
      steps: [
        { reasoning: "The side facing the Sun has day.", marks: 1, markCode: "B" },
        { reasoning: "Earth rotating (spinning) on its axis.", marks: 1, markCode: "M" },
        { reasoning: "24 hours (one day).", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Sunlit side; Earth's rotation; 24 hours",
    },
  },

  "lesson-2-19.ts": {
    concepts: [
      {
        sections: [
          `flowerFigure({caption:"Sepals protect, petals attract pollinators, stamens are male, pistil is female."})`,
          `processFigure([{title:"Evaporation",subtitle:"water heats to vapour"},{title:"Condensation",subtitle:"vapour cools into clouds"},{title:"Precipitation",subtitle:"rain, snow or hail falls"},{title:"Collection",subtitle:"water gathers in oceans, lakes, rivers"}],{layout:"cycle",loop:true,caption:"The water cycle repeats continuously."})`,
        ],
        worked: `processFigure([{title:"Evaporation"},{title:"Condensation"},{title:"Precipitation"},{title:"Collection"}],{layout:"cycle",loop:true,caption:"Evaporation → condensation → precipitation → collection → repeat."})`,
        qfigs: {
          "7 flowers are pollinated by insects and 5 by wind": `acctTable(["Pollinator","Number of flowers"],[["Insects","7"],["Wind","5"],["Total","12"]],{caption:"Flower pollination study."})`,
          "3 clouds forming and 5 rain events": `acctTable(["Water-cycle event","Number shown"],[["Clouds forming","3"],["Rain events","5"],["Total events","8"]],{caption:"Events shown on a water cycle diagram."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-fw-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The diagram shows the water cycle. (a) Name the stage where water vapour cools and forms clouds. (b) Name the stage where water falls from clouds as rain. (c) Where does most of Earth's water collect?",
      figure: `processFigure([{title:"Evaporation",subtitle:"water → vapour"},{title:"Condensation",subtitle:"vapour → clouds"},{title:"Precipitation",subtitle:"rain falls"},{title:"Collection",subtitle:"oceans, lakes, rivers"}],{layout:"cycle",loop:true,caption:"The water cycle."})`,
      principles: [{ kind:"definition", name:"Water cycle", statement:"Evaporation → condensation → precipitation → collection, repeating continuously." }],
      steps: [
        { reasoning: "Condensation — vapour cools into clouds.", marks: 1, markCode: "B" },
        { reasoning: "Precipitation — water falls as rain, snow or hail.", marks: 1, markCode: "B" },
        { reasoning: "In the oceans (and lakes, rivers, groundwater).", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Condensation; precipitation; oceans/lakes/rivers",
    },
  },

  "lesson-2-20.ts": {
    concepts: [
      {
        sections: [
          `acctTable(["System","Main job"],[["Circulatory","Transports oxygen, nutrients and waste"],["Respiratory","Takes in oxygen, removes carbon dioxide"],["Digestive","Breaks down food for the body"],["Skeletal","Supports and protects organs"]],{caption:"Body systems each do a special job."})`,
          `acctTable(["Rock type","How it forms","Example"],[["Igneous","Cooled magma or lava","Granite, basalt"],["Sedimentary","Compressed layers of sediment","Sandstone, limestone"],["Metamorphic","Heat and pressure change rock","Marble, slate"]],{caption:"Three rock types form in three different ways."})`,
        ],
        worked: `acctTable(["Feature","This rock"],[["Has layers and fossils","Sedimentary"],["Formed from cooled lava","Igneous"],["Changed by heat and pressure","Metamorphic"]],{caption:"Use the clues to identify the rock type."})`,
        qfigs: {
          "4 out of 6 samples show a colour change": `acctTable(["Result","Number of samples"],[["Colour change (reaction)","4"],["No colour change","2"],["Total","6"]],{caption:"Results of a reaction test."})`,
          "9 rocks: 4 igneous, 3 sedimentary and 2 metamorphic": `acctTable(["Rock type","Number in collection"],[["Igneous","4"],["Sedimentary","3"],["Metamorphic","2"],["Total","9"]],{caption:"A class rock collection."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-sr-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The table describes several changes. (a) Which two changes are chemical (irreversible) changes? (b) What evidence shows that a chemical reaction has happened? (c) Why is dissolving salt in water NOT a chemical change?",
      figure: `acctTable(["Change","What is observed"],[["Burning wood","Flame, ash, heat"],["Cooking an egg","Colour and texture change — cannot undo"],["Dissolving salt","No visible change — can be undone"],["Rusting a nail","Orange coating appears"]],{caption:"Observations for different changes."})`,
      principles: [{ kind:"definition", name:"Chemical change", statement:"Produces new substances; evidence includes gas, colour or temperature change." }],
      steps: [
        { reasoning: "Burning wood and rusting the nail are chemical changes (cooking the egg is too).", marks: 1, markCode: "B" },
        { reasoning: "e.g. gas bubbles, colour change, temperature change or a new substance forming.", marks: 1, markCode: "M" },
        { reasoning: "The salt is still salt — it can be recovered by evaporating the water, so it is a physical change.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Burning and rusting (cooking too); gas/colour/temperature change; salt is unchanged and recoverable",
    },
  },

  "lesson-2-21.ts": {
    concepts: [
      {
        sections: [
          `acctTable(["Variable type","In 'Does water affect plant growth?'","Treatment"],[["Independent variable","Amount of water","Changed on purpose"],["Dependent variable","Plant height growth","Measured"],["Control variables","Light, soil, temperature, pot size","Kept the same"]],{caption:"A fair test changes one variable and controls the rest."})`,
          `acctTable(["Water given (ml)","Mean plant height after 2 weeks (cm)"],[["0","3"],["50","6"],["100","9"],["150","12"]],{caption:"Results are recorded in a table so patterns are easy to see."})`,
        ],
        worked: `acctTable(["Brand","Water absorbed (ml)"],[["Brand A","45"],["Brand B","30"],["Brand C","38"]],{caption:"Brand A absorbed the most water in identical tests."})`,
        qfigs: {
          "ice cube melts in 4 min at 20°C, 2 min at 30°C, 1 min at 40°C": `dataGraph([[20,4],[30,2],[40,1]],{x:[15,45],y:[0,5],label:"melting time (min) vs temperature (°C)",caption:"Hotter water melts the ice cube faster."})`,
          "Trial results: plant heights 10 cm, 12 cm, 11 cm": `acctTable(["Trial","Plant height (cm)"],[["1","10"],["2","12"],["3","11"],["Mean","11"]],{caption:"Three trials for the same water amount."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-ws-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The table shows results for the investigation 'Does fertiliser make plants grow taller?' (a) What is the independent variable? (b) Which result looks like an anomaly? (c) Write a conclusion that answers the investigation question.",
      figure: `acctTable(["Fertiliser (g)","Mean plant height (cm)"],[["0","10"],["5","15"],["10","22"],["15","14"]],{caption:"Mean plant heights for four fertiliser amounts."})`,
      principles: [{ kind:"technique", name:"Analysing results", statement:"Identify patterns and anomalies; conclusions must answer the question and cite evidence." }],
      steps: [
        { reasoning: "The amount of fertiliser — it is the variable changed on purpose.", marks: 1, markCode: "B" },
        { reasoning: "The 15 g result (14 cm) is lower than the 10 g result (22 cm) — it does not fit the pattern.", marks: 1, markCode: "M" },
        { reasoning: "e.g. 'Fertiliser made plants grow taller up to 10 g (22 cm vs 10 cm without), so fertiliser affects growth.'", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Fertiliser amount; the 15 g result is anomalous; fertiliser increases growth (with evidence)",
    },
  },

  "lesson-2-22.ts": {
    concepts: [
      {
        sections: [
          `circuitFigure({caption:"A complete loop lets current flow — cell, wires, lamp and switch."})`,
          `acctTable(["Material","Result in circuit test","Type"],[["Copper wire","Lamp lights","Conductor"],["Steel spoon","Lamp lights","Conductor"],["Plastic ruler","Lamp stays off","Insulator"],["Rubber band","Lamp stays off","Insulator"],["Glass rod","Lamp stays off","Insulator"]],{caption:"If the lamp lights, the material is a conductor."})`,
        ],
        worked: `circuitFigure({open:true,caption:"Check the switch is closed, wires touch the terminals, and the cell is not flat — any break stops current."})`,
        qfigs: {
          "You test 6 materials: 4 light the lamp": `acctTable(["Result","Number of materials"],[["Lamp lights — conductor","4"],["Lamp stays off — insulator","2"]],{caption:"Results of testing 6 materials."})`,
          "A class tests 5 materials. 3 conduct": `acctTable(["Result","Number of materials"],[["Conduct (lamp lights)","3"],["Insulate (lamp off)","2"],["Total","5"]],{caption:"Results of a class conductor test."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-el-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The circuit has a break in the bottom wire at point X. (a) Will the lamp light? Explain. (b) How could you repair the circuit so the lamp lights? (c) Name two materials you could NOT use to bridge the gap.",
      figure: `circuitFigure({broken:true,caption:"There is a gap in the bottom wire at point X — the loop is broken."})`,
      principles: [{ kind:"definition", name:"Circuit", statement:"Current flows only in a complete loop; conductors carry current, insulators do not." }],
      steps: [
        { reasoning: "No — the break stops current flowing around the loop.", marks: 1, markCode: "B" },
        { reasoning: "Join the wires firmly, or bridge the gap with a conductor such as a paperclip.", marks: 1, markCode: "M" },
        { reasoning: "e.g. plastic or rubber — insulators would not carry the current.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "No — break stops current; fix the connection/bridge with metal; e.g. plastic, rubber",
    },
  },

  "lesson-2-23.ts": {
    concepts: [
      {
        sections: [
          `earthLayersFigure({caption:"Earth's layers: thin crust, thick hot mantle, hot core at the centre."})`,
          `volcanoFigure({caption:"Magma rises through a vent and erupts as lava."})`,
        ],
        worked: `earthLayersFigure({boundary:true,caption:"At plate boundaries the crust is weak — magma can escape (volcano) and plates can slip (earthquake)."})`,
        qfigs: {
          "study of 7 volcanoes, 5 erupt along plate boundaries": `acctTable(["Location","Number of volcanoes"],[["Along plate boundaries","5"],["Away from boundaries","2"],["Total","7"]],{caption:"Where volcanoes erupt."})`,
          "10 earthquakes recorded in a year: 7 near plate boundaries": `acctTable(["Location","Number of earthquakes"],[["Near plate boundaries","7"],["Away from boundaries","3"],["Total","10"]],{caption:"Earthquake locations in one year."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-ee-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The diagram shows Earth's layers. (a) Which layer is the thinnest? (b) Which layer is the hottest? (c) What is the crust broken into, and what do these pieces do?",
      figure: `earthLayersFigure({caption:"Earth's three layers: crust, mantle and core."})`,
      principles: [{ kind:"definition", name:"Earth's structure", statement:"Crust (thin), mantle (hot, semi-liquid), core (hottest centre); crust broken into moving tectonic plates." }],
      steps: [
        { reasoning: "The crust is the thinnest layer.", marks: 1, markCode: "B" },
        { reasoning: "The core is the hottest — it is the hot centre of the Earth.", marks: 1, markCode: "B" },
        { reasoning: "Tectonic plates — they slowly move on the mantle.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Crust; core; tectonic plates that slowly move",
    },
  },

  "lesson-2-24.ts": {
    concepts: [
      {
        sections: [
          `acctTable(["Enquiry type","What you do","Example"],[["Research","Use secondary sources","Books, websites"],["Fair testing","Change one variable","Fertiliser vs growth"],["Observing over time","Watch and record","Seed germination"],["Identifying/classifying","Sort by features","Rock types"],["Pattern seeking","Look for trends","Weather records"]],{caption:"Five types of enquiry scientists use."})`,
          `acctTable(["Graph type","Best for showing"],[["Bar chart","Comparing categories"],["Line graph","Change over time"],["Scatter graph","Relationship between two variables"]],{caption:"Choose the right graph for your data."})`,
        ],
        worked: `acctTable(["Variable","In fertiliser-type test","Treatment"],[["Independent variable","Fertiliser type","Changed on purpose"],["Dependent variable","Plant growth (height/mass)","Measured"],["Control variables","Light, water, soil, pot size, species","Kept the same"]],{caption:"Identify the variables before testing."})`,
        qfigs: {
          "50ml→2cm, 100ml→5cm, 150ml→9cm, 200ml→8cm": `dataGraph([[50,2],[100,5],[150,9],[200,8]],{x:[40,210],y:[0,10],label:"plant growth (cm) vs water (ml)",caption:"Growth rises with water, then dips slightly at 200 ml."})`,
          "Trial distances: 10 cm, 12 cm, 11 cm, 25 cm": `acctTable(["Trial","Distance (cm)"],[["1","10"],["2","12"],["3","11"],["4","25 (anomaly)"]],{caption:"Four trial distances."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-we-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The table shows mean plant heights for four fertiliser treatments. (a) Which fertiliser gave the tallest plants? (b) Suggest one improvement to make this investigation more reliable. (c) Write a conclusion for the investigation.",
      figure: `acctTable(["Fertiliser","Mean plant height (cm)"],[["None","9"],["Fertiliser A","12"],["Fertiliser B","18"],["Fertiliser C","15"]],{caption:"Mean heights for four fertiliser treatments."})`,
      principles: [{ kind:"technique", name:"Evaluation", statement:"Conclusions cite evidence; improvements add repeats, better equipment or tighter controls." }],
      steps: [
        { reasoning: "Fertiliser B gave the tallest plants — 18 cm.", marks: 1, markCode: "B" },
        { reasoning: "e.g. use more plants per group and repeat the test to check reliability.", marks: 1, markCode: "M" },
        { reasoning: "e.g. 'Fertiliser B produced the tallest plants (18 cm vs 9 cm with none), so fertiliser type affects growth.'", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Fertiliser B; e.g. more repeats; B gives tallest plants",
    },
  },

  "lesson-2-25.ts": {
    concepts: [
      {
        sections: [
          `acctTable(["Gas in air","Approximate share"],[["Nitrogen","~78%"],["Oxygen","~21%"],["Carbon dioxide","~0.04%"],["Water vapour","varies"]],{caption:"Air is a mixture of gases — mostly nitrogen and oxygen."})`,
          `seasonsFigure({caption:"Earth's tilted axis means each hemisphere gets more or less sunlight during the year — that makes the seasons."})`,
        ],
        worked: `seasonsFigure({caption:"When the northern hemisphere tilts away from the Sun it is winter there — but summer in the southern hemisphere."})`,
        qfigs: {
          "12 sites have plastic pollution and 8 have smoke pollution": `acctTable(["Pollution type","Number of sites"],[["Plastic","12"],["Smoke","8"],["Total polluted sites","20"]],{caption:"Results of a pollution survey."})`,
        },
      },
    ],
    newQ: {
      id: "cips-u2-at-q17",
      difficulty: "core",
      totalMarks: 3,
      stem: "The figure shows the Moon's phases. (a) Name the phase where the whole face is lit. (b) How long does the Moon take to orbit the Earth? (c) Why do we see different phases of the Moon?",
      figure: `moonPhasesFigure({caption:"The Moon's appearance changes as it orbits Earth."})`,
      principles: [{ kind:"definition", name:"Lunar phases", statement:"Phases change as the Moon orbits Earth (~29.5 days per cycle), showing different amounts of its sunlit face." }],
      steps: [
        { reasoning: "Full moon — the whole face is lit.", marks: 1, markCode: "B" },
        { reasoning: "About 29.5 days.", marks: 1, markCode: "B" },
        { reasoning: "We see different amounts of the Moon's sunlit half as it orbits Earth.", marks: 1, markCode: "A" },
      ],
      finalAnswer: "Full moon; ~29.5 days; different amounts of sunlit face visible",
    },
  },
};

// ---------------------------------------------------------------------------

const FACTORY_NAMES = [
  "labeledFigure","graphFigure","dataGraph","particleFigure","statesFigure",
  "dissolvingFigure","chainFigure","flowerFigure","teethFigure","forcesFigure",
  "magnetFigure","circuitFigure","solarSystemFigure","dayNightFigure",
  "earthLayersFigure","volcanoFigure","shadowFigure","seeingFigure","soundFigure",
  "seasonsFigure","moonPhasesFigure","acctTable","compareTables","processFigure",
];

function usedFactories(exprs) {
  const used = new Set();
  for (const e of exprs) {
    for (const name of FACTORY_NAMES) {
      if (new RegExp(`\\b${name}\\s*\\(`).test(e)) used.add(name);
    }
  }
  return [...used].sort();
}

function collectExprs(cfg) {
  const exprs = [];
  for (const c of cfg.concepts) {
    exprs.push(...c.sections, c.worked, ...Object.values(c.qfigs));
  }
  exprs.push(cfg.newQ.figure);
  return exprs;
}

function applyFile(file, cfg) {
  const path = join(DIR, file);
  const text = readFileSync(path, "utf8");
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const lines = text.split(/\r?\n/);

  const notesIdx = () => lines.findIndex((l) => l === "  notes: [");
  if (notesIdx() === -1) throw new Error(`${file}: no notes block`);

  // 1. Section figures on `body:` lines (lesson sections only, before notes).
  const sectionExprs = cfg.concepts.flatMap((c) => c.sections);
  let si = 0;
  for (let i = 0; i < notesIdx(); i++) {
    if (si >= sectionExprs.length) break;
    if (/^\s*body: ".*",\s*$/.test(lines[i])) {
      const expr = sectionExprs[si++];
      if (expr) {
        const indent = lines[i].match(/^\s*/)[0];
        lines.splice(i + 1, 0, `${indent}figure: ${expr},`);
        i++;
      }
    }
  }
  if (si !== sectionExprs.length) {
    throw new Error(`${file}: expected ${sectionExprs.length} section bodies, matched ${si}`);
  }

  // 2. Worked-example figures.
  let wi = 0;
  for (let i = 0; i < lines.length && wi < cfg.concepts.length; i++) {
    if (lines[i].includes("workedExample: {")) {
      const expr = cfg.concepts[wi++].worked;
      for (let j = i + 1; j < lines.length; j++) {
        if (lines[j] === "        },") {
          if (expr) lines.splice(j, 0, `          figure: ${expr},`);
          break;
        }
      }
    }
  }
  if (wi !== cfg.concepts.length) throw new Error(`${file}: workedExample count ${wi}`);

  // 3. Question figures on matching stem lines.
  for (const c of cfg.concepts) {
    for (const [substr, expr] of Object.entries(c.qfigs)) {
      let done = false;
      for (let i = 0; i < notesIdx(); i++) {
        if (lines[i].includes("stem:") && lines[i].includes(substr)) {
          const indent = lines[i].match(/^\s*/)[0];
          lines.splice(i + 1, 0, `${indent}figure: ${expr},`);
          done = true;
          break;
        }
      }
      if (!done) throw new Error(`${file}: stem not found: ${substr}`);
    }
  }

  // 4. New question before last `      ],` before `  notes: [`.
  const ni = notesIdx();
  let qClose = -1;
  for (let i = ni - 1; i >= 0; i--) {
    if (lines[i] === "      ],") { qClose = i; break; }
  }
  if (qClose === -1) throw new Error(`${file}: questions close not found`);
  const q = cfg.newQ;
  const qLines = [
    "        {",
    `          id: "${q.id}",`,
    `          difficulty: "${q.difficulty}",`,
    `          totalMarks: ${q.totalMarks},`,
    `          stem: "${q.stem}",`,
    `          figure: ${q.figure},`,
    `          response: { type: "open" },`,
    "          markscheme: {",
    "            principles: [",
    ...q.principles.map((p) => `              { kind: "${p.kind}", name: "${p.name}", statement: "${p.statement}" },`),
    "            ],",
    "            steps: [",
    ...q.steps.map((s) => `              { reasoning: "${s.reasoning}", marks: ${s.marks}, markCode: "${s.markCode}" },`),
    "            ],",
    `            finalAnswer: "${q.finalAnswer}",`,
    "          },",
    "        },",
  ];
  lines.splice(qClose, 0, ...qLines);

  // 5. Import after the type import (line index 1).
  const names = usedFactories(collectExprs(cfg));
  const importLines = [
    "import {",
    ...names.map((n) => `  ${n},`),
    '} from "../figures.ts";',
    "",
  ];
  lines.splice(1, 0, ...importLines);

  writeFileSync(path, lines.join(eol), "utf8");
  console.log(`${file}: sections=${sectionExprs.length} worked=${cfg.concepts.length} qfigs=${Object.values(cfg.concepts).reduce((a,c)=>a+Object.keys(c.qfigs).length,0)} imports=[${names.join(",")}]`);
}

for (const [file, cfg] of Object.entries(FILES)) {
  applyFile(file, cfg);
}
console.log("done");
