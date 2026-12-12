import type { Difficulty, Question } from "../../../types.ts";
import { manualQ } from "./numlib2.ts";

type St={r:string;w?:string;c?:"M"|"A"|"B"|"R"};
const ev=(o:{id:string;difficulty:Difficulty;stem:string;steps:St[];finalAnswer:string;commonErrors?:string[]}):Question=>manualQ({id:o.id,difficulty:o.difficulty,stem:o.stem,steps:o.steps.map(s=>({reasoning:s.r,working:s.w,code:s.c??"M"})),finalAnswer:o.finalAnswer,commonErrors:o.commonErrors??[
  "Using surface area without the correct set of faces.",
  "Simplifying units incorrectly: surface-area-to-volume ratios are measured in $\\text{units}^{-1}$.",
  "For fixed volume, comparing radii or heights without enforcing the volume constraint.",
]});

export const lesson={id:"u8-surface-volume-ratio",unitId:"unit-8",title:"Surface-Area-to-Volume Ratio",
 description:"Compare and optimize surface-area-to-volume ratios for cubes, cuboids, cylinders and spheres, with application problems.",
 questions:[
  ev({id:"bank-u8-sv-ratio-q01",difficulty:"foundation",stem:"A cube has side $5\\text{ cm}$. Find its surface area, volume and surface-area-to-volume ratio.",steps:[
   {r:"Use $SA=6s^2$ and $V=s^3$.",w:"$SA=6\\times25=150\\text{ cm}^2$; $V=125\\text{ cm}^3$",c:"M"},
   {r:"Divide and simplify.",w:"$150/125=6/5\\text{ cm}^{-1}$",c:"A"}
  ],finalAnswer:"$\\frac65\\text{ cm}^{-1}=1.2\\text{ cm}^{-1}$"}),
  ev({id:"bank-u8-sv-ratio-q02",difficulty:"core",stem:"A cube has side $x$. Write its surface-area-to-volume ratio in terms of $x$.",steps:[
   {r:"Write the two formulas.",w:"$SA=6x^2$, $V=x^3$",c:"M"},
   {r:"Divide and cancel $x^2$.",w:"$\\frac{SA}{V}=\\frac{6x^2}{x^3}=\\frac6x\\text{ units}^{-1}$",c:"A"}
  ],finalAnswer:"$\\frac6x\\text{ units}^{-1}$"}),
  ev({id:"bank-u8-sv-ratio-q03",difficulty:"core",stem:"A cuboid is $8\\text{ cm}$ by $4\\text{ cm}$ by $2\\text{ cm}$. Calculate its surface-area-to-volume ratio.",steps:[
   {r:"Calculate the volume.",w:"$V=8\\times4\\times2=64\\text{ cm}^3$",c:"M"},
   {r:"Calculate total surface area.",w:"$SA=2(8\\times4+8\\times2+4\\times2)=112\\text{ cm}^2$",c:"M"},
   {r:"Divide and simplify.",w:"$112/64=7/4\\text{ cm}^{-1}$",c:"A"}
  ],finalAnswer:"$1.75\\text{ cm}^{-1}$"}),
  ev({id:"bank-u8-sv-ratio-q04",difficulty:"core",stem:"A cylinder has radius $3\\text{ cm}$ and height $10\\text{ cm}$. Find its total surface-area-to-volume ratio in terms of $\\pi$.",steps:[
   {r:"Use $SA=2\\pi r(r+h)$ and $V=\\pi r^2h$.",w:"$SA=78\\pi\\text{ cm}^2$, $V=90\\pi\\text{ cm}^3$",c:"M"},
   {r:"Divide and simplify.",w:"$\\frac{SA}{V}=\\frac{78\\pi}{90\\pi}=\\frac{13}{15}\\text{ cm}^{-1}$",c:"A"}
  ],finalAnswer:"$\\frac{13}{15}\\text{ cm}^{-1}$"}),
  ev({id:"bank-u8-sv-ratio-q05",difficulty:"core",stem:"A sphere has radius $6\\text{ cm}$. Calculate its surface-area-to-volume ratio.",steps:[
   {r:"Use $SA=4\\pi r^2$ and $V=\\frac43\\pi r^3$.",w:"$SA=144\\pi\\text{ cm}^2$, $V=288\\pi\\text{ cm}^3$",c:"M"},
   {r:"Divide; cancel $\\pi r^2$ first.",w:"$\\frac{4\\pi r^2}{\\frac43\\pi r^3}=\\frac3r=\\frac36=\\frac12\\text{ cm}^{-1}$",c:"A"}
  ],finalAnswer:"$\\frac12\\text{ cm}^{-1}$"}),
  ev({id:"bank-u8-sv-ratio-q06",difficulty:"challenge",stem:"Compare $1\\text{ cm}$ cubes with one $2\\text{ cm}$ cube. The total volume is the same. Compare total surface areas.",steps:[
   {r:"Eight unit cubes have volume $8\\text{ cm}^3$ and total surface area $8\\times6=48\\text{ cm}^2$.",w:"Small-cube total $SA=48\\text{ cm}^2$",c:"M"},
   {r:"The $2\\text{ cm}$ cube has the same volume $8\\text{ cm}^3$ and surface area $6\\times4=24\\text{ cm}^2$.",w:"Ratio of small-cube total area to large cube area $=48:24=2:1$",c:"A"}
  ],finalAnswer:"The eight small cubes have twice the total surface area"}),
  ev({id:"bank-u8-sv-ratio-q07",difficulty:"challenge",stem:"A solid sphere and a cube have equal volume $V$. Find the ratio of their surface areas in terms of $\\pi$.",steps:[
   {r:"Let cube side $a$ and sphere radius $r$.",w:"$a^3=V$, $\\frac43\\pi r^3=V$",c:"M"},
   {r:"Express surface areas in terms of $V$.",w:"$SA_{\\text{cube}}=6V^{2/3}$; $SA_{\\text{sphere}}=(36\\pi V^2)^{1/3}=4\\pi r^2$",c:"M"},
   {r:"Divide.",w:"$\\frac{SA_{\\text{cube}}}{SA_{\\text{sphere}}}=\\left(\\frac{6^3}{36\\pi}\right)^{1/3}=\\left(\\frac6\\pi\\right)^{1/3}$",c:"A"}
  ],finalAnswer:"$SA_{\\text{cube}}:SA_{\\text{sphere}}=\\left(\\frac6\\pi\\right)^{1/3}:1$ (approximately $1.241:1$)"}),
  ev({id:"bank-u8-sv-ratio-q08",difficulty:"challenge",stem:"A closed cylinder has fixed volume $V=100\\pi\\text{ cm}^3$. Express its surface area in terms of $r$, and state the dimensions that minimize it.",steps:[
   {r:"From $\\pi r^2h=100\\pi$, $h=100/r^2$.",w:"$SA=2\\pi r^2+2\\pi rh=2\\pi r^2+200\\pi/r$",c:"M"},
   {r:"Differentiation gives $\\frac{dSA}{dr}=4\\pi r-200\\pi/r^2=0$.",w:"$4r^3=200\\Rightarrow r^3=50$",c:"M"},
   {r:"At the minimum, $h=100/r^2=2r$, since $r^3=50$.",w:"$r=\\sqrt[3]{50}\\text{ cm}$, $h=2\\sqrt[3]{50}\\text{ cm}$",c:"A"}
  ],finalAnswer:"Minimum when $h=2r$, with $r=\\sqrt[3]{50}\\text{ cm}$ and $h=2\\sqrt[3]{50}\\text{ cm}$"}),
  ev({id:"bank-u8-sv-ratio-q09",difficulty:"challenge",stem:"A cell is modelled as a sphere of radius $r$. Explain how changing $r$ affects its surface-area-to-volume ratio and why this limits cell growth.",steps:[
   {r:"Write the ratio from sphere formulas.",w:"$SA/V=(4\\pi r^2)/(\\frac43\\pi r^3)=3/r$",c:"M"},
   {r:"As radius increases, $3/r$ decreases.",w:"Larger cells have less surface area per unit volume.",c:"A"},
   {r:"Link this to exchange with the environment.",w:"A smaller ratio may limit the rate of nutrient uptake and waste removal per unit of volume.",c:"R"}
  ],finalAnswer:"The ratio is $3/r$; it decreases as the cell grows, which can limit exchange efficiency"})
 ]};
