import type { Difficulty, Question } from "../../../types.ts";
import { manualQ } from "./numlib2.ts";

type St={r:string;w?:string;c?:"M"|"A"|"B"|"R"};
const ev=(o:{id:string;difficulty:Difficulty;stem:string;steps:St[];finalAnswer:string;commonErrors?:string[]}):Question=>manualQ({id:o.id,difficulty:o.difficulty,stem:o.stem,steps:o.steps.map(s=>({reasoning:s.r,working:s.w,code:s.c??"M"})),finalAnswer:o.finalAnswer,commonErrors:o.commonErrors??[
  "Mixing $x$ for side length with $x^2$ for area.",
  "Forgetting that a discarded negative dimension or root is not a valid geometric length.",
  "Using $b\\times h$ when the height is not perpendicular to the chosen base.",
]});

export const lesson={id:"u8-algebraic-area",unitId:"unit-8",title:"Algebraic and Advanced Area",
 description:"Area identities, algebraic dimensions, quadratic area equations, compound area and constrained area optimisation.",
 questions:[
  ev({id:"bank-u8-algebraic-area-q01",difficulty:"foundation",stem:"Expand and simplify an identity for the area of a square of side $(x+5)\\text{ cm}$.",steps:[
   {r:"Use $A=s^2$, retaining the units.",w:"$A=(x+5)^2\\text{ cm}^2$",c:"M"},
   {r:"Expand the perfect square.",w:"$A=(x^2+10x+25)\\text{ cm}^2$",c:"A"}
  ],finalAnswer:"$(x^2+10x+25)\\text{ cm}^2$"}),
  ev({id:"bank-u8-algebraic-area-q02",difficulty:"core",stem:"A rectangle has length $(2x+3)\\text{ cm}$ and width $(x+4)\\text{ cm}$. Express its area in expanded form.",steps:[
   {r:"Multiply length by width.",w:"$A=(2x+3)(x+4)$",c:"M"},
   {r:"Expand by each term.",w:"$A=2x^2+8x+3x+12=(2x^2+11x+12)\\text{ cm}^2$",c:"A"}
  ],finalAnswer:"$(2x^2+11x+12)\\text{ cm}^2$"}),
  ev({id:"bank-u8-algebraic-area-q03",difficulty:"core",stem:"A rectangle has area $84\\text{ cm}^2$, length $(x+7)\\text{ cm}$ and width $x\\text{ cm}$. Find $x$ and the dimensions.",steps:[
   {r:"Set area equal to length times width.",w:"$x(x+7)=84\\Rightarrow x^2+7x-84=0$",c:"M"},
   {r:"Factor the quadratic.",w:"$(x+12)(x-7)=0$",c:"M"},
   {r:"Reject the negative factor and state dimensions.",w:"$x=7$; dimensions are $7\\text{ cm}$ and $14\\text{ cm}$",c:"A"}
  ],finalAnswer:"$x=7$; $7\\text{ cm}$ by $14\\text{ cm}$"}),
  ev({id:"bank-u8-algebraic-area-q04",difficulty:"challenge",stem:"A square has area $(x^2-10x+25)\\text{ cm}^2$. Determine its side length.",steps:[
   {r:"Recognize the area as a perfect square.",w:"$x^2-10x+25=(x-5)^2$",c:"M"},
   {r:"The side length is the positive square root.",w:"$s=|x-5|$; for $x>5$, $s=x-5$",c:"A"}
  ],finalAnswer:"The side is $|x-5|\\text{ cm}$ (for $x>5$, $x-5\\text{ cm}$)"}),
  ev({id:"bank-u8-algebraic-area-q05",difficulty:"challenge",stem:"A triangle has base $(x+6)\\text{ cm}$ and perpendicular height $(x-2)\\text{ cm}$. It has area $40\\text{ cm}^2$. Find $x$.",steps:[
   {r:"Substitute into $A=\\frac12 bh$.",w:"$\\frac12(x+6)(x-2)=40$",c:"M"},
   {r:"Expand and solve the quadratic.",w:"$(x+6)(x-2)=80\\Rightarrow x^2+4x-92=0\\Rightarrow(x+14)(x-10)=0$",c:"M"},
   {r:"Reject $x=-14$ because it gives a negative height; retain $x=10$.",w:"$x=10$",c:"A"}
  ],finalAnswer:"$x=10$"}),
  ev({id:"bank-u8-algebraic-area-q06",difficulty:"challenge",stem:"A large square of side $(x+2)\\text{ cm}$ has a smaller square of side $x\\text{ cm}$ removed from a corner. Find the remaining area.",steps:[
   {r:"Form the difference of the two square areas.",w:"$A=(x+2)^2-x^2$",c:"M"},
   {r:"Expand and simplify.",w:"$A=(x^2+4x+4)-x^2=(4x+4)\\text{ cm}^2$",c:"A"}
  ],finalAnswer:"$(4x+4)\\text{ cm}^2$"}),
  ev({id:"bank-u8-algebraic-area-q07",difficulty:"challenge",stem:"A rectangular field has length $(x+8)\\text{ m}$ and width $x\\text{ m}$. Its area is $240\\text{ m}^2$. Find the maximum possible integer width no greater than this value that is physically valid.",steps:[
   {r:"Solve $x(x+8)=240$.",w:"$x^2+8x-240=0=(x+20)(x-12)$",c:"M"},
   {r:"Reject $x=-20$.",w:"$x=12\\text{ m}$",c:"A"},
   {r:"State the dimensions.",w:"Width $12\\text{ m}$ and length $20\\text{ m}$",c:"A"}
  ],finalAnswer:"Width $12\\text{ m}$; length $20\\text{ m}$"}),
  ev({id:"bank-u8-algebraic-area-q08",difficulty:"challenge",stem:"A rectangular enclosure has area $A=50x-x^2$ for $0<x<50$. Find the value of $x$ that maximizes $A$, and the maximum area.",steps:[
   {r:"Complete the square or find the vertex of the quadratic.",w:"$A=625-(x-25)^2$",c:"M"},
   {r:"The squared term is minimized at zero.",w:"$x=25$",c:"A"},
   {r:"Substitute to find the maximum area.",w:"$A_{\\max}=625$ square units",c:"A"}
  ],finalAnswer:"$x=25$ and maximum area $625$ square units"}),
  ev({id:"bank-u8-algebraic-area-q09",difficulty:"challenge",stem:"A rectangle is formed with length $(20-2x)\\text{ cm}$ and width $x\\text{ cm}$, where $0<x<10$. Show a quadratic expression for area and find the maximum area.",steps:[
   {r:"Multiply the algebraic dimensions.",w:"$A=x(20-2x)=20x-2x^2$",c:"M"},
   {r:"Complete the square.",w:"$A=50-2(x-5)^2$",c:"M"},
   {r:"Use the vertex; $x=5$ gives maximum $50\\text{ cm}^2$.",w:"Length $10\\text{ cm}$, width $5\\text{ cm}$",c:"A"}
  ],finalAnswer:"Maximum area $50\\text{ cm}^2$, with dimensions $10\\text{ cm}$ by $5\\text{ cm}$"})
 ]};
