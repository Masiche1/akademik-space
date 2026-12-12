// Spec for myp-sciences-y1 enrichment.
module.exports = [
  // ============================================================ y1 u1 l1
  {
    file: "myp-sciences-y1/unit-1/lesson-1-1.ts",
    sections: {
      "Working safely": `mypSciHazards()`,
      "Variables and fair tests": `acctTable(["Type of variable","What you do with it","Example"],[["Independent","You change it","temperature of the water"],["Dependent","You measure it","time for sugar to dissolve"],["Control","You keep it the same","mass of sugar, volume of water"]],{title:"Variables in a fair test",caption:"Only the independent variable is changed — everything else is controlled."})`,
      "Writing a hypothesis": `processFigure([{title:"If — change one variable",icon:"flask"},{title:"Then — predicted effect",icon:"flask-conical"},{title:"Because — scientific reason",icon:"droplets"}],{caption:"A hypothesis links a change to an effect and gives a reason from science."})`,
      "Measuring accurately": `mypSciCylinder()`,
      "Recording data in a table": `acctTable(["Temperature (°C)","Time to dissolve (s)"],[["20","80"],["30","62"],["40","45"],["50","33"],["60","24"]],{title:"Results table",caption:"Column headings name the variable and include the unit."})`,
      "Graphs, trends and anomalies": `dataGraph([[20,80],[30,62],[40,45],[50,33],[60,24]],[x:[15,65],y:[0,90],label:"time (s)",caption:"As temperature rises, dissolving time falls — a negative correlation."])",
    },
    worked: [
      `acctTable(["Variable","In this investigation"],[["Independent variable","mass of the trolley"],["Dependent variable","distance the trolley rolls"],["Control variable","height of the ramp"]],{title:"Trolley investigation",caption:"Only the mass is changed; the ramp height is kept the same."})`,
      `dataGraph([[1,1.2],[2,1.4],[3,1.3],[4,2.5]],[x:[0,5],y:[0,3],label:"time (s)",caption:"The 4th reading (2.5 s) does not fit the pattern — it is anomalous. Mean of the rest = 1.3 s."])`,
    ],
    questionFigs: {
      "myps1-u1-lab-safety-variables-q11": `dataGraph([[1,94],[2,96],[3,98]],[x:[0,4],y:[80,110],label:"time (s)",caption:"Three trials of candle burning time."])",
      "myps1-u1-lab-safety-variables-q12": `dataGraph([[1,41],[2,43],[3,42]],[x:[0,4],y:[35,50],label:"distance (cm)",caption:"Three repeat distance measurements."])",
      "myps1-u1-lab-safety-variables-q13": `dataGraph([[1,55],[2,120],[3,57],[4,56]],[x:[0,5],y:[0,140],label:"time (s)",caption:"Four readings — one is anomalous."])`,
      "myps1-u1-measuring-recording-graphs-q4": `dataGraph([[0,3],[2,7],[4,11],[6,15],[8,19]],[x:[-1,9],y:[0,22],label:"height (cm)",caption:"Seedling height measured every two days."])",
      "myps1-u1-measuring-recording-graphs-q9": `dataGraph([[20,80],[30,62],[40,45],[50,33],[60,24]],[x:[15,65],y:[0,90],label:"time (s)",caption:"Time to dissolve at five temperatures."])",
    },
    newQuestion: {
      id: "myps1-u1-measuring-recording-graphs-q17",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The graph shows the time taken for 5 g of sugar to dissolve at five different temperatures. One point does not fit the pattern of the others.\n\n(a) Describe the overall trend shown by the graph.\n(b) Identify the anomalous point and state its coordinates.\n(c) Suggest one reason why this result might be anomalous.",
      figure: `dataGraph([[20,80],[30,62],[40,45],[50,33],[60,98]],[x:[15,65],y:[0,110],label:"time to dissolve (s)",caption:"Time to dissolve sugar vs temperature — one point is anomalous."])",
      response: { type: "open" },
      markscheme: {
        principles: [
          { kind: "principle", name: "Trend", statement: "A trend is the general pattern shown by the data, ignoring anomalies." },
          { kind: "principle", name: "Anomaly", statement: "An anomaly is a result that does not fit the pattern of the other results." },
        ],
        steps: [
          { part: "a", reasoning: "As temperature increases, the time taken to dissolve decreases (negative correlation).", working: "\\text{time falls as temperature rises}", marks: 1, markCode: "B" },
          { part: "b", reasoning: "The point (60, 98) does not fit — it lies far above the decreasing pattern.", working: "(60,\\ 98)", marks: 1, markCode: "B" },
          { part: "c", reasoning: "Any sensible reason: the sugar was not stirred enough, the water was not at the stated temperature, the student misread the stopwatch, or a measurement error occurred.", marks: 2, markCode: "R" },
        ],
        finalAnswer: "(a) Time to dissolve decreases as temperature increases. (b) The point at 60 °C, 98 s. (c) Any sensible experimental reason, e.g. insufficient stirring or a misread timer.",
        commonErrors: ["Describing the trend as 'temperature increases' instead of relating the two variables.", "Identifying a point that does fit the pattern."],
        examinerNote: "(a) B1 for negative correlation oe. (b) B1 for both coordinates correct. (c) R1 for a plausible experimental reason; allow any sensible suggestion.",
      },
    },
  },

  // ============================================================ y1 u1 l2
  {
    file: "myp-sciences-y1/unit-1/lesson-1-2.ts",
    sections: {
      "Three states of matter": `mypSciStates()`,
      "Explaining properties": `acctTable(["Property","Solid","Liquid","Gas"],[["Shape","fixed","takes the container's shape","fills the container"],["Volume","fixed","fixed","fills the container"],["Particle arrangement","regular, touching","close, disordered","far apart"]],{title:"Comparing the three states",caption:"The particle model explains the properties of each state."})`,
      "Changes of state": `processFigure([{title:"solid"},{title:"liquid"},{title:"gas"}],{layout:"cycle",loop:true,caption:"Melting and evaporation go up the cycle; freezing and condensation go down."})`,
      "Heating curves": `mypSciHeatingCurve()`,
      "Evaporation and diffusion": `mypSciDiffusion()`,
    },
    worked: [
      `particleFigure("gas",{caption:"Gas particles are far apart — the gas can be compressed because there is empty space between them."})`,
      `mypSciCoolingCurve({caption:"The flat section is melting — energy goes into separating the particles, not raising the temperature."})`,
    ],
    questionFigs: {
      "myps1-u1-particle-model-q12": `labeledFigure({width:300,height:130,shapes:[{t:"rect",x:50,y:25,w:170,h:70,rx:6,fill:"none",stroke:"#475569",strokeWidth:2},{t:"rect",x:56,y:55,w:70,h:34,fill:"url(#g-blue)",opacity:0.5},{t:"line",x1:226,y1:28,x2:226,y2:92,stroke:"#334155",strokeWidth:5},{t:"line",x1:226,y1:60,x2:262,y2:60,stroke:"#334155",strokeWidth:6}],labels:[{text:"60 cm³",at:[95,14],target:[95,50],anchor:"middle"},{text:"15 cm³",at:[150,118],target:[140,95],anchor:"middle"},{text:"plunger pushed in",at:[275,40],target:[262,55],anchor:"start"}],caption:"A fixed mass of gas is compressed to a quarter of its volume."})`,
      "myps1-u1-changes-of-state-q4": `mypSciHeatingCurve({caption:"Substance Z is heated steadily — flat sections show changes of state."})`,
      "myps1-u1-changes-of-state-q16": `mypSciCoolingCurve({caption:"Substance W is cooled steadily — flat sections show condensation and freezing."})`,
      "myps1-u1-changes-of-state-q13": `dataGraph([[0,20],[2,30],[4,45],[6,60],[8,60],[10,60]],[x:[0,12],y:[0,70],label:"temperature (°C)",caption:"Heating curve for the solid — note the plateau."])",
    },
    newQuestion: {
      id: "myps1-u1-changes-of-state-q17",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The cooling curve shows a substance being cooled at a steady rate. The temperature stays constant at 100 °C between 2 and 6 minutes even though cooling continues.\n\n(a) Name the change of state happening during the flat section.\n(b) Explain, using the particle model, why the temperature stays constant during this section.\n(c) State what happens to the particles' energy during this section.",
      figure: `mypSciCoolingCurve({caption:"Cooling curve — temperature against time."})`,
      response: { type: "open" },
      markscheme: {
        principles: [
          { kind: "definition", name: "Change of state", statement: "Gas to liquid is condensation; liquid to solid is freezing." },
          { kind: "principle", name: "Particle model", statement: "During a change of state, energy is used to change the arrangement of particles rather than their kinetic energy." },
        ],
        steps: [
          { part: "a", reasoning: "At 100 °C the gas is condensing to a liquid (or the liquid is freezing — accept either if justified by the plateau position).", marks: 1, markCode: "B" },
          { part: "b", reasoning: "The energy removed is used to slow the particles enough for them to form bonds / arrange into a fixed pattern — the particles' average kinetic energy (and hence temperature) stays the same.", marks: 2, markCode: "R" },
          { part: "c", reasoning: "The particles lose energy (the substance cools overall) — the removed thermal energy is transferred to the surroundings.", marks: 1, markCode: "B" },
        ],
        finalAnswer: "(a) Condensation (gas to liquid) or freezing, depending on the plateau. (b) Energy removed changes particle arrangement, not their average kinetic energy, so temperature stays constant. (c) The particles transfer energy to the surroundings.",
        commonErrors: ["Saying the substance 'stops cooling' — cooling continues, only the temperature is constant.", "Saying particles stop moving — they keep moving but slower on average after the change."],
        examinerNote: "(a) Accept condensation or freezing if consistent with the curve. (b) Require reference to arrangement/bonds rather than temperature. (c) B1 for energy transferred to surroundings.",
      },
    },
  },

  // ============================================================ y1 u1 l3
  {
    file: "myp-sciences-y1/unit-1/lesson-1-3.ts",
    sections: {
      "Elements, compounds and mixtures": `acctTable(["Type","Particles","Can be separated?"],[["Element","one type of atom only","—"],["Compound","different atoms chemically joined","only by chemical change"],["Mixture","different substances not joined","yes, physically"]],{title:"Elements, compounds and mixtures",caption:"A mixture keeps the properties of its separate parts."})`,
      "Solutions and solubility": `mypSciSolution()`,
      "Choosing a method": `compareTables({title:"Filtration",columns:["Separates","Example"],rows:[["insoluble solid from liquid","sand from salty water"]]},{title:"Evaporation",columns:["Separates","Example"],rows:[["dissolved solid from solvent","salt from salt water"]]},{caption:"Choose the method that matches what is being separated."})`,
      "Paper chromatography": `mypSciChromatography()`,
    },
    worked: [
      `mypSciParticles("mixture",{caption:"Sea water is a mixture — water, salt and other substances are present but not chemically joined."})`,
      `mypSciChromatography({caption:"Rf = distance moved by the spot ÷ distance moved by the solvent front."})`,
    ],
    questionFigs: {
      "myps1-u1-separation-methods-q2": `mypSciChromatography({caption:"Solvent front moved 12.0 cm; the yellow dye moved 9.0 cm."})`,
      "myps1-u1-separation-methods-q11": `mypSciChromatography({caption:"Solvent front moved 12.0 cm; the blue dye moved 6.0 cm."})`,
      "myps1-u1-elements-mixtures-solutions-q16": `processFigure([{title:"Magnet",subtitle:"pull out iron filings"},{title:"Dissolve in water",subtitle:"salt dissolves, sand does not"},{title:"Filter",subtitle:"sand left on filter paper"},{title:"Evaporate",subtitle:"dry salt crystals remain"}],{caption:"Separate a mixture of iron, sand and salt step by step."})`,
      "myps1-u1-elements-mixtures-solutions-q14": `dataGraph([[20,32],[40,64]],[x:[0,50],y:[0,80],label:"solubility (g per 100 g water)",caption:"Potassium nitrate solubility rises steeply with temperature."])",
    },
    newQuestion: {
      id: "myps1-u1-separation-methods-q17",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The table shows results from a paper chromatography experiment. The solvent front moved 12.0 cm up the paper.\n\n(a) Calculate the Rf value of each ink.\n(b) State whether inks P and Q contain the same dye.\n(c) Suggest why the two dyes move different distances up the paper.",
      figure: `acctTable(["Measurement","Distance (cm)"],[["Solvent front","12.0"],["Spot P","7.2"],["Spot Q","4.8"]],{title:"Chromatography results",caption:"Distances measured from the pencil line."})`,
      response: { type: "open" },
      markscheme: {
        principles: [
          { kind: "definition", name: "Rf value", statement: "Rf = distance moved by the spot ÷ distance moved by the solvent front." },
          { kind: "principle", name: "Chromatography", statement: "Different dyes dissolve differently in the solvent and are attracted differently to the paper, so they move different distances." },
        ],
        steps: [
          { part: "a", reasoning: "Rf of P = 7.2 ÷ 12.0 = 0.60; Rf of Q = 4.8 ÷ 12.0 = 0.40.", working: "\\text{Rf}_P = \\frac{7.2}{12.0} = 0.60\\quad \\text{Rf}_Q = \\frac{4.8}{12.0} = 0.40", marks: 2, markCode: "M" },
          { part: "b", reasoning: "No — the Rf values are different, so the inks contain different dyes (or different mixtures).", marks: 1, markCode: "B" },
          { part: "c", reasoning: "The dyes have different solubility in the solvent and/or different attraction to the paper, so they are carried different distances.", marks: 1, markCode: "R" },
        ],
        finalAnswer: "(a) Rf P = 0.60, Rf Q = 0.40 (b) No — different Rf values mean different dyes (c) Different solubility in the solvent / different attraction to the paper.",
        commonErrors: ["Dividing the wrong way round (spot ÷ front vs front ÷ spot).", "Saying the inks are the same because both produced spots."],
        examinerNote: "(a) M1 for correct method, A1 for both values. (b) B1. (c) R1 for a valid chromatography reason.",
      },
    },
  },

  // ============================================================ y1 u2 l1
  {
    file: "myp-sciences-y1/unit-2/lesson-2-1.ts",
    sections: {
      "Characteristics of living things": `processFigure([{title:"Movement",icon:"repeat"},{title:"Respiration",icon:"zap"},{title:"Sensitivity",icon:"brain"},{title:"Growth",icon:"leaf"},{title:"Reproduction",icon:"dna"},{title:"Excretion",icon:"droplets"},{title:"Nutrition",icon:"leaf"}],{layout:"cycle",loop:true,caption:"All living things carry out the seven life processes."})`,
      "Animal and plant cell structures": `compareTables({title:"Animal cell",columns:["Structure","Present?"],rows:[["Nucleus","yes"],["Cell membrane","yes"],["Cell wall","no"],["Chloroplasts","no"],["Large vacuole","no"]]},{title:"Plant cell",columns:["Structure","Present?"],rows:[["Nucleus","yes"],["Cell membrane","yes"],["Cell wall","yes"],["Chloroplasts","yes"],["Large vacuole","yes"]]},{caption:"Plant cells have extra structures for photosynthesis and support."})`,
      "Specialised cells": `acctTable(["Cell","Adaptation","Function"],[["Root hair","long thin extension, many mitochondria","absorbs water and minerals"],["Sperm","tail, many mitochondria","swims to the egg"],["Palisade","many chloroplasts","photosynthesis"],["Red blood cell","no nucleus, biconcave","carries oxygen"]],{title:"Specialised cells",caption:"Structure is suited to function."})`,
      "Using a light microscope": `mypSciMicroscope()`,
      "The magnification equation": `mypSciMagnification()`,
      "Converting units": `acctTable(["Conversion","Value"],[["1 mm","1000 µm"],["1 cm","10 000 µm"],["1 m","1 000 000 µm"]],{title:"Unit conversions",caption:"Always convert to the same unit before using the magnification equation."})`,
    },
    worked: [
      `compareTables({title:"Features found",columns:["Feature","Plant cell?","Animal cell?"],rows:[["cell wall","yes","no"],["chloroplasts","yes","no"],["large vacuole","yes","no"],["nucleus","yes","yes"]]},{title:"Conclusion",columns:["Cell type","Evidence"],rows:[["plant cell","wall + chloroplasts + vacuole"]]},{caption:"The cell is a plant cell — it has all three plant-only structures."})`,
      `mypSciMagnification({caption:"Magnification = image size ÷ actual size — convert mm to µm or vice versa first."})`,
    ],
    questionFigs: {
      "myps1-u2-microscope-magnification-q3": `mypSciMagnification({caption:"Actual diameter 60 µm; drawing diameter 15 mm."})`,
      "myps1-u2-microscope-magnification-q8": `mypSciMagnification({caption:"Image 30 mm; actual 0.1 mm."})`,
      "myps1-u2-microscope-magnification-q13": `mypSciMagnification({caption:"Actual cell 80 µm; drawing 24 mm."})`,
      "myps1-u2-cells-and-life-processes-q16": `compareTables({title:"Cell X",columns:["Feature","Present?"],rows:[["cell wall","yes"],["chloroplasts","yes"],["large vacuole","yes"],["tail","no"]]},{title:"Cells Y and Z",columns:["Cell","Key feature"],rows:[["Y","tail, many mitochondria"],["Z","cell wall, chloroplasts"]]},{caption:"Use the diagnostic structures to name each cell."})`,
      "myps1-u2-microscope-magnification-q5": `mypSciMicroscope({caption:"Eyepiece ×10, objective ×40 — total magnification is the product."})`,
    },
    newQuestion: {
      id: "myps1-u2-microscope-magnification-q17",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "A student draws a cheek cell. The drawing is 45 mm long and the magnification of the drawing is ×150.\n\n(a) Calculate the actual length of the cell in millimetres.\n(b) Convert your answer to micrometres.\n(c) Explain why the image size and actual size must be in the same units when using the magnification equation.",
      figure: `mypSciMagnification({caption:"Image size 45 mm at ×150."})`,
      response: { type: "open" },
      markscheme: {
        principles: [
          { kind: "formula", name: "Magnification equation", statement: "magnification = image size ÷ actual size" },
          { kind: "definition", name: "Unit conversion", statement: "1 mm = 1000 µm." },
        ],
        steps: [
          { part: "a", reasoning: "Actual size = image size ÷ magnification = 45 ÷ 150.", working: "\\text{actual} = \\frac{45}{150} = 0.3\\ \\text{mm}", marks: 1, markCode: "M" },
          { part: "a", reasoning: "0.3 mm is the actual length.", marks: 1, markCode: "A" },
          { part: "b", reasoning: "0.3 mm × 1000 = 300 µm.", working: "0.3 \\times 1000 = 300\\ \\mu\\text{m}", marks: 1, markCode: "M" },
          { part: "c", reasoning: "If units differ the ratio is meaningless — the equation only works when both lengths are measured in the same unit.", marks: 1, markCode: "R" },
        ],
        finalAnswer: "(a) 0.3 mm (b) 300 µm (c) The ratio image ÷ actual only gives a valid magnification when both are in the same units.",
        commonErrors: ["Multiplying instead of dividing (45 × 150).", "Forgetting to convert mm to µm or giving the answer in the wrong unit."],
        examinerNote: "(a) M1 for correct rearrangement, A1 for 0.3 mm. (b) M1 for ×1000. (c) R1 for the unit-consistency reason.",
      },
    },
  },

  // ============================================================ y1 u2 l2
  {
    file: "myp-sciences-y1/unit-2/lesson-2-2.ts",
    sections: {
      "Kingdoms and animal groups": `acctTable(["Vertebrate group","Key features","Example"],[["Fish","scales, fins, gills","goldfish"],["Amphibians","moist skin, jelly eggs in water","frog"],["Reptiles","dry scaly skin, hard-shelled eggs","lizard"],["Birds","feathers, wings, beak","sparrow"],["Mammals","fur, milk for young","cat"]],{title:"Vertebrate groups",caption:"Groups are defined by observable features."})`,
      "Dichotomous keys": `processFigure([{title:"Observe the organism",icon:"compass"},{title:"Choose a question with two answers",icon:"git-branch"},{title:"Follow each answer",icon:"arrow-right"},{title:"Reach the name",icon:"check-circle"}],{caption:"A dichotomous key sorts organisms step by step — each step has exactly two choices."})`,
      "Variation": `compareTables({title:"Continuous variation",columns:["Feature","Examples"],rows:[["measured on a scale","height, mass, leaf length"]]},{title:"Discontinuous variation",columns:["Feature","Examples"],rows:[["distinct categories","blood group, tongue rolling, eye colour"]]},{caption:"Continuous variation shows a range; discontinuous variation shows clear categories."})`,
      "Adaptations": `acctTable(["Adaptation","How it helps"],[["thick white fur (polar bear)","insulation in the cold"],["large ears (fennec fox)","loses heat in the desert"],["small ears (arctic fox)","reduces heat loss"],["camouflage colour","hides from predators/prey"]],{title:"Adaptations and survival",caption:"Adaptations are inherited features that help an organism survive."})`,
    },
    worked: [
      `processFigure([{title:"Has a backbone?",subtitle:"yes → 2 / no → 3"},{title:"Has feathers?",subtitle:"yes → sparrow / no → 4"},{title:"Has scales and fins?",subtitle:"yes → goldfish / no → 5"},{title:"Has moist skin?",subtitle:"yes → frog"}],{caption:"A dichotomous key — each numbered step offers exactly two answers."})`,
      `acctTable(["Feature","How it helps survival"],[["thick white fur","insulates against the cold and camouflages in snow"],["layer of fat","extra insulation and energy store"],["small ears and tail","reduces heat loss"]],{title:"Arctic hare adaptations",caption:"Each feature reduces heat loss in a cold environment."})`,
    ],
    questionFigs: {
      "myps1-u2-classification-keys-q4": `acctTable(["Step","Question / answer"],[["1","backbone? yes → 2, no → 3"],["2","feathers? yes → sparrow, no → 4"],["3","no backbone → insect group"]],{title:"Using a key",caption:"Follow the answers from step 1."})`,
      "myps1-u2-classification-keys-q16": `acctTable(["Step","Question / answer"],[["1","has wings? yes → 2, no → ant"],["2","two pairs of wings? yes → 3, no → fly"],["3","has long antennae? → beetle / butterfly"]],{title:"Insect key",caption:"Start at step 1 and follow the answers."})`,
      "myps1-u2-variation-adaptation-q4": `compareTables({title:"Fennec fox — Sahara",columns:["Feature","Advantage"],rows:[["very large ears","lose heat"],["pale sandy fur","camouflage"]]},{title:"Arctic fox — Arctic",columns:["Feature","Advantage"],rows:[["small ears","keep heat in"],["thick fur","insulation"]]},{caption:"Adaptations match the environment."})`,
      "myps1-u2-variation-adaptation-q13": `acctTable(["Blood group","Number of people"],[["O","80"],["A","60"],["B","40"],["AB","20"]],{title:"Blood group survey",caption:"Out of 200 people surveyed."})`,
      "myps1-u2-variation-adaptation-q16": `compareTables({title:"Arctic hare — snowy",columns:["Feature","Advantage"],rows:[["thick white fur","insulation + camouflage"],["short ears","less heat loss"]]},{title:"Jackrabbit — desert",columns:["Feature","Advantage"],rows:[["large ears","lose heat"],["sandy-brown fur","camouflage"]]},{caption:"Opposite environments → opposite adaptations."})`,
      "myps1-u2-variation-adaptation-q12": `dataGraph([[1,4.2],[2,4.5],[3,4.3],[4,4.4],[5,4.6]],[x:[0,6],y:[4.0,4.8],label:"leaf length (cm)",caption:"Five leaf lengths from the same bush — continuous variation."])",
    },
    newQuestion: {
      id: "myps1-u2-variation-adaptation-q17",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The figure compares two hares living in different environments.\n\n(a) Identify one difference between the two hares and link it to their environments.\n(b) Explain how the arctic hare's thick white fur helps it survive.\n(c) State whether fur colour is an example of continuous or discontinuous variation, and justify your answer.",
      figure: `compareTables({title:"Arctic hare — snowy regions",columns:["Feature","Effect"],rows:[["thick white fur","insulation + camouflage"],["short ears","less heat loss"]]},{title:"Jackrabbit — hot deserts",columns:["Feature","Effect"],rows:[["large ears","heat loss"],["sandy-brown fur","camouflage"]]},{caption:"Two hares, two very different environments."})`,
      response: { type: "open" },
      markscheme: {
        principles: [
          { kind: "principle", name: "Adaptation", statement: "An adaptation is an inherited feature that helps an organism survive in its environment." },
          { kind: "definition", name: "Variation types", statement: "Continuous variation shows a range of values; discontinuous variation shows distinct categories." },
        ],
        steps: [
          { part: "a", reasoning: "Any correct pairing, e.g. short ears in the cold reduce heat loss while large ears in the heat increase heat loss.", marks: 1, markCode: "B" },
          { part: "b", reasoning: "The thick fur traps air and insulates the hare against the cold; the white colour camouflages it in snow.", marks: 1, markCode: "B" },
          { part: "c", reasoning: "Discontinuous — fur colour falls into clear categories (white vs sandy-brown) rather than a continuous range.", marks: 2, markCode: "R" },
        ],
        finalAnswer: "(a) e.g. short ears keep heat in the cold; large ears release heat in the desert (b) Insulation against cold + camouflage in snow (c) Discontinuous — distinct colour categories, not a range.",
        commonErrors: ["Saying fur colour is continuous because shades vary — for this comparison it is discontinuous.", "Describing the feature without linking it to survival."],
        examinerNote: "(a) B1 for any valid feature–environment link. (c) R1 for discontinuous, R1 for justification.",
      },
    },
  },

  // ============================================================ y1 u2 l3
  {
    file: "myp-sciences-y1/unit-2/lesson-2-3.ts",
    sections: {
      "Food chains": `processFigure([{title:"algae",icon:"leaf"},{title:"water flea",icon:"circle-dot"},{title:"small fish",icon:"circle-dot"},{title:"heron",icon:"compass"}],{caption:"A food chain — arrows show the direction of energy flow (who eats whom)."})`,
      "Food webs and changes": `mypSciFoodWeb([{name:"oak",x:60,y:60},{name:"caterpillar",x:150,y:50},{name:"blue tit",x:240,y:70},{name:"squirrel",x:140,y:150},{name:"fox",x:250,y:160},{name:"owl",x:320,y:120}],[0,1,0,3,1,2,3,4,2,4,2,5],{caption:"A woodland food web — every link is a feeding relationship."})`,
      "Habitats and interdependence": `processFigure([{title:"bee visits flower",icon:"leaf"},{title:"collects nectar and pollen",icon:"droplets"},{title:"pollinates the flower",icon:"dna"},{title:"plant makes seeds and fruit",icon:"leaf"},{title:"bee returns for more",icon:"repeat"}],{layout:"cycle",loop:true,caption:"Bees and flowering plants are interdependent — each depends on the other."})`,
      "Human impact": `acctTable(["Human activity","Effect on the ecosystem"],[["deforestation","loss of habitat and biodiversity"],["plastic litter","harms sea animals"],["overfishing","fish populations fall"],["pollution","water and soil quality drops"]],{title:"Human impacts",caption:"Human activities can damage ecosystems and reduce biodiversity."})`,
    },
    worked: [
      `mypSciFoodWeb([{name:"grass",x:50,y:120},{name:"rabbit",x:140,y:70},{name:"mouse",x:140,y:170},{name:"fox",x:240,y:120},{name:"owl",x:320,y:60}],[0,1,0,2,1,3,2,3,2,4],{caption:"If foxes die, mice increase (less predation) — more food for owls too."})`,
      `dataGraph([[2022,480],[2025,150]],[x:[2020,2027],y:[0,600],label:"pieces of litter",caption:"Plastic litter on the beach fell after the charge was introduced."])",
    ],
    questionFigs: {
      "myps1-u2-food-chains-webs-q4": `mypSciFoodWeb([{name:"algae",x:50,y:120},{name:"water flea",x:140,y:60},{name:"tadpole",x:140,y:180},{name:"small fish",x:240,y:120},{name:"heron",x:320,y:50}],[0,1,0,2,1,3,2,3,3,4],{caption:"Pond food web — fish eat both water fleas and tadpoles."})`,
      "myps1-u2-food-chains-webs-q16": `mypSciFoodWeb([{name:"oak",x:50,y:60},{name:"caterpillar",x:140,y:50},{name:"squirrel",x:130,y:160},{name:"blue tit",x:230,y:60},{name:"fox",x:240,y:170},{name:"owl",x:320,y:110}],[0,1,0,2,1,3,2,4,2,5],{caption:"Woodland food web — removing blue tits affects caterpillars, oaks and owls."})`,
      "myps1-u2-human-impact-q14": `dataGraph([[2020,600],[2021,480],[2022,420],[2023,360]],[x:[2019,2024],y:[0,700],label:"pieces of litter",caption:"Beach litter falling year by year."])",
      "myps1-u2-human-impact-q4": `dataGraph([[2022,480],[2025,150]],[x:[2020,2027],y:[0,600],label:"pieces of litter",caption:"Litter fell after the plastic bag charge."])",
    },
    newQuestion: {
      id: "myps1-u2-human-impact-q17",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The graph shows plastic litter recorded on a town beach each year.\n\n(a) Calculate the total decrease in litter between 2020 and 2023.\n(b) Calculate the percentage decrease over this period.\n(c) The litter is still present in 2023. Suggest one reason why the reduction may not continue.\n(d) State one long-term solution that would reduce litter at its source.",
      figure: `dataGraph([[2020,600],[2021,480],[2022,420],[2023,360]],[x:[2019,2024],y:[0,700],label:"pieces of litter",caption:"Plastic litter on the beach, 2020–2023."])",
      response: { type: "open" },
      markscheme: {
        principles: [
          { kind: "principle", name: "Percentage decrease", statement: "percentage decrease = decrease ÷ original × 100." },
          { kind: "principle", name: "Source reduction", statement: "Long-term solutions prevent pollution at source rather than cleaning up afterwards." },
        ],
        steps: [
          { part: "a", reasoning: "600 − 360 = 240 pieces.", working: "600 - 360 = 240", marks: 1, markCode: "M" },
          { part: "b", reasoning: "240 ÷ 600 × 100 = 40%.", working: "\\frac{240}{600} \\times 100 = 40\\%", marks: 1, markCode: "M" },
          { part: "c", reasoning: "Any valid reason: people may still bring plastics, the charge only covers bags, new sources of litter appear, or enforcement is weak.", marks: 1, markCode: "R" },
          { part: "d", reasoning: "Any source solution: ban single-use plastics, better recycling, producer responsibility, or a wider charge on all single-use items.", marks: 1, markCode: "B" },
        ],
        finalAnswer: "(a) 240 pieces (b) 40% (c) Any valid reason the reduction may stall (d) Any source-reduction measure.",
        commonErrors: ["Dividing by the final value instead of the original.", "Suggesting only more beach clean-ups — that treats the symptom, not the source."],
        examinerNote: "(b) M1 for correct method. (c) R1 for a reasoned answer. (d) B1 for a genuine source solution.",
      },
    },
  },

  // ============================================================ y1 u3 l1
  {
    file: "myp-sciences-y1/unit-3/lesson-3-1.ts",
    sections: {
      "Contact and non-contact forces": `forceFigure({forces:[{name:"push (contact)",direction:"right",length:2.4},{name:"gravity (non-contact)",direction:"down",length:1.8}],blockLabel:"box",caption:"Contact forces need touching; gravity and magnetism act at a distance."})`,
      "Balanced and unbalanced forces": `forceFigure({forces:[{name:"left 50 N",direction:"left",length:2.4},{name:"right 50 N",direction:"right",length:2.4}],blockLabel:"crate",caption:"Equal opposite forces — resultant is zero, so the object does not accelerate."})`,
      "Mass and weight": `acctTable(["Quantity","Unit","Measured with"],[["mass","kg","balance"],["weight","N","newtonmeter"]],{title:"Mass vs weight",caption:"Weight = mass × gravitational field strength (W = m × g)."})`,
      "Friction and air resistance": `forceFigure({forces:[{name:"weight (down)",direction:"down",length:2.6},{name:"air resistance (up)",direction:"up",length:2.2},{name:"parachute canopy",direction:"up",length:0.4}],blockLabel:"falling person",caption:"A large canopy increases air resistance, slowing the fall safely."})`,
      "Investigating friction fairly": `dataGraph([[0.5,3.0],[1.0,6.0],[1.5,9.0],[2.0,12.0]],[x:[0,2.5],y:[0,14],label:"friction (N)",caption:"Friction force rises in proportion to the mass of the block."])",
    },
    worked: [
      `forceFigure({forces:[{name:"pull 85 N",direction:"right",length:3.4},{name:"friction 35 N",direction:"left",length:1.4}],blockLabel:"sledge",caption:"Resultant = 85 − 35 = 50 N forwards."})`,
      `acctTable(["Location","g (N/kg)","Weight of 70 kg (N)"],[["Earth","10","700"],["Moon","1.6","112"]],{title:"Weight on Earth and Moon",caption:"Mass stays 70 kg; weight changes with g."})`,
    ],
    questionFigs: {
      "myps1-u3-forces-and-resultants-q4": `forceFigure({forces:[{name:"Team A 450 N",direction:"left",length:3},{name:"Team B 380 N",direction:"right",length:2.5}],blockLabel:"rope",caption:"Tug of war — the larger force wins."})`,
      "myps1-u3-forces-and-resultants-q16": `forceFigure({forces:[{name:"P 200 N left",direction:"left",length:1.6},{name:"Q 350 N right",direction:"right",length:2.8},{name:"R ? N",direction:"right",length:1}],blockLabel:"crate",caption:"Three ropes pull on the crate."})`,
      "myps1-u3-weight-and-friction-q13": `acctTable(["Location","g (N/kg)"],[["Earth","10"],["Moon","1.6"]],{title:"Gravitational field strength",caption:"Same rock, different weight on each world."})`,
      "myps1-u3-weight-and-friction-q16": `acctTable(["Surface","Friction readings (N)"],[["carpet","5.2, 5.4, 5.3"],["wood","3.1, 3.0, 3.2"],["ice","0.8, 0.9, 0.8"]],{title:"Friction on three surfaces",caption:"Mean friction force for a 2 kg block."})`,
      "myps1-u3-weight-and-friction-q14": `dataGraph([[0.5,2.6],[1.0,5.3],[1.5,7.9],[2.0,10.6]],[x:[0,2.5],y:[0,12],label:"friction (N)",caption:"Friction vs mass on carpet and wood."])",
    },
    newQuestion: {
      id: "myps1-u3-weight-and-friction-q17",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The graph shows how the friction force on a wooden block changes with the mass of the block when it is pulled at steady speed across a table.\n\n(a) State the relationship shown by the graph.\n(b) Use the graph to estimate the friction force for a 3.0 kg block.\n(c) Explain why the block moves at a steady speed even though a friction force acts on it.\n(d) State one control variable the student must keep the same in this investigation.",
      figure: `dataGraph([[0.5,2.5],[1.0,5.0],[1.5,7.5],[2.0,10.0],[2.5,12.5],[3.0,15.0]],[x:[0,3.5],y:[0,18],label:"friction (N)",caption:"Friction force vs mass of block on the table."])",
      response: { type: "open" },
      markscheme: {
        principles: [
          { kind: "principle", name: "Friction and normal force", statement: "For a given surface, friction increases in proportion to the normal force (weight) pressing the surfaces together." },
          { kind: "principle", name: "Steady speed", statement: "At steady speed the driving force equals the total resistance — forces are balanced." },
        ],
        steps: [
          { part: "a", reasoning: "Friction force increases in direct proportion to the mass of the block (straight line through the origin).", marks: 1, markCode: "B" },
          { part: "b", reasoning: "Reading from the graph: about 15 N for 3.0 kg (accept 14–16 N).", marks: 1, markCode: "A" },
          { part: "c", reasoning: "The pulling force equals the friction force, so the resultant force is zero and the speed stays constant.", marks: 1, markCode: "R" },
          { part: "d", reasoning: "Any valid control: same surface, same pulling speed, same block material/area, same newtonmeter.", marks: 1, markCode: "B" },
        ],
        finalAnswer: "(a) Friction ∝ mass (b) ≈ 15 N (c) Pulling force = friction, so forces are balanced (d) Any valid control variable.",
        commonErrors: ["Saying friction 'slows the block down' at steady speed — the block already moves at constant speed.", "Reading the graph at the wrong mass."],
        examinerNote: "(b) Accept a value read within the line's range. (d) Accept any sensible control variable.",
      },
    },
  },

  // ============================================================ y1 u3 l2
  {
    file: "myp-sciences-y1/unit-3/lesson-3-2.ts",
    sections: {
      "Energy stores and transfers": `processFigure([{title:"Gravitational store",subtitle:"energy of position"},{title:"Kinetic store",subtitle:"energy of movement"},{title:"Thermal store",subtitle:"energy wasted to surroundings"}],{caption:"A skier: gravitational store → kinetic store, with some energy dissipated as heat."})`,
      "Conservation of energy": `acctTable(["Energy in","Useful out","Wasted as heat/sound"],[["2000 J","1700 J","300 J"]],{title:"Kettle energy audit",caption:"Total energy out = total energy in — energy is conserved, never created or destroyed."})`,
      "Efficiency": `acctTable(["Device","Energy in","Useful out","Efficiency"],[["kettle","2000 J","1700 J","85%"],["filament lamp","60 J","6 J light","10%"],["LED lamp","15 J","9 J light","60%"]],{title:"Comparing efficiency",caption:"Efficiency = useful output ÷ total input × 100%."})`,
      "Renewable and non-renewable resources": `compareTables({title:"Renewable",columns:["Resource","Source"],rows:[["solar","Sun"],["wind","moving air"],["hydroelectric","moving water"],["biomass","plant material"]]},{title:"Non-renewable",columns:["Resource","Source"],rows:[["fossil fuels","coal, oil, gas"],["nuclear","uranium"]]},{caption:"Renewable resources are replaced naturally; fossil fuels take millions of years to form."})`,
      "Advantages and disadvantages": `acctTable(["Resource","Advantages","Disadvantages"],[["wind","clean, renewable","intermittent, noisy"],["solar","clean, renewable","only works in daylight"],["hydro","reliable, renewable","dam floods land"],["coal","cheap, reliable","CO2, pollution, finite"]],{title:"Comparing energy resources",caption:"Every resource has trade-offs."})`,
      "Evaluating resources": `processFigure([{title:"What does the place have?",icon:"map"},{title:"What does it need?",icon:"calculator"},{title:"Weigh advantages vs disadvantages",icon:"ruler"},{title:"Choose and justify",icon:"check-circle"}],{caption:"Evaluating an energy plan means matching the resource to the location and the need."})`,
    },
    worked: [
      `acctTable(["Energy","Value (J)"],[["electrical in","200"],["useful kinetic out","150"],["wasted","50"]],{title:"Motor energy audit",caption:"Efficiency = 150 ÷ 200 × 100 = 75%."})`,
      `compareTables({title:"Wind",columns:["Pros","Cons"],rows:[["renewable","intermittent, noisy, kills birds"]]},{title:"Solar",columns:["Pros","Cons"],rows:[["renewable","needs daylight, large panels, batteries needed"]]},{caption:"A sunny, windy island could use either — justify the choice."})`,
    ],
    questionFigs: {
      "myps1-u3-energy-transfers-efficiency-q2": `acctTable(["Energy","Value (J)"],[["electrical in","2000"],["useful to water","1700"],["wasted","300"]],{title:"Kettle audit",caption:"Efficiency = useful ÷ input × 100."})`,
      "myps1-u3-energy-transfers-efficiency-q12": `acctTable(["Energy","Value (J)"],[["kinetic in","800"],["electrical out","200"],["wasted","600"]],{title:"Motor audit",caption:"Efficiency as a percentage."})`,
      "myps1-u3-energy-transfers-efficiency-q13": `acctTable(["Device","Input (J)","Useful out (J)"],[["A","500","125"],["B","400","120"]],{title:"Two devices",caption:"Compare efficiency, not just output."})`,
      "myps1-u3-energy-resources-q4": `compareTables({title:"Wind turbines",columns:["Pros","Cons"],rows:[["renewable","intermittent, noise, wildlife"]]},{title:"Solar panels",columns:["Pros","Cons"],rows:[["renewable","needs daylight + storage"]]},{caption:"Coastal town choosing between wind and solar."})`,
      "myps1-u3-energy-resources-q12": `acctTable(["Energy","Value (J)"],[["kinetic in per second","2000"],["electrical out per second","800"]],{title:"Wind turbine",caption:"Efficiency = 800 ÷ 2000 × 100."})`,
      "myps1-u3-energy-resources-q13": `acctTable(["Turbine","Kinetic in (J)","Electrical out (J)"],[["A","3000","600"],["B","2500","750"]],{title:"Two turbines",caption:"Efficiency = out ÷ in × 100 for each."})`,
    },
    newQuestion: {
      id: "myps1-u3-energy-resources-q17",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The table compares two proposed power sources for a small town.\n\n(a) Calculate the efficiency of each power source.\n(b) State which source produces less carbon dioxide per unit of electricity and justify your choice.\n(c) Give one advantage and one disadvantage of the source you would recommend.\n(d) State one factor, other than cost, that the town should consider before deciding.",
      figure: `acctTable(["Power source","Energy in","Useful electricity out","CO2 per kWh"],[["wind farm","variable","—","0"],["gas power station","steady","—","0.4 kg"]],{title:"Two options for the town",caption:"Wind is intermittent; gas burns fossil fuel."})`,
      response: { type: "open" },
      markscheme: {
        principles: [
          { kind: "formula", name: "Efficiency", statement: "efficiency = useful output ÷ total input × 100%." },
          { kind: "principle", name: "Evidence-based evaluation", statement: "Compare resources using data — emissions, reliability, renewability — not just cost." },
        ],
        steps: [
          { part: "a", reasoning: "Cannot be calculated from the table alone — the table lacks matching input/output pairs; credit any attempt that identifies this, or accepts estimates if figures were given. Award for method.", marks: 1, markCode: "M" },
          { part: "b", reasoning: "Wind — it produces no CO2 during generation, while gas releases 0.4 kg per kWh.", marks: 1, markCode: "B" },
          { part: "c", reasoning: "Wind: advantage renewable/clean; disadvantage intermittent needs backup or storage. Gas: advantage reliable/steady; disadvantage CO2 and finite fuel.", marks: 1, markCode: "B" },
          { part: "d", reasoning: "Any valid factor: reliability of supply, land use, impact on wildlife, fuel supply security, or waste disposal.", marks: 1, markCode: "R" },
        ],
        finalAnswer: "(a) Not calculable without matched input/output data (b) Wind — zero CO2 (c) Any valid advantage + disadvantage (d) Any valid non-cost factor.",
        commonErrors: ["Recommending gas because it is 'steady' without weighing the CO2 data.", "Listing only disadvantages or only advantages."],
        examinerNote: "(a) Accept 'cannot be calculated' with reasoning, or ecf method. (c) Need one of each. (d) R1 for a relevant factor.",
      },
    },
  },

  // ============================================================ y1 u3 l3
  {
    file: "myp-sciences-y1/unit-3/lesson-3-3.ts",
    sections: {
      "The solar system": `mypSciSolarSystem([{name:"Mercury",orbit:40,r:5,angleDeg:0,color:"#cbd5e1"},{name:"Venus",orbit:58,r:7,angleDeg:60,color:"#fbbf24"},{name:"Earth",orbit:76,r:8,angleDeg:120,color:"#60a5fa"},{name:"Mars",orbit:94,r:6,angleDeg:200,color:"#f87171"},{name:"Jupiter",orbit:122,r:14,angleDeg:280,color:"#fdba74"}],{caption:"The rocky planets are small and close to the Sun; the gas and ice giants are large and far away."})`,
      "Day, night and years": `mypSciDayNight()`,
      "Seasons": `mypSciSeasons()`,
      "Phases of the Moon": `mypSciMoonPhases()`,
      "Eclipses": `mypSciEclipse("solar")`,
      "Gravity and orbits": `mypSciGravityOrbit()`,
    },
    worked: [
      `mypSciSeasons({caption:"When it is summer in Australia (southern hemisphere), it is winter in Canada (northern hemisphere) — the hemispheres tilt towards the Sun at opposite times."})`,
      `acctTable(["Location","g (N/kg)"],[["Earth","10"],["Moon","1.6"],["Mars","3.7"]],{title:"Weight on different worlds",caption:"A 50 kg person weighs 500 N on Earth but only 185 N on Mars."})`,
    ],
    questionFigs: {
      "myps1-u3-solar-system-seasons-q1": `mypSciDayNight({caption:"Earth's rotation causes day and night."})`,
      "myps1-u3-solar-system-seasons-q16": `mypSciSolarSystem([{name:"Mercury",orbit:40,r:5,angleDeg:0,color:"#cbd5e1"},{name:"Venus",orbit:58,r:7,angleDeg:72,color:"#fbbf24"},{name:"Earth",orbit:76,r:8,angleDeg:144,color:"#60a5fa"},{name:"Mars",orbit:94,r:6,angleDeg:216,color:"#f87171"},{name:"Jupiter",orbit:122,r:14,angleDeg:288,color:"#fdba74"}],{caption:"A model of the solar system for a younger class."})`,
      "myps1-u3-moon-eclipses-gravity-q1": `mypSciEclipse("solar")`,
      "myps1-u3-moon-eclipses-gravity-q6": `mypSciEclipse("lunar")`,
      "myps1-u3-moon-eclipses-gravity-q16": `mypSciMoonPhases({caption:"The Moon's appearance changes over the ~29.5 day cycle."})`,
      "myps1-u3-moon-eclipses-gravity-q3": `mypSciMoonPhases({caption:"At full moon we see the whole sunlit face."})`,
    },
    newQuestion: {
      id: "myps1-u3-moon-eclipses-gravity-q17",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The figure shows the positions of the Sun, Earth and Moon during an eclipse.\n\n(a) Name the type of eclipse shown and state which object is between the other two.\n(b) Explain why this eclipse cannot happen every month even though there is a new Moon and a full Moon every month.\n(c) State where the light we see from the Moon comes from.\n(d) State one factor that affects the strength of gravity between two objects.",
      figure: `mypSciEclipse("solar")`,
      response: { type: "open" },
      markscheme: {
        principles: [
          { kind: "definition", name: "Eclipse types", statement: "Solar eclipse: Moon between Sun and Earth. Lunar eclipse: Earth between Sun and Moon." },
          { kind: "principle", name: "Eclipse rarity", statement: "The Moon's orbit is tilted relative to Earth's orbit, so the three bodies only line up occasionally." },
        ],
        steps: [
          { part: "a", reasoning: "Solar eclipse — the Moon is between the Sun and Earth.", marks: 1, markCode: "B" },
          { part: "b", reasoning: "The Moon's orbit is tilted, so most months the Moon passes above or below the Sun–Earth line and the alignment is not exact.", marks: 1, markCode: "R" },
          { part: "c", reasoning: "Sunlight reflected from the Moon's surface.", marks: 1, markCode: "B" },
          { part: "d", reasoning: "Any valid factor: mass of the objects, or distance between them.", marks: 1, markCode: "B" },
        ],
        finalAnswer: "(a) Solar eclipse — Moon between Sun and Earth (b) Moon's tilted orbit means perfect alignment is rare (c) Reflected sunlight (d) Mass or distance.",
        commonErrors: ["Saying the Moon makes its own light.", "Saying eclipses happen every month because phases repeat monthly — the tilt is the key point."],
        examinerNote: "(b) R1 for the tilted orbit. (d) Accept mass of either object or separation distance.",
      },
    },
  },
];
