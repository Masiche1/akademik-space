/* Auto-extracted practice-set data (see unit-7 lessons). Do not edit by hand. */
export type RawItem = {
  q: number;
  eqs?: string[];
  text?: string;
  pre?: string;
};
export type RawSet = { num: number; title: string; items: RawItem[] };
export const RAW: Record<string, RawSet[]> = {
  elim: [
    {
      num: 0,
      title: "(preamble)",
      items: [],
    },
    {
      num: 1,
      title: "Set 1:Basic elimination – same coefficients",
      items: [
        {
          q: 1,
          eqs: ["x+y=10", "x-y=4"],
        },
        {
          q: 2,
          eqs: ["x+y=12", "x-y=6"],
        },
        {
          q: 3,
          eqs: ["2x+y=11", "2x-y=5"],
        },
        {
          q: 4,
          eqs: ["3x+y=14", "3x-y=4"],
        },
        {
          q: 5,
          eqs: ["x+2y=13", "x-2y=5"],
        },
        {
          q: 6,
          eqs: ["4x+3y=25", "4x-3y=7"],
        },
        {
          q: 7,
          eqs: ["5x+2y=24", "5x-2y=16"],
        },
        {
          q: 8,
          eqs: ["3x+4y=26", "3x-4y=2"],
        },
      ],
    },
    {
      num: 2,
      title: "Set 2:Elimination by multiplication",
      items: [
        {
          q: 1,
          eqs: ["x+y=8", "2x+y=11"],
        },
        {
          q: 2,
          eqs: ["x+2y=11", "3x+2y=19"],
        },
        {
          q: 3,
          eqs: ["2x+y=13", "x+3y=14"],
        },
        {
          q: 4,
          eqs: ["3x+2y=16", "2x+3y=14"],
        },
        {
          q: 5,
          eqs: ["2x+3y=16", "3x+2y=14"],
        },
        {
          q: 6,
          eqs: ["4x+3y=23", "2x+5y=19"],
        },
        {
          q: 7,
          eqs: ["3x+4y=25", "5x+2y=27"],
        },
        {
          q: 8,
          eqs: ["5x+3y=31", "2x+4y=20"],
        },
      ],
    },
    {
      num: 3,
      title: "Set 3:Elimination involving negative coefficients",
      items: [
        {
          q: 1,
          eqs: ["2x-3y=1", "2x+3y=13"],
        },
        {
          q: 2,
          eqs: ["3x-2y=8", "5x+2y=16"],
        },
        {
          q: 3,
          eqs: ["4x-3y=5", "2x+3y=13"],
        },
        {
          q: 4,
          eqs: ["-2x+3y=7", "2x+3y=15"],
        },
        {
          q: 5,
          eqs: ["3x-4y=-2", "2x+4y=12"],
        },
        {
          q: 6,
          eqs: ["-3x+2y=1", "5x+2y=17"],
        },
        {
          q: 7,
          eqs: ["4x-5y=-7", "6x+5y=17"],
        },
        {
          q: 8,
          eqs: ["-5x+3y=4", "2x-3y=-11"],
        },
      ],
    },
    {
      num: 4,
      title: "Set 4: Equations requiring multiplication of both equations",
      items: [
        {
          q: 1,
          eqs: ["2x+3y=13", "4x-5y=1"],
        },
        {
          q: 2,
          eqs: ["3x+4y=18", "5x-6y=4"],
        },
        {
          q: 3,
          eqs: ["4x+7y=29", "6x-5y=13"],
        },
        {
          q: 4,
          eqs: ["5x+6y=28", "3x-4y=4"],
        },
        {
          q: 5,
          eqs: ["7x+3y=31", "4x-5y=2"],
        },
        {
          q: 6,
          eqs: ["6x-7y=5", "8x+3y=31"],
        },
        {
          q: 7,
          eqs: ["5x-8y=-11", "7x+6y=31"],
        },
        {
          q: 8,
          eqs: ["9x+4y=38", "5x-6y=4"],
        },
      ],
    },
    {
      num: 5,
      title: "Set 5: Equations involvingfractions",
      items: [
        {
          q: 1,
          eqs: ["((x)/(2))+((y)/(2))=5", "((x)/(2))-((y)/(2))=1"],
        },
        {
          q: 2,
          eqs: ["((x)/(2))+y=7", "x-((y)/(2))=5"],
        },
        {
          q: 3,
          eqs: ["((x)/(3))+((y)/(2))=5", "((x)/(2))-((y)/(3))=1"],
        },
        {
          q: 4,
          eqs: ["((x+1)/(2))+((y)/(3))=5", "((x)/(3))-((y-1)/(2))=1"],
        },
        {
          q: 5,
          eqs: ["((2x)/(3))+((y)/(4))=6", "((x)/(2))-((y)/(3))=1"],
        },
        {
          q: 6,
          eqs: ["((x-2)/(3))+((y+1)/(2))=4", "((x+1)/(2))-((y-2)/(3))=2"],
        },
      ],
    },
    {
      num: 6,
      title: "Set 6: Equations involvingbrackets",
      items: [
        {
          q: 1,
          eqs: ["2(x+y)=12", "3x-y=8"],
        },
        {
          q: 2,
          eqs: ["3(x+2y)=21", "2(x-y)=2"],
        },
        {
          q: 3,
          eqs: ["2(3x-y)=14", "3(x+y)=18"],
        },
        {
          q: 4,
          eqs: ["4(x-2y)+3y=10", "2(2x+y)=18"],
        },
        {
          q: 5,
          eqs: ["3(2x+y)-4=20", "2(x-3y)+5=1"],
        },
        {
          q: 6,
          eqs: ["5(x-y)+2x=19", "3(2x+y)-y=21"],
        },
      ],
    },
    {
      num: 7,
      title: "Set 7: Special cases – no solution orinfinitely many solutions",
      items: [
        {
          q: 1,
          eqs: ["x+y=6", "2x+2y=12"],
        },
        {
          q: 2,
          eqs: ["2x+3y=8", "4x+6y=20"],
        },
        {
          q: 3,
          eqs: ["3x-2y=7", "6x-4y=14"],
        },
        {
          q: 4,
          eqs: ["5x+2y=11", "10x+4y=25"],
        },
        {
          q: 5,
          eqs: ["2x-4y=10", "x-2y=5"],
        },
        {
          q: 6,
          eqs: ["3x+5y=12", "6x+10y=30"],
        },
      ],
    },
    {
      num: 8,
      title: "Set 8: Word problems and mathematicalmodelling",
      items: [
        {
          q: 1,
          text: "The sum of two numbers is 25. Their difference is 7. Find the two numbers.",
        },
        {
          q: 2,
          text: "Thesum of two numbers is 42. Three times the first number exceeds twice the second number by 11. Findthe numbers.",
        },
        {
          q: 3,
          text: "A shop sells pens and pencils. Three pens and two pencils cost Ksh 110. Two pensand three pencils cost Ksh 90. Find the price of each item.",
        },
        {
          q: 4,
          text: "The sum of the ages of a fatherand his son is 60 years. The father is three times as old as his son. Find their ages.",
        },
        {
          q: 5,
          text: "Acinema sells adult and child tickets. Two adult tickets and three child tickets cost Ksh 1,300.Three adult tickets and two child tickets cost Ksh 1,700. Find the price of each ticket.",
        },
        {
          q: 6,
          text: "Afarmer has chickens and goats. There are 30 animals altogether and 84 legs. Find the number ofchickens and goats.",
        },
        {
          q: 7,
          text: "The perimeter of a rectangle is 54 cm. Its length is 3 cm more than twiceits width. Find its dimensions.",
        },
        {
          q: 8,
          text: "A school purchases 15 items consisting of notebooks andtextbooks. A notebook costs Ksh 40 and a textbook costs Ksh 120. The total cost is Ksh 1,160. Findthe number of each item. ---",
        },
      ],
    },
    {
      num: 9,
      title: "Set 9: Challenge questions – IB/IGCSE extension",
      items: [
        {
          q: 1,
          eqs: ["3(2x-y)+4=20", "5(x+2y)-3=22"],
        },
        {
          q: 2,
          eqs: ["((2x-3y)/(4))=2", "((3x+y)/(5))=5"],
        },
        {
          q: 3,
          eqs: ["0.3x+0.2y=2.1", "0.5x-0.4y=0.7"],
        },
        {
          q: 4,
          eqs: ["2x+3y=a", "4x+6y=12", "(k-1)x+2y=6", "3x+(k+1)y=9"],
        },
      ],
    },
  ],
  sub: [
    {
      num: 0,
      title: "(preamble)",
      items: [],
    },
    {
      num: 1,
      title: "Set 1: Basic substitution – one variable already isolated",
      items: [
        {
          q: 1,
          eqs: ["y=x+2", "x+y=10"],
        },
        {
          q: 2,
          eqs: ["y=2x+1", "x+y=13"],
        },
        {
          q: 3,
          eqs: ["x=y+3", "x+y=11"],
        },
        {
          q: 4,
          eqs: ["y=3x-2", "2x+y=13"],
        },
        {
          q: 5,
          eqs: ["x=2y+4", "x+y=16"],
        },
        {
          q: 6,
          eqs: ["y=5-x", "3x+y=13"],
        },
        {
          q: 7,
          eqs: ["x=3y-1", "2x+y=13"],
        },
        {
          q: 8,
          eqs: ["y=4x+3", "3x-y=-6"],
        },
      ],
    },
    {
      num: 2,
      title: "Set 2: Making a variable the subject first",
      items: [
        {
          q: 1,
          eqs: ["x+y=12", "2x+y=17"],
        },
        {
          q: 2,
          eqs: ["2x+y=13", "x+3y=16"],
        },
        {
          q: 3,
          eqs: ["3x+y=14", "2x-y=1"],
        },
        {
          q: 4,
          eqs: ["x+2y=11", "3x-y=9"],
        },
        {
          q: 5,
          eqs: ["4x+y=19", "2x+3y=17"],
        },
        {
          q: 6,
          eqs: ["5x-2y=16", "3x+y=11"],
        },
        {
          q: 7,
          eqs: ["2x-3y=1", "4x+y=17"],
        },
        {
          q: 8,
          eqs: ["3x+2y=19", "5x-y=11"],
        },
      ],
    },
    {
      num: 3,
      title: "Set 3: Substitution involving negative coefficients",
      items: [
        {
          q: 1,
          eqs: ["y=4-2x", "3x-y=6"],
        },
        {
          q: 2,
          eqs: ["x=5-3y", "2x+y=4"],
        },
        {
          q: 3,
          eqs: ["2x-y=7", "3x+2y=4"],
        },
        {
          q: 4,
          eqs: ["4x+3y=5", "x-2y=8"],
        },
        {
          q: 5,
          eqs: ["-2x+y=6", "3x+2y=4"],
        },
        {
          q: 6,
          eqs: ["5x-3y=-1", "2x+y=8"],
        },
        {
          q: 7,
          eqs: ["-3x+2y=10", "4x-y=-9"],
        },
        {
          q: 8,
          eqs: ["2x+5y=-4", "3x-2y=11"],
        },
      ],
    },
    {
      num: 4,
      title: "Set 4: Substitutioninvolving fractions",
      items: [
        {
          q: 1,
          eqs: ["y=((x)/(2))+3", "x+y=12"],
        },
        {
          q: 2,
          eqs: ["x=((y)/(3))+4", "2x+y=14"],
        },
        {
          q: 3,
          eqs: ["((x)/(2))+((y)/(3))=5", "x-y=3"],
        },
        {
          q: 4,
          eqs: ["((x+1)/(2))+y=6", "x-2y=1"],
        },
        {
          q: 5,
          eqs: ["((2x-y)/(3))=4", "x+y=15"],
        },
        {
          q: 6,
          eqs: ["((x)/(3))+((y)/(4))=3", "((x)/(2))-((y)/(3))=1"],
        },
        {
          q: 7,
          eqs: ["((2x+1)/(3))-y=2", "x+2y=8"],
        },
        {
          q: 8,
          eqs: ["((x-2)/(4))+((y+1)/(3))=3", "2x-y=7"],
        },
      ],
    },
    {
      num: 5,
      title: "Set 5: Substitution involving brackets",
      items: [
        {
          q: 1,
          eqs: ["y=2(x+3)", "x+y=15"],
        },
        {
          q: 2,
          eqs: ["2(x+y)=18", "x-y=3"],
        },
        {
          q: 3,
          eqs: ["3(x-y)=6", "2x+y=13"],
        },
        {
          q: 4,
          eqs: ["2(3x-y)=14", "x+2y=9"],
        },
        {
          q: 5,
          eqs: ["3(x+2y)-4=17", "2(x-y)+3=8"],
        },
        {
          q: 6,
          eqs: ["4(x-y)+2x=18", "3(x+y)-y=15"],
        },
        {
          q: 7,
          eqs: ["2(2x+3y)-5=19", "3(x-y)+4=10"],
        },
        {
          q: 8,
          eqs: ["5(x-2y)+3y=4", "2(3x+y)-7=15"],
        },
      ],
    },
    {
      num: 6,
      title: "Set 6: Substitution involvingdecimals",
      items: [
        {
          q: 1,
          eqs: ["y=0.5x+2", "x+y=11"],
        },
        {
          q: 2,
          eqs: ["0.2x+y=5", "x-y=4"],
        },
        {
          q: 3,
          eqs: ["0.3x+0.2y=2.1", "y=x-3"],
        },
        {
          q: 4,
          eqs: ["1.5x+y=10", "0.5x-y=2"],
        },
        {
          q: 5,
          eqs: ["0.4x+0.6y=5", "x+2y=13"],
        },
        {
          q: 6,
          eqs: ["2.5x-0.5y=8", "x+y=8"],
        },
      ],
    },
    {
      num: 7,
      title: "Set 7: Special cases – nosolution or infinitely many solutions",
      items: [
        {
          q: 1,
          eqs: ["y=2x+3", "2y=4x+6"],
        },
        {
          q: 2,
          eqs: ["y=3x+2", "2y=6x+10"],
        },
        {
          q: 3,
          eqs: ["2x+y=8", "y=8-2x"],
        },
        {
          q: 4,
          eqs: ["3x-2y=6", "6x-4y=15"],
        },
        {
          q: 5,
          eqs: ["x=2y+1", "2x-4y=2"],
        },
        {
          q: 6,
          eqs: ["4x+y=9", "y=9-4x"],
        },
      ],
    },
    {
      num: 8,
      title: "Set 8: Word problems and mathematical modelling",
      items: [
        {
          q: 1,
          text: "The sum of twonumbers is 36. The larger number is twice the smaller number. Find both numbers.",
        },
        {
          q: 2,
          text: "The sum of afather's age and his son's age is 56 years. The father is four times as old as his son. Find theirages.",
        },
        {
          q: 3,
          text: "A stationery shop sells pens and pencils. A pen costs Ksh 20 more than a pencil. Threepens and two pencils cost Ksh 160. Find the price of each item.",
        },
        {
          q: 4,
          text: "The length of a rectangle is 5cm more than its width. Its perimeter is 50 cm. Find its dimensions.",
        },
        {
          q: 5,
          text: "A taxi charges a fixedbooking fee plus a constant amount per kilometre. A 5 km journey costs Ksh 450, while an 8 kmjourney costs Ksh 600. Find the booking fee and the cost per kilometre.",
        },
        {
          q: 6,
          text: "Two numbers have adifference of 8. Three times the smaller number plus twice the larger number equals 46. Find thenumbers.",
        },
        {
          q: 7,
          text: "A school sells adult and student tickets for an event. An adult ticket costs twice asmuch as a student ticket. Two adult tickets and five student tickets cost Ksh 1,100. Find the priceof each ticket.",
        },
        {
          q: 8,
          text: "A farmer has chickens and goats. There are 35 animals altogether. The numberof chickens is five more than twice the number of goats. Find the number of each animal.",
        },
      ],
    },
    {
      num: 9,
      title: "Set9: Challenge questions – IB/IGCSE extension",
      items: [
        {
          q: 1,
          eqs: ["3x+2y=17", "4x-3y=6"],
          pre: "1. Solve:",
        },
        {
          q: 2,
          eqs: ["2(x+3y)=19", "3(2x-y)=12"],
          pre: "2. Solve:",
        },
        {
          q: 3,
          eqs: ["((3x-2)/(4))+((y)/(2))=5", "((2x+y)/(3))=4"],
          pre: "3. Solve:",
        },
        {
          q: 4,
          eqs: ["y=kx+3", "2x+y=9"],
          pre: "4. Given:",
        },
        {
          q: 5,
          eqs: ["y=3x+a", "2y=6x+8"],
          pre: "5. The equations of two straight lines are:",
        },
      ],
    },
  ],
  matrix: [
    {
      num: 0,
      title: "(preamble)",
      items: [],
    },
    {
      num: 1,
      title: "Set 1: Expressing simultaneous equations in matrixform",
      items: [
        {
          q: 1,
          eqs: ["x+y=8", "2x-y=4"],
        },
        {
          q: 2,
          eqs: ["3x+2y=13", "x+4y=11"],
        },
        {
          q: 3,
          eqs: ["5x-3y=7", "2x+y=8"],
        },
        {
          q: 4,
          eqs: ["4x+5y=22", "3x-2y=4"],
        },
        {
          q: 5,
          eqs: ["6x-2y=10", "3x+4y=17"],
        },
        {
          q: 6,
          eqs: ["-2x+3y=9", "5x-4y=6"],
        },
      ],
    },
    {
      num: 2,
      title: "Set 2:Solving simultaneous equations using inverse matrices",
      items: [
        {
          q: 1,
          eqs: ["x+y=9", "x-y=3"],
        },
        {
          q: 2,
          eqs: ["2x+y=11", "x+2y=10"],
        },
        {
          q: 3,
          eqs: ["3x+y=13", "2x-y=2"],
        },
        {
          q: 4,
          eqs: ["4x+2y=18", "x-3y=-5"],
        },
        {
          q: 5,
          eqs: ["5x+2y=19", "3x-y=5"],
        },
        {
          q: 6,
          eqs: ["2x-3y=-4", "4x+y=14"],
        },
        {
          q: 7,
          eqs: ["3x+4y=25", "5x-2y=9"],
        },
        {
          q: 8,
          eqs: ["6x+y=23", "2x-3y=-1"],
        },
      ],
    },
    {
      num: 3,
      title: "Set 3: Finding determinants and inverses before solving",
      items: [
        {
          q: 1,
          eqs: ["2x+3y=13", "4x+y=11"],
        },
        {
          q: 2,
          eqs: ["3x-2y=4", "5x+4y=22"],
        },
        {
          q: 3,
          eqs: ["4x+3y=18", "2x-5y=-4"],
        },
        {
          q: 4,
          eqs: ["7x+2y=23", "3x-4y=-1"],
        },
        {
          q: 5,
          eqs: ["5x-3y=16", "2x+7y=11"],
        },
        {
          q: 6,
          eqs: ["8x+3y=29", "5x-2y=8"],
        },
      ],
    },
    {
      num: 4,
      title:
        "Set 4: Solving systems involving fractions and decimals usingmatrices",
      items: [
        {
          q: 1,
          eqs: ["((x)/(2))+((y)/(2))=5", "((x)/(2))-((y)/(2))=1"],
        },
        {
          q: 2,
          eqs: ["((x)/(3))+((y)/(2))=5", "((x)/(2))-((y)/(3))=1"],
        },
        {
          q: 3,
          eqs: ["0.2x+0.3y=2.1", "0.4x-0.1y=1.1"],
        },
        {
          q: 4,
          eqs: ["((2x-y)/(3))=4", "((x+2y)/(2))=7"],
        },
        {
          q: 5,
          eqs: ["((x+1)/(2))+((y)/(3))=5", "((x)/(3))-((y-1)/(2))=1"],
        },
        {
          q: 6,
          eqs: ["0.5x+0.25y=4", "0.2x+0.4y=3.2"],
        },
      ],
    },
    {
      num: 5,
      title: "Set 5: Solving simultaneous equations using Cramer'sRule",
      items: [
        {
          q: 1,
          eqs: ["2x+y=8", "3x-2y=5"],
        },
        {
          q: 2,
          eqs: ["4x+3y=18", "2x-y=4"],
        },
        {
          q: 3,
          eqs: ["5x-2y=12", "3x+4y=18"],
        },
        {
          q: 4,
          eqs: ["6x+y=19", "2x+3y=13"],
        },
        {
          q: 5,
          eqs: ["3x+5y=21", "4x-2y=6"],
        },
        {
          q: 6,
          eqs: ["7x-3y=11", "2x+5y=16"],
        },
      ],
    },
    {
      num: 6,
      title: "Set 6:Matrix method involving brackets and negative coefficients",
      items: [
        {
          q: 1,
          eqs: ["2(x+y)=14", "3x-y=7"],
        },
        {
          q: 2,
          eqs: ["3(x-2y)=6", "2(x+y)=14"],
        },
        {
          q: 3,
          eqs: ["4(x+y)-3y=13", "2(2x-y)=10"],
        },
        {
          q: 4,
          eqs: ["5(x-y)+2x=16", "3(x+y)-y=11"],
        },
        {
          q: 5,
          eqs: ["2(3x-y)+4=20", "3(x+2y)-5=13"],
        },
        {
          q: 6,
          eqs: ["4(2x+y)-3x=21", "3(x-2y)+2y=1"],
        },
      ],
    },
    {
      num: 7,
      title: "Set 7: Singularmatrices and the nature of solutions",
      items: [
        {
          q: 1,
          eqs: ["x+y=5", "2x+2y=10"],
        },
        {
          q: 2,
          eqs: ["2x+3y=7", "4x+6y=15"],
        },
        {
          q: 3,
          eqs: ["3x-2y=8", "6x-4y=16"],
        },
        {
          q: 4,
          eqs: ["5x+4y=12", "10x+8y=30"],
        },
        {
          q: 5,
          eqs: ["2x-6y=8", "x-3y=4"],
        },
        {
          q: 6,
          eqs: ["4x+2y=10", "8x+4y=25"],
        },
      ],
    },
    {
      num: 8,
      title: "Set 8: Three-variable systems using matrices",
      items: [
        {
          q: 1,
          eqs: ["x+y+z=6", "2x+y-z=3", "x-y+2z=5"],
        },
        {
          q: 2,
          eqs: ["2x+y+z=9", "x+2y+z=8", "x+y+2z=9"],
        },
        {
          q: 3,
          eqs: ["x+2y+z=8", "2x-y+z=3", "3x+y-2z=1"],
        },
        {
          q: 4,
          eqs: ["2x+y-z=4", "x+3y+2z=13", "3x-y+z=5"],
        },
        {
          q: 5,
          eqs: ["3x+y+z=10", "x+2y+z=8", "2x+y+3z=13"],
        },
        {
          q: 6,
          eqs: ["x+y+z=9", "2x-y+3z=13", "3x+2y-z=8"],
        },
      ],
    },
    {
      num: 9,
      title: "Set 9:Word problems and applications of matrices",
      items: [
        {
          q: 1,
          text: "A shop sells pens and pencils. Two pens and threepencils cost Ksh 130. Three pens and two pencils cost Ksh 140. Use matrices to find the price ofeach item.",
        },
        {
          q: 2,
          pre: "2. A company supplies products to two different sites using two suppliers. Thecost matrix is:",
        },
        {
          q: 3,
          text: "A cinema sells adult, child and student tickets. The following transactions arerecorded: - 2 adult, 1 child and 1 student ticket cost Ksh 1,000. - 1 adult, 2 child and 1student ticket cost Ksh 800. - 1 adult, 1 child and 2 student tickets cost Ksh 900. Use a\\(3\\times3\\) matrix to determine the price of each ticket.",
        },
        {
          q: 4,
          pre: "4. A factory manufactures threeproducts using three different resources. The resource consumption matrix and resource cost vectorare:",
        },
        {
          q: 5,
          text: "A school purchases textbooks, exercise books and pens. - 2 textbooks, 3 exercise books and 2 pens cost Ksh 1,100. - 3 textbooks, 2 exercise books and 1pen cost Ksh 1,250. - 1 textbook, 4 exercise books and 3 pens cost Ksh 950. Use matrixinversion to determine the unit price of each item.",
        },
      ],
    },
    {
      num: 10,
      title: "Set 10: Advanced IB/IGCSE challenge",
      items: [
        {
          q: 2,
          pre: "2. Given:",
        },
        {
          q: 3,
          pre: "3. Asystem is represented by:",
        },
        {
          q: 4,
          pre: "4. Given:",
        },
        {
          q: 5,
          pre: "5. Given:",
        },
      ],
    },
  ],
  graph: [
    {
      num: 0,
      title: "(preamble)",
      items: [],
    },
    {
      num: 1,
      title: "Set 1: Basic graphing – equations in \\(y=mx+c\\)form",
      items: [
        {
          q: 1,
          eqs: ["y=x+2", "y=-x+6"],
        },
        {
          q: 2,
          eqs: ["y=2x+1", "y=-x+7"],
        },
        {
          q: 3,
          eqs: ["y=x-1", "y=-2x+8"],
        },
        {
          q: 4,
          eqs: ["y=3x-2", "y=-x+6"],
        },
        {
          q: 5,
          eqs: ["y=2x+4", "y=-2x+8"],
        },
        {
          q: 6,
          eqs: ["y=-x+3", "y=2x-3"],
        },
        {
          q: 7,
          eqs: ["y=4x-5", "y=-2x+7"],
        },
        {
          q: 8,
          eqs: ["y=3x+1", "y=-3x+7"],
        },
      ],
    },
    {
      num: 2,
      title: "Set 2:Making tables of values before graphing",
      items: [
        {
          q: 1,
          eqs: ["y=x+3", "y=2x+1"],
        },
        {
          q: 2,
          eqs: ["y=2x-2", "y=-x+4"],
        },
        {
          q: 3,
          eqs: ["y=3x+2", "y=-2x+7"],
        },
        {
          q: 4,
          eqs: ["y=-2x+5", "y=x-1"],
        },
        {
          q: 5,
          eqs: ["y=4x-3", "y=-x+7"],
        },
        {
          q: 6,
          eqs: ["y=-3x+6", "y=2x-4"],
        },
        {
          q: 7,
          eqs: ["y=((1)/(2))x+2", "y=-x+5"],
        },
        {
          q: 8,
          eqs: ["y=((2)/(3))x+1", "y=-((1)/(3))x+4"],
        },
      ],
    },
    {
      num: 3,
      title: "Set 3: Graphingequations in standard form",
      items: [
        {
          q: 1,
          eqs: ["x+y=7", "x-y=1"],
        },
        {
          q: 2,
          eqs: ["2x+y=8", "x+y=5"],
        },
        {
          q: 3,
          eqs: ["3x+y=10", "x-y=2"],
        },
        {
          q: 4,
          eqs: ["2x+3y=12", "x+y=5"],
        },
        {
          q: 5,
          eqs: ["3x-2y=4", "x+y=5"],
        },
        {
          q: 6,
          eqs: ["4x+y=13", "2x-y=5"],
        },
        {
          q: 7,
          eqs: ["5x+2y=16", "x-y=1"],
        },
        {
          q: 8,
          eqs: ["2x-3y=-4", "3x+y=9"],
        },
      ],
    },
    {
      num: 4,
      title: "Set 4: Graphing equationswith negative and fractional gradients",
      items: [
        {
          q: 1,
          eqs: ["y=-((1)/(2))x+4", "y=x+1"],
        },
        {
          q: 2,
          eqs: ["y=((2)/(3))x+1", "y=-((1)/(3))x+4"],
        },
        {
          q: 3,
          eqs: ["y=-((3)/(2))x+6", "y=((1)/(2))x"],
        },
        {
          q: 4,
          eqs: ["y=((3)/(4))x+1", "y=-((1)/(4))x+5"],
        },
        {
          q: 5,
          eqs: ["y=-((2)/(3))x+5", "y=((1)/(3))x+2"],
        },
        {
          q: 6,
          eqs: ["y=((5)/(2))x-3", "y=-((1)/(2))x+3"],
        },
        {
          q: 7,
          eqs: ["y=-((1)/(4))x+3", "y=((3)/(4))x-1"],
        },
        {
          q: 8,
          eqs: ["y=((2)/(3))x-2", "y=-((1)/(3))x+1"],
        },
      ],
    },
    {
      num: 5,
      title: "Set 5: Special cases – parallel and coincidentlines",
      items: [
        {
          q: 1,
          eqs: ["y=2x+3", "y=2x-1"],
        },
        {
          q: 2,
          eqs: ["y=-3x+5", "y=-3x+5"],
        },
        {
          q: 3,
          eqs: ["2x+y=7", "4x+2y=14"],
        },
        {
          q: 4,
          eqs: ["3x-y=6", "6x-2y=15"],
        },
        {
          q: 5,
          eqs: ["y=((1)/(2))x+2", "y=-2x+7"],
        },
        {
          q: 6,
          eqs: ["4x+2y=10", "2x+y=5"],
        },
        {
          q: 7,
          eqs: ["y=4x-3", "y=4x+2"],
        },
        {
          q: 8,
          eqs: ["5x-2y=8", "10x-4y=16"],
        },
      ],
    },
    {
      num: 6,
      title: "Set 6:Word problems solved graphically",
      items: [
        {
          q: 1,
          text: "**Buyingstationery** A pen and a pencil have prices \\(x\\) and \\(y\\), respectively. Two pens andthree pencils cost Ksh 110. Three pens and two pencils cost Ksh 140. Find the price of eachitem.",
        },
        {
          q: 2,
          text: "**Ages** The sum of the ages of two siblings is 30 years. The older sibling is 6years older than the younger sibling. Find their ages.",
        },
        {
          q: 3,
          text: "**Taxi fares** Taxi A charges afixed fee of Ksh 100 and Ksh 40 per kilometre. Taxi B charges a fixed fee of Ksh 200 and Ksh 20 perkilometre. Determine the distance at which both taxis charge the same amount.",
        },
        {
          q: 4,
          text: "**Ticketsales** Adult tickets cost Ksh 500 and child tickets cost Ksh 300. A group buys 10 tickets forKsh 3,800. Find the number of adult and child tickets purchased.",
        },
        {
          q: 5,
          text: "**Rectangledimensions** The perimeter of a rectangle is 40 cm. Its length is 4 cm greater than itswidth. Find its length and width.",
        },
        {
          q: 6,
          text: "**Mobile phone plans** Plan A charges Ksh 300monthly plus Ksh 5 per minute of calls. Plan B charges Ksh 100 monthly plus Ksh 10 per minute. After how many minutes will the two plans cost the same?",
        },
        {
          q: 7,
          text: "**Production** A factorymanufactures two products, A and B. The total production is 50 items. Product A requires 2 hours peritem, while product B requires 3 hours per item. The factory uses 120 production hours. Find thenumber of each product manufactured.",
        },
        {
          q: 8,
          text: "**Savings** Two students save money over time. -Student A starts with Ksh 500 and saves Ksh 100 every week. - Student B starts with Ksh 1,000 andsaves Ksh 50 every week. After how many weeks will they have equal savings, and how much willeach have?",
        },
      ],
    },
    {
      num: 7,
      title: "Set 7: Challenge – graphical interpretation and modelling",
      items: [
        {
          q: 1,
          eqs: ["y=2x+k", "y=-x+6"],
          pre: "1. The equations oftwo straight lines are:",
        },
        {
          q: 2,
          eqs: ["y=2x-1"],
          pre: "2. Two lines intersect at \\((3,5)\\). One line has equation:",
        },
        {
          q: 3,
          eqs: ["y=mx+2", "y=3x-4"],
          pre: "3. Thefollowing two lines intersect at a point:",
        },
        {
          q: 4,
          text: "A learner graphstwo equations and obtains two parallel lines. Explain what this tells you about the system ofequations.",
        },
        {
          q: 5,
          text: "A learner graphs two equations and obtains exactly the same line. Explain thenumber of possible solutions and why.",
        },
        {
          q: 6,
          eqs: ["2x+3y=12", "4x+6y=k"],
          pre: "6. The equations of two lines are:",
        },
        {
          q: 7,
          text: "A straight line passes through \\((0,4)\\) and\\((2,8)\\). Another passes through \\((0,10)\\) and \\((2,4)\\). Find their intersectiongraphically.",
        },
        {
          q: 8,
          eqs: ["C_1(x)=150+25x", "C_2(x)=300+10x"],
          pre: "8. Two linear functions represent the costs of two businesses:",
        },
      ],
    },
  ],
  model: [
    {
      num: 1,
      title: "Set 1:Modelling problems involving two unknown numbers",
      items: [
        {
          q: 1,
          text: "The sum of two numbers is 35. Their difference is 9. Find the twonumbers.",
        },
        {
          q: 2,
          text: "The sum of two numbers is 48. One number is three times the other. Find thenumbers.",
        },
        {
          q: 3,
          text: "The difference between two numbers is 12. Their sum is 52. Find the numbers. 4.Two numbers add up to 60. Twice the first number plus three times the second number equals 140. Findthe numbers.",
        },
        {
          q: 5,
          text: "The sum of two numbers is 42. When the first number is doubled and the second istripled, the result is 108. Find the numbers.",
        },
        {
          q: 6,
          text: "The sum of two numbers is 75. The larger numberis 15 more than twice the smaller number. Find both numbers.",
        },
        {
          q: 7,
          text: "Two numbers have a sum of 100. If10 is added to the first and 5 is subtracted from the second, the resulting numbers are equal. Findthe original numbers.",
        },
        {
          q: 8,
          text: "The sum of three times one number and twice another is 46. Theirdifference is 4. Find the two numbers.",
        },
      ],
    },
    {
      num: 2,
      title: "Set 2: Age-related modelling problems",
      items: [
        {
          q: 1,
          text: "The sum of the ages of two siblings is 30 years.One is 6 years older than the other. Find their ages.",
        },
        {
          q: 2,
          text: "A father is four times as old as hisson. Their combined age is 50 years. Find their ages.",
        },
        {
          q: 3,
          text: "The sum of a mother's age and herdaughter's age is 54 years. In 6 years, the mother will be twice as old as her daughter. Find theircurrent ages.",
        },
        {
          q: 4,
          text: "A father is 30 years older than his son. Five years ago, the father was fourtimes as old as his son. Find their current ages.",
        },
        {
          q: 5,
          text: "The combined ages of three siblings are 45years. The second is twice as old as the first, while the third is 5 years older than the second.Find their ages.",
        },
        {
          q: 6,
          text: "A grandfather is six times as old as his grandson. In 10 years, theircombined ages will be 100 years. Find their present ages.",
        },
        {
          q: 7,
          text: "A mother is three times as old asher daughter. Eight years ago, the mother was five times as old as her daughter. Find their currentages.",
        },
        {
          q: 8,
          text: "The sum of the ages of two brothers is 40 years. Four years ago, the older brother wastwice as old as the younger brother. Find their current ages.",
        },
      ],
    },
    {
      num: 3,
      title: "Set 3: Shopping, prices andfinancial modelling",
      items: [
        {
          q: 1,
          text: "Two pens and three pencils cost Ksh 110. Three pens and two pencils cost Ksh140. Find the price of each item.",
        },
        {
          q: 2,
          text: "Three notebooks and two rulers cost Ksh 190. Two notebooksand four rulers cost Ksh 180. Find the price of each item.",
        },
        {
          q: 3,
          text: "A shop sells adult and childtickets. Two adult tickets and three child tickets cost Ksh 1,300. Three adult tickets and two childtickets cost Ksh 1,700. Find the price of each ticket.",
        },
        {
          q: 4,
          text: "A customer buys 4 kg of apples and 3 kgof oranges for Ksh 1,100. Another customer buys 2 kg of apples and 5 kg of oranges for Ksh 1,000.Find the price per kilogram of each fruit.",
        },
        {
          q: 5,
          text: "Three shirts and two trousers cost Ksh 5,500. Twoshirts and three trousers cost Ksh 6,000. Find the price of a shirt and a pair of trousers.",
        },
        {
          q: 6,
          text: "Astationery shop sells exercise books and textbooks. Five exercise books and two textbooks cost Ksh1,100. Three exercise books and four textbooks cost Ksh 1,500. Find the price of each.",
        },
        {
          q: 7,
          text: "Acustomer buys 3 adult meals and 2 children's meals for Ksh 2,100. Two adult meals and 4 children'smeals cost Ksh 2,000. Find the cost of each meal.",
        },
        {
          q: 8,
          text: "A shop sells two types of rice. A customerbuys 4 kg of type A and 3 kg of type B for Ksh 1,160. Another buys 2 kg of type A and 5 kg of type Bfor Ksh 1,240. Find the price per kilogram of each type.",
        },
      ],
    },
    {
      num: 4,
      title: "Set 4: Geometry and measurementmodelling",
      items: [
        {
          q: 1,
          text: "The perimeter ofa rectangle is 50 cm. Its length is 5 cm greater than its width. Find its dimensions.",
        },
        {
          q: 2,
          text: "Theperimeter of a rectangle is 72 cm. Its length is twice its width. Find its dimensions.",
        },
        {
          q: 3,
          text: "Thelength of a rectangle is 3 cm more than twice its width. Its perimeter is 66 cm. Find itsdimensions.",
        },
        {
          q: 4,
          text: "The sum of the lengths of two sides of a triangle is 25 cm. One side is 5 cmlonger than the other. Find their lengths.",
        },
        {
          q: 5,
          text: "Two angles are supplementary. The larger angle is30° more than twice the smaller angle. Find both angles.",
        },
        {
          q: 6,
          text: "Two angles on a straight line are inthe ratio \\(2:3\\). Find the angles.",
        },
        {
          q: 7,
          text: "The angles of a triangle are \\(x\\), \\(y\\) and\\(z\\). The third angle is 20° more than the first, while the second angle is twice the first. Findall three angles.",
        },
        {
          q: 8,
          text: "The length and width of a rectangle add up to 28 cm. The length is 4 cm morethan the width. Find its area.",
        },
      ],
    },
    {
      num: 5,
      title: "Set 5: Speed, distance and travel modelling",
      items: [
        {
          q: 1,
          text: "Two cars travelin the same direction. Car A travels at 80 km/h and Car B at 60 km/h. After 3 hours, how muchfarther has Car A travelled?",
        },
        {
          q: 2,
          text: "Two cyclists travel towards each other from towns 150 km apart.Their speeds are 20 km/h and 30 km/h. How long will they take to meet?",
        },
        {
          q: 3,
          text: "A car travels a certaindistance at 60 km/h and returns along the same route at 40 km/h. The total journey takes 5 hours.Find the one-way distance.",
        },
        {
          q: 4,
          text: "Two trains travel towards each other from stations 300 km apart.One travels at 80 km/h and the other at 70 km/h. Find the time taken to meet.",
        },
        {
          q: 5,
          text: "A boat travelsdownstream at 24 km/h and upstream at 16 km/h. Find the speed of the boat in still water and thespeed of the current.",
        },
        {
          q: 6,
          text: "Two vehicles cover the same distance. Vehicle A travels at 60 km/h andVehicle B at 80 km/h. Vehicle A takes 1 hour longer. Find the distance travelled.",
        },
        {
          q: 7,
          text: "A personwalks to a destination at 4 km/h and returns along the same route at 6 km/h. The total journey takes5 hours. Find the one-way distance.",
        },
        {
          q: 8,
          text: "Two runners start from opposite ends of a 400 m track andrun towards each other. Their speeds are 6 m/s and 4 m/s. How long will they take to meet?",
        },
      ],
    },
    {
      num: 6,
      title: "Set6: Mixtures, quantities and percentages",
      items: [
        {
          q: 1,
          text: "A shop mixes two types of tea. Type A costs Ksh 400 per kg and Type B costs Ksh600 per kg. The shop mixes 10 kg of tea costing Ksh 4,800 altogether. Find the quantity of eachtype.",
        },
        {
          q: 2,
          text: "A container holds 20 litres of a mixture of milk and water. There are 4 litres more milkthan water. Find the quantity of each.",
        },
        {
          q: 3,
          text: "A student obtains 70 marks in two examinations. Thefirst examination is out of 100 and the second is also out of 100. The first score is 10 markshigher than the second. Find the two scores.",
        },
        {
          q: 4,
          text: "A shopkeeper mixes two grades of coffee worth Ksh500 and Ksh 800 per kg to obtain 20 kg of coffee worth Ksh 650 per kg. Find the quantity of eachgrade.",
        },
        {
          q: 5,
          text: "A solution contains acid and water. The total volume is 30 litres. The amount of acidis twice the amount of water. Find the quantities.",
        },
        {
          q: 6,
          text: "A school has 400 students. The number ofboys is 40 more than the number of girls. Find the number of boys and girls.",
        },
        {
          q: 7,
          text: "A company has 60employees. The number of male employees is 10 more than twice the number of female employees. Findthe number of employees in each group.",
        },
        {
          q: 8,
          text: "A trader invests Ksh 20,000 in two accounts. Oneaccount earns 5% annual interest and the other earns 8%. The total annual interest is Ksh 1,300.Find the amount invested in each account.",
        },
      ],
    },
    {
      num: 7,
      title: "Set 7: Work, production and resourceallocation",
      items: [
        {
          q: 1,
          text: "A factory produces tables and chairs. It manufactures 40 items altogether. Each tablerequires 4 hours and each chair requires 2 hours. The total production time is 120 hours. Find thenumber of tables and chairs.",
        },
        {
          q: 2,
          text: "A company produces two types of products, A and B. Product Arequires 3 kg of material and Product B requires 5 kg. A total of 70 products are manufactured using290 kg of material. Find the quantity of each product.",
        },
        {
          q: 3,
          text: "Two machines produce 500 itemsaltogether. Machine A produces 20 more items than Machine B. Find the output of each machine. 4.A factory uses two production lines. Line A produces 30 items per hour and Line B produces 20 itemsper hour. Together they produce 500 items in 10 hours. Find the number of hours each line operatesif their combined operating time is 20 hours.",
        },
        {
          q: 5,
          text: "A school purchases 30 computers and printers. Acomputer costs Ksh 50,000 and a printer costs Ksh 15,000. The total purchase cost is Ksh 1,050,000.Find the number of computers and printers.",
        },
        {
          q: 6,
          text: "Two workers complete a task together in 6 hours.Worker A takes 5 hours less than Worker B to complete the task alone. Find the individual completiontimes.",
        },
        {
          q: 7,
          text: "A farmer keeps chickens and goats. There are 50 animals altogether and 140 legs. Findthe number of each animal.",
        },
        {
          q: 8,
          text: "A warehouse stores two sizes of boxes. Small boxes occupy 2 cubicmetres each and large boxes occupy 5 cubic metres each. There are 40 boxes occupying 125 cubicmetres. Find the number of each type.",
        },
      ],
    },
    {
      num: 8,
      title: "Set 8: Business, revenue and break-evenmodelling",
      items: [
        {
          q: 1,
          text: "Acompany has fixed costs of Ksh 10,000 and variable costs of Ksh 200 per unit. Another company hasfixed costs of Ksh 15,000 and variable costs of Ksh 100 per unit. Determine the production quantityat which their total costs are equal.",
        },
        {
          q: 2,
          text: "A business sells two products. The total revenue fromselling 10 units of Product A and 5 units of Product B is Ksh 15,000. Revenue from 5 units of A and10 units of B is Ksh 12,000. Find the selling price per unit of each product.",
        },
        {
          q: 3,
          text: "A business earnsKsh 500 per unit sold. Its fixed costs are Ksh 10,000 and variable costs are Ksh 200 per unit.Determine the number of units needed to break even.",
        },
        {
          q: 4,
          text: "Two mobile service providers offerdifferent pricing plans: - Plan A charges Ksh 200 monthly and Ksh 3 per minute. - Plan Bcharges Ksh 100 monthly and Ksh 5 per minute. Find the usage level at which both plans cost thesame.",
        },
        {
          q: 5,
          text: "A trader buys two types of goods. The first costs Ksh 100 per item and the second Ksh150 per item. The trader buys 40 items for Ksh 5,000. Find the number of each type.",
        },
        {
          q: 6,
          text: "A companysells two subscription packages. The basic package costs Ksh 500 per month and the premium packagecosts Ksh 1,000 per month. The company has 100 subscribers and earns Ksh 70,000 monthly. Find thenumber of subscribers on each package.",
        },
        {
          q: 7,
          text: "A business sells two products. The first generates aprofit of Ksh 50 per unit and the second generates Ksh 80 per unit. The business sells 100 units andearns a total profit of Ksh 6,500. Find the number of each product sold.",
        },
        {
          q: 8,
          text: "A company producestwo products. The revenue function is \\(R=500x+800y\\), while the total production cost is\\(C=300x+400y+10,000\\). If the company sells 50 units of Product A and 25 units of Product B,calculate its revenue, cost and profit.",
        },
      ],
    },
    {
      num: 9,
      title: "Set 9: Multi-step modelling and examination-styleproblems",
      items: [
        {
          q: 1,
          text: "Atwo-digit number has digits whose sum is 11. The number is 27 greater than the number obtained byreversing its digits. Find the original number.",
        },
        {
          q: 2,
          text: "A shop sells two types of tickets. A familybuys 3 adult tickets and 2 child tickets for Ksh 1,900. Another family buys 2 adult tickets and 4child tickets for Ksh 2,000. Find the price of each ticket.",
        },
        {
          q: 3,
          text: "A rectangle has a perimeter of 64cm. If its length is reduced by 4 cm and its width is increased by 6 cm, it becomes a square. Findits original dimensions.",
        },
        {
          q: 4,
          text: "A farmer sells eggs in trays and individual eggs. A customer buys 4trays and 12 individual eggs for Ksh 1,320. Another buys 2 trays and 18 individual eggs for Ksh 840.Find the price of a tray and an individual egg.",
        },
        {
          q: 5,
          text: "Two buses leave different towns at the sametime and travel towards each other. The towns are 360 km apart. One bus travels 20 km/h faster thanthe other. They meet after 3 hours. Find their speeds.",
        },
        {
          q: 6,
          text: "A school organizes a trip using busesand minibuses. A total of 12 vehicles transport 360 learners. Each bus carries 40 learners, whileeach minibus carries 20 learners. Find the number of buses and minibuses.",
        },
        {
          q: 7,
          text: "A trader buys 30items consisting of shirts and trousers. Each shirt costs Ksh 800 and each pair of trousers costsKsh 1,200. The total purchase cost is Ksh 30,000. Find the number of each item.",
        },
        {
          q: 8,
          text: "A company hastwo branches. Branch A has 20 more employees than Branch B. If 10 employees move from Branch A toBranch B, both branches will have the same number of employees. Find their original employeenumbers.",
        },
      ],
    },
    {
      num: 10,
      title: "Set 10: Advanced IB/IGCSE modelling challenges",
      items: [
        {
          q: 1,
          text: "A company produces two products,A and B. Product A generates Ksh 300 profit per unit and Product B generates Ksh 500 profit perunit. The company sells 100 units and makes Ksh 38,000 profit. Formulate a system of equations anddetermine the quantity of each product sold.",
        },
        {
          q: 2,
          text: "A school organizes an excursion. The total costof hiring buses is shared equally among the learners. If 10 more learners participate, each learnerpays Ksh 20 less. If 20 fewer learners participate, each learner pays Ksh 40 more. Formulate asystem of equations to determine the original number of learners and the total cost.",
        },
        {
          q: 3,
          text: "Atwo-digit number has digits that add up to 12. When the digits are reversed, the new number is 18less than the original number. Find the original number.",
        },
        {
          q: 4,
          text: "A company sells two types ofproducts. The first product requires 2 hours of labour and 3 units of raw material. The secondrequires 4 hours of labour and 2 units of raw material. The company has 40 labour hours and 30 unitsof raw material available. Formulate a system of equations to determine the number of products thatcan be manufactured if all resources are used.",
        },
        {
          q: 5,
          text: "A water tank contains a mixture of twosolutions. Solution A contains 20% salt and Solution B contains 50% salt. The final mixture is 30litres containing 30% salt. Find the volume of each solution.",
        },
        {
          q: 6,
          text: "A business has two branches.Branch A's monthly revenue is Ksh 200,000 more than Branch B's. Their combined revenue is Ksh1,400,000. Find the revenue of each branch.",
        },
        {
          q: 7,
          text: "A cyclist travels from town A to town B at acertain speed and returns at a speed 5 km/h faster. The distance between the towns is 60 km. Thetotal journey takes 5.5 hours. Formulate equations to determine the two speeds.",
        },
        {
          q: 8,
          text: "A manufacturersells two products. Product A requires 2 hours of labour and Product B requires 3 hours. The companyhas 60 labour hours available. It wants to produce 25 products in total. Formulate a system ofequations and determine the number of each product. ---",
        },
      ],
    },
  ],
};
