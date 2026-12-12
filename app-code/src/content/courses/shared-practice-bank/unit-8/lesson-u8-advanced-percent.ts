import type { Difficulty, Question } from "../../../types.ts";
import { manualQ } from "./numlib2.ts";

type St = { r:string; w?:string; c?:"M"|"A"|"B"|"R" };
const ev=(o:{id:string;difficulty:Difficulty;stem:string;steps:St[];finalAnswer:string;commonErrors?:string[]}):Question=>manualQ({id:o.id,difficulty:o.difficulty,stem:o.stem,steps:o.steps.map(s=>({reasoning:s.r,working:s.w,code:s.c??"M"})),finalAnswer:o.finalAnswer,commonErrors:o.commonErrors??[
  "Adding percentage changes instead of applying each multiplier to the current amount.",
  "Using the final amount as the original amount in a reverse-percentage calculation.",
  "Finding concentration from percentages without keeping mass and volume consistently.",
]});

export const lesson={id:"u8-advanced-percent",unitId:"unit-8",title:"Advanced Percentages and Proportion",
 description:"Reverse percentages, proportional division, mixtures, concentration, successive percentage change, compound interest and depreciation.",
 questions:[
  ev({id:"bank-u8-advanced-percent-q01",difficulty:"core",stem:"After a $20\\%$ increase, a price is $\\$144$. Find the original price.",steps:[
   {r:"Represent the original price as 100%; after a 20% increase it becomes 120% = 1.20.",w:"$\\text{original}\\times1.20=144$",c:"M"},
   {r:"Divide the final amount by the multiplier.",w:"$144\\div1.20=120$",c:"A"}
  ],finalAnswer:"$\\$120$"}),
  ev({id:"bank-u8-advanced-percent-q02",difficulty:"core",stem:"A shop price of $\\$85$ is 15% lower than the pre-sale price. Find the pre-sale price.",steps:[
   {r:"A 15% decrease leaves 85% = 0.85 of the original.",w:"$\\text{original}\\times0.85=85$",c:"M"},
   {r:"Reverse the decrease.",w:"$85\\div0.85=100$",c:"A"}
  ],finalAnswer:"$\\$100$"}),
  ev({id:"bank-u8-advanced-percent-q03",difficulty:"challenge",stem:"A bank balance after one year is $\\$3\\,240$ following 8% interest. Find the amount deposited, assuming no withdrawals.",steps:[
   {r:"The ending balance is 108% of the deposit.",w:"$108\\%=1.08$",c:"M"},
   {r:"Divide the ending balance by 1.08.",w:"$3240\\div1.08=3000$",c:"A"}
  ],finalAnswer:"$\\$3\\,000$"}),
  ev({id:"bank-u8-advanced-percent-q04",difficulty:"core",stem:"Divide $\\$3\\,420$ in the ratio $3:4:5$.",steps:[
   {r:"Find the total number of parts.",w:"$3+4+5=12$",c:"M"},
   {r:"Find the value of one part.",w:"$3420\\div12=285$",c:"M"},
   {r:"Multiply 285 by each ratio term.",w:"$855$, $1140$, $1425$",c:"A"}
  ],finalAnswer:"$\\$855$, $\\$1\\,140$ and $\\$1\\,425$"}),
  ev({id:"bank-u8-advanced-percent-q05",difficulty:"challenge",stem:"A $200\\text{ g}$ mixture is 30% salt. How much pure salt must be added to make the mixture 40% salt?",steps:[
   {r:"Initial salt is 30% of 200 g.",w:"$0.30\\times200=60\\text{ g}$",c:"M"},
   {r:"If $x$ g salt is added, the total mass is $200+x$ and the salt mass is $60+x$.",w:"$\\frac{60+x}{200+x}=0.40$",c:"M"},
   {r:"Solve the equation.",w:"$60+x=80+0.4x\\Rightarrow0.6x=20\\Rightarrow x=33.\\overline3\\text{ g}$",c:"A"}
  ],finalAnswer:"$\\frac{100}{3}\\approx33.3\\text{ g}$"}),
  ev({id:"bank-u8-advanced-percent-q06",difficulty:"challenge",stem:"A $300\\text{ ml}$ solution contains $18\\%$ acid. It is diluted with $100\\text{ ml}$ of water. Find the new acid concentration.",steps:[
   {r:"The acid volume remains unchanged; find its initial amount.",w:"$0.18\\times300=54\\text{ ml}$",c:"M"},
   {r:"The new total volume is $400\\text{ ml}$.",w:"$\\frac{54}{400}=0.135=13.5\\%$",c:"A"}
  ],finalAnswer:"$13.5\\%$"}),
  ev({id:"bank-u8-advanced-percent-q07",difficulty:"challenge",stem:"An amount increases by $10\\%$ and then decreases by $10\\%$. Find the overall percentage change from the original amount.",steps:[
   {r:"Apply each change using multipliers.",w:"$1.10\\times0.90=0.99$",c:"M"},
   {r:"A final multiplier of 0.99 represents 99% of the original.",w:"$100\\%-99\\%=1\\%$ decrease",c:"A"}
  ],finalAnswer:"A $1\\%$ decrease"}),
  ev({id:"bank-u8-advanced-percent-q08",difficulty:"challenge",stem:"An investment of $\\$2\\,500$ earns compound interest at $6\\%$ per year. Find its value after $3$ years.",steps:[
   {r:"A 6% annual increase has annual multiplier 1.06.",w:"$A=2500(1.06)^3$",c:"M"},
   {r:"Evaluate and round to the nearest cent.",w:"$2500\\times1.191016=2977.54$",c:"A"}
  ],finalAnswer:"$\\$2\\,977.54$"}),
  ev({id:"bank-u8-advanced-percent-q09",difficulty:"challenge",stem:"A machine depreciates at $12\\%$ per year. Its current value is $\\$15\\,000$. Find its value to the nearest dollar after $4$ years.",steps:[
   {r:"A 12% decrease has annual multiplier $1-0.12=0.88$.",w:"$V=15000(0.88)^4$",c:"M"},
   {r:"Evaluate.",w:"$(0.88)^4=0.59969536$; $V\\approx8995.43$",c:"A"}
  ],finalAnswer:"Approximately $\\$8\\,995$"}),
  ev({id:"bank-u8-advanced-percent-q10",difficulty:"challenge",stem:"A quantity changes from $80$ to $116$. Later it changes from $116$ to $87$. Find the net percentage change from $80$.",steps:[
   {r:"Use the original as the base for the net change.",w:"$116-80=36$",c:"M"},
   {r:"Calculate the net change from the original, independent of the intermediate value.",w:"$\\frac{87-80}{80}\\times100=8.75\\%$ increase",c:"A"}
  ],finalAnswer:"$8.75\\%$ increase"})
 ]};
