import type { Difficulty, Question } from "../../../types.ts";
import { manualQ } from "./numlib2.ts";

type St={r:string;w?:string;c?:"M"|"A"|"B"|"R"};
const ev=(o:{id:string;difficulty:Difficulty;stem:string;steps:St[];finalAnswer:string;commonErrors?:string[]}):Question=>manualQ({id:o.id,difficulty:o.difficulty,stem:o.stem,steps:o.steps.map(s=>({reasoning:s.r,working:s.w,code:s.c??"M"})),finalAnswer:o.finalAnswer,commonErrors:o.commonErrors??[
  "Including a base or lid that the open solid does not contain.",
  "Using slant height instead of perpendicular height, or vice versa, in the wrong formula.",
  "Applying a linear scale factor to volume or area instead of its square or cube.",
]});

export const lesson={id:"u8-advanced-solids",unitId:"unit-8",title:"Advanced Solids, Open Containers and Frustums",
 description:"Open and hollow solids, frustums, algebraic surface-area optimisation and similarity-based volume ratios.",
 questions:[
  ev({id:"bank-u8-advanced-solids-q01",difficulty:"core",stem:"An open cylinder has radius $r=7\\text{ cm}$ and height $h=12\\text{ cm}$. Find its external area using $\\pi=\\frac{22}{7}$.",steps:[
   {r:"Open means no lid; include the curved surface and one circular base.",w:"$SA=2\\pi rh+\\pi r^2$",c:"M"},
   {r:"Substitute and simplify.",w:"$SA=2\\times\\frac{22}{7}\\times7\\times12+\\frac{22}{7}\\times49=528+154=682\\text{ cm}^2$",c:"A"}
  ],finalAnswer:"$682\\text{ cm}^2$"}),
  ev({id:"bank-u8-advanced-solids-q02",difficulty:"core",stem:"A hollow open cuboid tank has base dimensions $6\\text{ m}$ by $4\\text{ m}$ and height $3\\text{ m}$. Find its internal surface area.",steps:[
   {r:"Include the base and four walls, but no top.",w:"$SA=6\\times4+2(6\\times3)+2(4\\times3)$",c:"M"},
   {r:"Add the areas.",w:"$24+36+24=84\\text{ m}^2$",c:"A"}
  ],finalAnswer:"$84\\text{ m}^2$"}),
  ev({id:"bank-u8-advanced-solids-q03",difficulty:"core",stem:"A hollow metal sphere has outer radius $5\\text{ cm}$ and inner radius $3\\text{ cm}$. Find the volume of metal.",steps:[
   {r:"Subtract the inner sphere volume from the outer sphere volume.",w:"$V=\\frac43\\pi(5^3-3^3)$",c:"M"},
   {r:"Calculate.",w:"$\\frac43\\pi(125-27)=\\frac{392\\pi}{3}\\approx130.67\\pi\\text{ cm}^3$",c:"A"}
  ],finalAnswer:"$\\frac{392\\pi}{3}\\approx410.5\\text{ cm}^3$ using $\\pi\\approx3.14$ (exact $\\frac{392\\pi}{3}\\text{ cm}^3$)"}),
  ev({id:"bank-u8-advanced-solids-q04",difficulty:"core",stem:"A solid hemispherical bowl has radius $r$. Write expressions for its curved surface area and volume.",steps:[
   {r:"The curved area of a hemisphere is half the sphere surface area.",w:"$CSA=\\frac12(4\\pi r^2)=2\\pi r^2$",c:"M"},
   {r:"Its volume is half a full sphere volume.",w:"$V=\\frac12\\left(\\frac43\\pi r^3\\right)=\\frac23\\pi r^3$",c:"A"}
  ],finalAnswer:"$CSA=2\\pi r^2$, $V=\\frac23\\pi r^3$"}),
  ev({id:"bank-u8-advanced-solids-q05",difficulty:"challenge",stem:"A frustum has radii $R=6\\text{ cm}$ and $r=3\\text{ cm}$, height $h=4\\text{ cm}$. Find its slant height and curved surface area.",steps:[
   {r:"For a frustum, the slant-height relation is $l^2=h^2+(R-r)^2$.",w:"$l^2=4^2+(6-3)^2=25\\Rightarrow l=5\\text{ cm}$",c:"M"},
   {r:"Use curved surface area $\\pi(R+r)l$.",w:"$CSA=\\pi(6+3)(5)=45\\pi\\text{ cm}^2$",c:"A"}
  ],finalAnswer:"Slant height $5\\text{ cm}$; CSA $45\\pi\\text{ cm}^2$"}),
  ev({id:"bank-u8-advanced-solids-q06",difficulty:"challenge",stem:"For the frustum in the previous question, calculate its total surface area including both circular ends.",steps:[
   {r:"Add the two end areas to the curved area.",w:"$SA=45\\pi+\\pi(6^2)+\\pi(3^2)$",c:"M"},
   {r:"Simplify.",w:"$SA=(45+36+9)\\pi=90\\pi\\text{ cm}^2$",c:"A"}
  ],finalAnswer:"$90\\pi\\text{ cm}^2$"}),
  ev({id:"bank-u8-advanced-solids-q07",difficulty:"challenge",stem:"Find the volume of a frustum with radii $6\\text{ cm}$ and $3\\text{ cm}$ and height $4\\text{ cm}$.",steps:[
   {r:"Use $V=\\frac13\\pi h(R^2+Rr+r^2)$.",w:"$V=\\frac13\\pi(4)(36+18+9)$",c:"M"},
   {r:"Simplify.",w:"$V=\\frac43\\pi(63)=84\\pi\\text{ cm}^3$",c:"A"}
  ],finalAnswer:"$84\\pi\\text{ cm}^3$"}),
  ev({id:"bank-u8-advanced-solids-q08",difficulty:"challenge",stem:"An open cylindrical can has radius $x\\text{ cm}$ and height $h\\text{ cm}$, with surface area $SA=\\pi x^2+2\\pi xh$. If $h=2x$, express the area as a polynomial in $x$.",steps:[
   {r:"Substitute $h=2x$.",w:"$SA=\\pi x^2+2\\pi x(2x)$",c:"M"},
   {r:"Collect like terms.",w:"$SA=5\\pi x^2$",c:"A"}
  ],finalAnswer:"$5\\pi x^2$"}),
  ev({id:"bank-u8-advanced-solids-q09",difficulty:"challenge",stem:"Two similar cylinders have heights in the ratio $2:5$. Find the ratio of their total surface areas and volumes.",steps:[
   {r:"For similar solids, area scales by the square and volume by the cube of the linear scale factor.",w:"Linear ratio $=2:5$",c:"M"},
   {r:"Apply powers to the ratio terms.",w:"Surface-area ratio $=2^2:5^2=4:25$; volume ratio $=2^3:5^3=8:125$",c:"A"}
  ],finalAnswer:"Surface area $4:25$; volume $8:125$"}),
  ev({id:"bank-u8-advanced-solids-q10",difficulty:"challenge",stem:"An open hemispherical bowl has internal radius $x\\text{ cm}$. Its internal curved surface area is $2\\pi x^2$. The radius is increased by 25%. Find the percentage increase in curved surface area.",steps:[
   {r:"A 25% increase gives a linear scale factor $1.25$.",w:"New area $=2\\pi(1.25x)^2$",c:"M"},
   {r:"Area scales by $1.25^2=1.5625$.",w:"Increase $=56.25\\%$",c:"A"}
  ],finalAnswer:"$56.25\\%$ increase"})
 ]};
