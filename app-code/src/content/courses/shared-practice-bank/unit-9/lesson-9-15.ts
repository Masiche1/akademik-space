import type { Lesson, Question } from "../../../types.ts";
import { ansQ } from "./problib.ts";

/* ================= T20: Correlation and regression ================= */

const t20a: Question[] = [
  ansQ({
    id: "bank-u9-corr-s1-q1",
    difficulty: "easy",
    stem: "Define positive correlation, negative correlation and zero correlation between two variables.",
    lines: [
      { reasoning: "Positive: both increase together; negative: one increases as the other decreases; zero: no linear relationship.", working: "definitions", markCode: "M" },
      { reasoning: "State definitions.", working: "as above", markCode: "A" },
    ],
    finalAnswer: "Positive: variables increase together; negative: one increases as the other decreases; zero: no linear association",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q2",
    difficulty: "easy",
    stem: "Study hours $x$ vs scores $y$: $(1,45),(2,50),(3,60),(4,65),(5,75)$. Identify the type of correlation.",
    lines: [
      { reasoning: "As study hours increase, scores increase — positive correlation.", working: "positive", markCode: "M" },
      { reasoning: "State answer.", working: "positive", markCode: "A" },
    ],
    finalAnswer: "Positive correlation",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q3",
    difficulty: "medium",
    stem: "Heights (cm) $150,155,160,165,170$ and weights (kg) $45,48,52,56,60$ for five students. Calculate the Pearson correlation coefficient.",
    lines: [
      { reasoning: "$\\bar x=160$, $\\bar y=52.2$; $S_{xx}=250$, $S_{yy}=144.8$, $S_{xy}=190$.", working: "summary stats", markCode: "M" },
      { reasoning: "$r=\\frac{190}{\\sqrt{250\\cdot144.8}}=\\frac{190}{\\sqrt{36200}}\\approx0.9986$ — very strong positive.", working: "$r\\approx0.9986$", markCode: "A" },
    ],
    finalAnswer: "$r\\approx0.9986$ (very strong positive correlation)",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q4",
    difficulty: "easy",
    stem: "A dataset has $r=0.92$. Interpret the strength and direction of the correlation.",
    lines: [
      { reasoning: "Positive and close to 1 — strong positive linear relationship.", working: "strong positive", markCode: "M" },
      { reasoning: "State interpretation.", working: "strong positive", markCode: "A" },
    ],
    finalAnswer: "Strong positive linear correlation",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q5",
    difficulty: "easy",
    stem: "A dataset has $r=-0.78$. Explain what this indicates about the relationship between the two variables.",
    lines: [
      { reasoning: "Negative sign: as one increases the other tends to decrease; $|r|=0.78$ indicates a fairly strong linear relationship.", working: "strong negative", markCode: "M" },
      { reasoning: "State interpretation.", working: "strong negative", markCode: "A" },
    ],
    finalAnswer: "Strong negative linear correlation — one variable tends to decrease as the other increases",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q6",
    difficulty: "easy",
    stem: "A researcher obtains $r=0.03$ between two variables. Interpret this result.",
    lines: [
      { reasoning: "$|r|$ near 0 — essentially no linear correlation between the variables.", working: "no correlation", markCode: "M" },
      { reasoning: "State interpretation.", working: "no linear correlation", markCode: "A" },
    ],
    finalAnswer: "No (negligible) linear correlation",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q7",
    difficulty: "medium",
    stem: "Temperature (°C) $20,22,24,26,28$ and ice cream sales $40,45,52,58,65$. Calculate the correlation coefficient.",
    lines: [
      { reasoning: "$\\bar x=24$, $\\bar y=52$; $S_{xx}=40$, $S_{yy}=398$, $S_{xy}=126$.", working: "summary stats", markCode: "M" },
      { reasoning: "$r=\\frac{126}{\\sqrt{40\\cdot398}}\\approx0.9986$ — very strong positive.", working: "$r\\approx0.9986$", markCode: "A" },
    ],
    finalAnswer: "$r\\approx0.9986$ (very strong positive correlation)",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q8",
    difficulty: "easy",
    stem: "A correlation coefficient is $r=1$. Describe the relationship and the scatter diagram.",
    lines: [
      { reasoning: "Perfect positive linear relationship — all points lie exactly on a line with positive gradient.", working: "perfect positive", markCode: "M" },
      { reasoning: "State description.", working: "points on a rising line", markCode: "A" },
    ],
    finalAnswer: "Perfect positive linear relationship — all points lie on a straight line with positive gradient",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q9",
    difficulty: "easy",
    stem: "A correlation coefficient is $r=-1$. Describe the relationship and the scatter diagram.",
    lines: [
      { reasoning: "Perfect negative linear relationship — all points lie exactly on a line with negative gradient.", working: "perfect negative", markCode: "M" },
      { reasoning: "State description.", working: "points on a falling line", markCode: "A" },
    ],
    finalAnswer: "Perfect negative linear relationship — all points lie on a straight line with negative gradient",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q10",
    difficulty: "easy",
    stem: "Explain why correlation between two variables does not necessarily imply causation.",
    lines: [
      { reasoning: "A lurking/third variable may drive both, or the direction of causality may be reversed; correlation only measures linear association.", working: "lurking variable", markCode: "M" },
      { reasoning: "State explanation.", working: "no causation implied", markCode: "A" },
    ],
    finalAnswer: "Correlation measures association only — a third variable may cause both, or causality may run the other way",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q11",
    difficulty: "medium",
    stem: "Exercise hours $x=1..6$ and resting heart rates $y=82,78,75,70,68,63$. Calculate the Pearson correlation coefficient.",
    lines: [
      { reasoning: "$\\bar x=3.5$, $\\bar y=72.67$; $S_{xx}=17.5$, $S_{yy}=243.33$, $S_{xy}=-65$.", working: "summary stats", markCode: "M" },
      { reasoning: "$r=\\frac{-65}{\\sqrt{17.5\\cdot243.33}}\\approx-0.9961$ — strong negative.", working: "$r\\approx-0.9961$", markCode: "A" },
    ],
    finalAnswer: "$r\\approx-0.9961$ (strong negative correlation)",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q12",
    difficulty: "medium",
    stem: "Advertising (Ksh thousands) $2,4,6,8,10,12$ and sales $15,20,25,31,35,42$. Calculate $r$ and interpret.",
    lines: [
      { reasoning: "$\\bar x=7$, $\\bar y=28$; $S_{xx}=70$, $S_{yy}=496$, $S_{xy}=186$; $r=\\frac{186}{\\sqrt{70\\cdot496}}\\approx0.9982$.", working: "$r\\approx0.9982$", markCode: "M" },
      { reasoning: "Very strong positive correlation between advertising spend and sales.", working: "interpretation", markCode: "A" },
    ],
    finalAnswer: "$r\\approx0.9982$ — very strong positive correlation",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q13",
    difficulty: "medium",
    stem: "Given $\\bar x=10$, $\\bar y=20$, $\\sum(x-\\bar x)^2=50$, $\\sum(y-\\bar y)^2=200$, $\\sum(x-\\bar x)(y-\\bar y)=80$, calculate $r$.",
    lines: [
      { reasoning: "$r=\\frac{80}{\\sqrt{50\\cdot200}}=\\frac{80}{100}=0.8$.", working: "$r=0.8$", markCode: "M" },
      { reasoning: "Strong positive correlation.", working: "interpretation", markCode: "A" },
    ],
    finalAnswer: "$r=0.8$",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q14",
    difficulty: "easy",
    stem: "The regression line of $y$ on $x$ is $y=3.5x+12$. Interpret the gradient and the $y$-intercept.",
    lines: [
      { reasoning: "Gradient 3.5: each unit increase in $x$ is associated with an increase of 3.5 units in $y$; intercept 12 is the predicted $y$ when $x=0$.", working: "interpretation", markCode: "M" },
      { reasoning: "State interpretations.", working: "as above", markCode: "A" },
    ],
    finalAnswer: "Gradient: $\\Delta y=3.5$ per unit $x$; intercept: predicted $y$ at $x=0$ is 12",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q15",
    difficulty: "easy",
    stem: "The regression equation relating study hours $x$ to marks $y$ is $y=6.2x+35$. Estimate the mark for 5 hours of study.",
    lines: [
      { reasoning: "$y=6.2(5)+35=31+35=66$.", working: "$66$", markCode: "M" },
      { reasoning: "State answer.", working: "66", markCode: "A" },
    ],
    finalAnswer: "Estimated mark $=66$",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q16",
    difficulty: "easy",
    stem: "A model gives resale value $y=120-4.5x$ (thousands) for machine age $x$ years. Estimate the value after 8 years.",
    lines: [
      { reasoning: "$y=120-4.5(8)=120-36=84$ thousand Ksh.", working: "$84$", markCode: "M" },
      { reasoning: "State answer.", working: "84 thousand", markCode: "A" },
    ],
    finalAnswer: "Estimated resale value $=$ Ksh 84,000",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q17",
    difficulty: "easy",
    stem: "The regression equation for height $x$ (cm) and weight $y$ (kg) is $y=0.65x-55$. Estimate the weight of a 175 cm person.",
    lines: [
      { reasoning: "$y=0.65(175)-55=113.75-55=58.75$ kg.", working: "$58.75$", markCode: "M" },
      { reasoning: "State answer.", working: "58.75 kg", markCode: "A" },
    ],
    finalAnswer: "Estimated weight $=58.75$ kg",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q18",
    difficulty: "medium",
    stem: "A dataset has $r=0.85$. Calculate the coefficient of determination and interpret it.",
    lines: [
      { reasoning: "$r^2=0.7225$; about 72.25% of the variation in $y$ is explained by the linear relationship with $x$.", working: "$r^2=0.7225$", markCode: "M" },
      { reasoning: "State interpretation.", working: "72.25% explained", markCode: "A" },
    ],
    finalAnswer: "$r^2=0.7225$ — about 72.25% of variation in $y$ explained by $x$",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q19",
    difficulty: "medium",
    stem: "The coefficient of determination is 0.64. Find $|r|$.",
    lines: [
      { reasoning: "$r^2=0.64\\Rightarrow|r|=0.8$; sign cannot be determined from $r^2$ alone.", working: "$|r|=0.8$", markCode: "M" },
      { reasoning: "State answer.", working: "0.8", markCode: "A" },
    ],
    finalAnswer: "$|r|=0.8$",
  }),
  ansQ({
    id: "bank-u9-corr-s1-q20",
    difficulty: "medium",
    stem: "The regression line of $y$ on $x$ passes through $(8,25)$ with gradient 2.5. Find its equation.",
    lines: [
      { reasoning: "$y-25=2.5(x-8)\\Rightarrow y=2.5x+5$.", working: "$y=2.5x+5$", markCode: "M" },
      { reasoning: "State answer.", working: "as above", markCode: "A" },
    ],
    finalAnswer: "$y=2.5x+5$",
  }),
];

const t20b: Question[] = [
  ansQ({
    id: "bank-u9-reg-s2-q1",
    difficulty: "hard",
    stem: "Data: hours $x=2..8$, scores $y=48,52,60,63,70,74,82$. Calculate the regression line of $y$ on $x$.",
    lines: [
      { reasoning: "$\\bar x=5$, $\\bar y=64.14$; $S_{xx}=28$, $S_{xy}=156$; $b=\\frac{156}{28}=\\frac{39}{7}\\approx5.571$.", working: "$b\\approx5.571$", markCode: "M" },
      { reasoning: "$a=64.14-5.571(5)\\approx36.29$; $y\\approx5.571x+36.29$.", working: "$y=\\frac{39}{7}x+\\frac{254}{7}$", markCode: "A" },
    ],
    finalAnswer: "$y=\\frac{39}{7}x+\\frac{254}{7}\\approx5.571x+36.29$",
  }),
  ansQ({
    id: "bank-u9-reg-s2-q2",
    difficulty: "medium",
    stem: "Using $y=5.571x+36.29$, estimate the score for 6.5 hours of study.",
    lines: [
      { reasoning: "$y=5.571(6.5)+36.29=36.21+36.29=72.5$.", working: "$\\approx72.5$", markCode: "M" },
      { reasoning: "State answer.", working: "72.5", markCode: "A" },
    ],
    finalAnswer: "Estimated score $\\approx72.5$",
  }),
  ansQ({
    id: "bank-u9-reg-s2-q3",
    difficulty: "hard",
    stem: "Vehicle age $x=1..6$ and resale value $y=950,870,790,710,640,560$ (Ksh thousands). Find the regression line of value on age.",
    lines: [
      { reasoning: "$\\bar x=3.5$, $\\bar y=753.33$; $S_{xx}=17.5$, $S_{xy}=-1360$; $b=\\frac{-1360}{17.5}=-77.71$.", working: "$b=-77.71$", markCode: "M" },
      { reasoning: "$a=753.33+77.71(3.5)\\approx1025.3$; $y\\approx-77.71x+1025.3$.", working: "$y=-77.71x+1025.3$", markCode: "A" },
    ],
    finalAnswer: "$y=-77.71x+1025.3$ (value in Ksh thousands)",
  }),
  ansQ({
    id: "bank-u9-reg-s2-q4",
    difficulty: "medium",
    stem: "Using $y=-77.71x+1025.3$, estimate the value of a 7-year-old vehicle and comment on reliability.",
    lines: [
      { reasoning: "$y=-77.71(7)+1025.3=1025.3-544=481.3$ thousand Ksh.", working: "$481.3$ thousand", markCode: "M" },
      { reasoning: "Age 7 is outside the observed range 1–6, so this is extrapolation — the estimate may be unreliable.", working: "extrapolation warning", markCode: "A" },
    ],
    finalAnswer: "Estimated value $\\approx$ Ksh 481,300, but it is an extrapolation and may be unreliable",
    commonErrors: ["Reporting the extrapolated value as equally reliable as interpolated values."],
  }),
  ansQ({
    id: "bank-u9-reg-s2-q5",
    difficulty: "hard",
    stem: "Summary statistics: $n=8$, $\\bar x=12$, $\\bar y=30$, $S_{xx}=84$, $S_{yy}=196$, $S_{xy}=112$. Find $r$ and the regression line of $Y$ on $X$.",
    lines: [
      { reasoning: "$r=\\frac{112}{\\sqrt{84\\cdot196}}=\\frac{112}{128.31}\\approx0.8729$; $b=\\frac{112}{84}=\\frac43\\approx1.333$.", working: "$r\\approx0.8729$, $b=\\frac43$", markCode: "M" },
      { reasoning: "$a=30-\\frac43(12)=14$; $y=\\frac43x+14$.", working: "$y=\\frac43x+14$", markCode: "A" },
    ],
    finalAnswer: "$r\\approx0.8729$; $y=\\frac43x+14$",
  }),
  ansQ({
    id: "bank-u9-reg-s2-q6",
    difficulty: "hard",
    stem: "The regression line of $Y$ on $X$ is $y=2x+5$, with $\\bar x=10$, $\\bar y=25$. Given $r=0.8$ and $\\sigma_x=4$, find the regression line of $X$ on $Y$.",
    lines: [
      { reasoning: "Inverse gradient $b_{xy}=\\frac{r^2}{b_{yx}}=\\frac{0.64}{2}=0.32$ (or $r\\sigma_x/\\sigma_y$).", working: "$b_{xy}=0.32$", markCode: "M" },
      { reasoning: "$x=0.32y+(10-0.32\\cdot25)=0.32y+2$.", working: "$x=0.32y+2$", markCode: "A" },
    ],
    finalAnswer: "$x=0.32y+2$",
  }),
  ansQ({
    id: "bank-u9-reg-s2-q7",
    difficulty: "medium",
    stem: "Two regression lines are $y=0.8x+4$ and $x=0.5y+2$. Find their point of intersection.",
    lines: [
      { reasoning: "Regression lines intersect at $(\\bar x,\\bar y)$; solve $y=0.8x+4$ with $x=0.5y+2$.", working: "solve system", markCode: "M" },
      { reasoning: "$x=0.5(0.8x+4)+2=0.4x+4\\Rightarrow x=\\frac{20}{3}\\approx6.67$, $y=\\frac{28}{3}\\approx9.33$.", working: "$(6.67,9.33)$", markCode: "A" },
    ],
    finalAnswer: "Intersection at $\\left(\\frac{20}{3},\\frac{28}{3}\\right)\\approx(6.67,9.33)$",
  }),
  ansQ({
    id: "bank-u9-reg-s2-q8",
    difficulty: "easy",
    stem: "The regression line of $Y$ on $X$ is $y=4x-10$. Given $\\bar x=8$, $\\bar y=22$, does it pass through the mean point?",
    lines: [
      { reasoning: "$4(8)-10=22=\\bar y$ — yes, it passes through $(\\bar x,\\bar y)$.", working: "yes", markCode: "M" },
      { reasoning: "State answer.", working: "yes", markCode: "A" },
    ],
    finalAnswer: "Yes — the line passes through $(8,22)=(\\bar x,\\bar y)$",
  }),
  ansQ({
    id: "bank-u9-reg-s2-q9",
    difficulty: "medium",
    stem: "$\\sigma_x=5$, $\\sigma_y=12$, $r=-0.75$. Find the gradient of the regression line of $Y$ on $X$.",
    lines: [
      { reasoning: "$b_{yx}=r\\frac{\\sigma_y}{\\sigma_x}=-0.75\\cdot\\frac{12}{5}=-1.8$.", working: "$-1.8$", markCode: "M" },
      { reasoning: "State answer.", working: "-1.8", markCode: "A" },
    ],
    finalAnswer: "Gradient $=-1.8$",
  }),
  ansQ({
    id: "bank-u9-reg-s2-q10",
    difficulty: "hard",
    stem: "The regression line of $Y$ on $X$ has gradient 1.6 and that of $X$ on $Y$ has gradient 0.4. Find $r$ (correlation positive).",
    lines: [
      { reasoning: "$b_{yx}\\cdot b_{xy}=r^2$: $1.6\\times0.4=0.64=r^2$.", working: "$r^2=0.64$", markCode: "M" },
      { reasoning: "$r=+0.8$ (positive given).", working: "$r=0.8$", markCode: "A" },
    ],
    finalAnswer: "$r=0.8$",
  }),
  ansQ({
    id: "bank-u9-reg-s3-q1",
    difficulty: "hard",
    stem: "Fertilizer $x=2,4,6,8,10,12$ and yield $y=3.1,3.8,4.5,5.3,5.9,6.8$ tonnes. Find the regression line of yield on fertilizer and $r$.",
    lines: [
      { reasoning: "$\\bar x=7$, $\\bar y=4.9$; $S_{xx}=70$, $S_{xy}=25.6$, $S_{yy}=9.38$; $b=\\frac{25.6}{70}=0.3657$, $a=4.9-0.3657(7)=2.34$.", working: "$b=0.3657$, $a=2.34$", markCode: "M" },
      { reasoning: "$r=\\frac{25.6}{\\sqrt{70\\cdot9.38}}\\approx0.9991$ — very strong positive.", working: "$r\\approx0.9991$", markCode: "A" },
    ],
    finalAnswer: "$y=0.3657x+2.34$; $r\\approx0.9991$",
  }),
  ansQ({
    id: "bank-u9-reg-s3-q2",
    difficulty: "hard",
    stem: "Profit model $y=4.2x+1.5$ (millions) where $x$ is advertising in millions. Estimate the advertising needed for profit Ksh 22.5 million, and comment on reversing regression.",
    lines: [
      { reasoning: "$22.5=4.2x+1.5\\Rightarrow x=\\frac{21}{4.2}=5$ million Ksh.", working: "$x=5$", markCode: "M" },
      { reasoning: "Reversing is only valid if $r=\\pm1$; the regression of $x$ on $y$ differs unless correlation is perfect.", working: "caution", markCode: "A" },
    ],
    finalAnswer: "Advertising $=$ Ksh 5 million; reversing a regression is unreliable unless $|r|=1$",
  }),
  ansQ({
    id: "bank-u9-reg-s3-q3",
    difficulty: "hard",
    stem: "Temperature $x=10..35$ and consumption $y=85,78,70,63,55,48$. Find the regression equation and estimate consumption at 22°C.",
    lines: [
      { reasoning: "$\\bar x=22.5$, $\\bar y=66.5$; $S_{xx}=437.5$, $S_{xy}=-652.5$; $b=\\frac{-652.5}{437.5}=-1.4914$, $a=66.5+1.4914(22.5)=100.06$.", working: "$b=-1.4914$, $a=100.06$", markCode: "M" },
      { reasoning: "$y=-1.4914(22)+100.06=67.2$ MWh.", working: "$\\approx67.2$", markCode: "A" },
    ],
    finalAnswer: "$y=-1.491x+100.06$; estimated consumption at 22°C $\\approx67.2$ MWh",
  }),
  ansQ({
    id: "bank-u9-reg-s3-q4",
    difficulty: "hard",
    stem: "$\\bar x=20$, $\\bar y=50$, $\\sigma_x=4$, $\\sigma_y=10$, $r=-0.6$. Find both regression equations.",
    lines: [
      { reasoning: "$b_{yx}=r\\frac{\\sigma_y}{\\sigma_x}=-0.6\\cdot\\frac{10}{4}=-1.5$; $b_{xy}=r\\frac{\\sigma_x}{\\sigma_y}=-0.6\\cdot\\frac{4}{10}=-0.24$.", working: "$b_{yx}=-1.5$, $b_{xy}=-0.24$", markCode: "M" },
      { reasoning: "$y=-1.5x+80$ (since $50=-1.5(20)+a\\Rightarrow a=80$); $x=-0.24y+32$ (since $20=-0.24(50)+c\\Rightarrow c=32$).", working: "$y=-1.5x+80$; $x=-0.24y+32$", markCode: "A" },
    ],
    finalAnswer: "$y=-1.5x+80$; $x=-0.24y+32$",
  }),
  ansQ({
    id: "bank-u9-reg-s3-q5",
    difficulty: "hard",
    stem: "Regression lines are $y=1.5x+8$ and $x=0.4y+2$. Determine $\\bar x$ and $\\bar y$.",
    lines: [
      { reasoning: "Both pass through $(\\bar x,\\bar y)$: substitute to solve the system.", working: "solve system", markCode: "M" },
      { reasoning: "$x=0.4(1.5x+8)+2=0.6x+5.2\\Rightarrow x=13$, $y=1.5(13)+8=27.5$.", working: "$(13,27.5)$", markCode: "A" },
    ],
    finalAnswer: "$\\bar x=13$, $\\bar y=27.5$",
  }),
  ansQ({
    id: "bank-u9-reg-s3-q6",
    difficulty: "hard",
    stem: "The regression line of $Y$ on $X$ has gradient 0.9 and that of $X$ on $Y$ has gradient 0.5. Find $r$ and explain why the product of gradients equals $r^2$.",
    lines: [
      { reasoning: "$r^2=b_{yx}b_{xy}=0.9\\times0.5=0.45\\Rightarrow r=\\sqrt{0.45}\\approx0.6708$ (positive since both gradients positive).", working: "$r\\approx0.6708$", markCode: "M" },
      { reasoning: "$b_{yx}=r\\frac{\\sigma_y}{\\sigma_x}$ and $b_{xy}=r\\frac{\\sigma_x}{\\sigma_y}$, so their product is $r^2$ — the standard deviation ratio cancels.", working: "explanation", markCode: "A" },
    ],
    finalAnswer: "$r=\\sqrt{0.45}\\approx0.6708$; the product is $r^2$ because the $\\sigma$ ratios cancel",
  }),
  ansQ({
    id: "bank-u9-reg-s4-q1",
    difficulty: "hard",
    stem: "$n=12$, $\\bar x=6$, $\\bar y=85$, $S_{xx}=110$, $S_{yy}=440$, $S_{xy}=198$. Find the regression line of salary on experience and $r$.",
    lines: [
      { reasoning: "$b=\\frac{198}{110}=1.8$, $a=85-1.8(6)=74.2$; $y=1.8x+74.2$.", working: "$y=1.8x+74.2$", markCode: "M" },
      { reasoning: "$r=\\frac{198}{\\sqrt{110\\cdot440}}=\\frac{198}{220}=0.9$ — strong positive.", working: "$r=0.9$", markCode: "A" },
    ],
    finalAnswer: "$y=1.8x+74.2$; $r=0.9$",
  }),
  ansQ({
    id: "bank-u9-reg-s4-q2",
    difficulty: "medium",
    stem: "Salary model $y=18.5x+120$ (thousands) for $x$ years of experience. Estimate the salary at 9 years, and explain why it may be unreliable if data ranged only 1–6 years.",
    lines: [
      { reasoning: "$y=18.5(9)+120=166.5+120=286.5$ thousand Ksh.", working: "$286.5$ thousand", markCode: "M" },
      { reasoning: "9 years is outside the observed range — extrapolation; the linear model may not hold beyond the data.", working: "extrapolation", markCode: "A" },
    ],
    finalAnswer: "Estimated salary $=$ Ksh 286,500, but it is extrapolation beyond the observed range",
    commonErrors: ["Treating extrapolated predictions as reliable."],
  }),
  ansQ({
    id: "bank-u9-reg-s4-q3",
    difficulty: "hard",
    stem: "$r=-0.92$, $\\sigma_x=3$, $\\sigma_y=15$, $\\bar x=12$, $\\bar y=60$. Find the regression equation of $Y$ on $X$.",
    lines: [
      { reasoning: "$b_{yx}=r\\frac{\\sigma_y}{\\sigma_x}=-0.92\\cdot\\frac{15}{3}=-4.6$.", working: "$b=-4.6$", markCode: "M" },
      { reasoning: "$a=60-(-4.6)(12)=60+55.2=115.2$; $y=-4.6x+115.2$.", working: "$y=-4.6x+115.2$", markCode: "A" },
    ],
    finalAnswer: "$y=-4.6x+115.2$",
  }),
  ansQ({
    id: "bank-u9-reg-s4-q4",
    difficulty: "medium",
    stem: "Correlation between social media use and academic performance is $-0.85$. Explain three reasons this does not prove social media causes lower performance.",
    lines: [
      { reasoning: "(1) Lurking variable (e.g. motivation, sleep) may drive both; (2) direction of causality could be reversed; (3) correlation is not causation — only association is measured.", working: "three reasons", markCode: "M" },
      { reasoning: "State reasons.", working: "lurking var, reverse causality, correlation≠causation", markCode: "A" },
    ],
    finalAnswer: "Lurking variables, possible reverse causality, and correlation measuring only association",
  }),
  ansQ({
    id: "bank-u9-reg-s4-q5",
    difficulty: "hard",
    stem: "Regression lines: $y=ax+b$ and $x=cy+d$ with $a=2.4$, $c=0.3$ and positive correlation. Find $r$ and comment on consistency.",
    lines: [
      { reasoning: "$r^2=ac=2.4\\times0.3=0.72\\Rightarrow r=\\sqrt{0.72}\\approx0.8485$.", working: "$r\\approx0.8485$", markCode: "M" },
      { reasoning: "$ac=0.72<1$, so the gradients are consistent with valid regression lines ($|r|<1$).", working: "consistent", markCode: "A" },
    ],
    finalAnswer: "$r=\\sqrt{0.72}\\approx0.8485$; consistent since $ac<1$",
  }),
  ansQ({
    id: "bank-u9-reg-s5-q1",
    difficulty: "challenge",
    stem: "Rainfall $x=40..70$ and yield $y=2.8,3.1,3.6,3.9,4.3,4.6,5.0$. Find the regression line and $r$; estimate yield at 75 cm and discuss interpolation vs extrapolation.",
    lines: [
      { reasoning: "$\\bar x=55$, $\\bar y=3.9$; $S_{xx}=700$, $S_{xy}=51.5$; $b=\\frac{51.5}{700}=0.07357$, $a=3.9-0.07357(55)=-0.146$.", working: "$b=0.0736$, $a=-0.146$", markCode: "M" },
      { reasoning: "$r=\\frac{51.5}{\\sqrt{700\\cdot3.8}}\\approx0.9985$; at 75 cm: $y=-0.146+0.07357(75)\\approx5.37$ tonnes — extrapolation (beyond 70 cm).", working: "$r\\approx0.9985$; $y\\approx5.37$", markCode: "A" },
    ],
    finalAnswer: "$y=0.0736x-0.146$; $r\\approx0.9985$; yield at 75 cm $\\approx5.37$ tonnes (extrapolation)",
  }),
  ansQ({
    id: "bank-u9-reg-s5-q2",
    difficulty: "challenge",
    stem: "Regression lines: $y=1.8x+12$ and $x=0.25y-2$. Find $\\bar x$, $\\bar y$ and $r$.",
    lines: [
      { reasoning: "Solve the system for the mean point: $x=0.25(1.8x+12)-2=0.45x+1\\Rightarrow x=\\frac{20}{11}\\approx1.818$.", working: "$\\bar x\\approx1.818$", markCode: "M" },
      { reasoning: "$\\bar y=1.8(1.818)+12\\approx15.27$; $r^2=1.8\\times0.25=0.45\\Rightarrow r=\\sqrt{0.45}\\approx0.6708$.", working: "$\\bar y\\approx15.27$; $r\\approx0.6708$", markCode: "A" },
    ],
    finalAnswer: "$\\bar x\\approx1.82$, $\\bar y\\approx15.27$; $r=\\sqrt{0.45}\\approx0.6708$",
  }),
  ansQ({
    id: "bank-u9-reg-s5-q3",
    difficulty: "challenge",
    stem: "Demand regression: $y=500-12x$ where $x$ is price (Ksh) and $y$ demand; $r=-0.9$, $\\sigma_x=5$, mean price Ksh 20. Find $\\sigma_y$ and mean demand.",
    lines: [
      { reasoning: "$b_{yx}=-12=r\\frac{\\sigma_y}{\\sigma_x}=-0.9\\cdot\\frac{\\sigma_y}{5}\\Rightarrow\\sigma_y=\\frac{60}{0.9}\\approx66.67$.", working: "$\\sigma_y\\approx66.67$", markCode: "M" },
      { reasoning: "Mean demand $=500-12(20)=260$.", working: "$260$", markCode: "A" },
    ],
    finalAnswer: "$\\sigma_y\\approx66.67$; mean demand $=260$ units",
  }),
  ansQ({
    id: "bank-u9-reg-s5-q4",
    difficulty: "challenge",
    stem: "Regression lines: $y=2x+5$ and $x=0.4y-1$. Find $r$, the mean point, and $\\sigma_y/\\sigma_x$.",
    lines: [
      { reasoning: "$r^2=2\\times0.4=0.8\\Rightarrow r=\\sqrt{0.8}\\approx0.8944$; mean point: $x=0.4(2x+5)-1=0.8x+1\\Rightarrow x=5$, $y=15$.", working: "$r\\approx0.8944$; $(5,15)$", markCode: "M" },
      { reasoning: "$\\frac{\\sigma_y}{\\sigma_x}=\\frac{b_{yx}}{r}=\\frac{2}{0.8944}=\\sqrt5\\approx2.236$.", working: "$\\approx2.236$", markCode: "A" },
    ],
    finalAnswer: "$r=\\sqrt{0.8}\\approx0.8944$; mean $(5,15)$; $\\sigma_y/\\sigma_x=\\sqrt5\\approx2.236$",
  }),
];

const t20c: Question[] = [
  ansQ({
    id: "bank-u9-reg-s5-q5",
    difficulty: "challenge",
    stem: "Two regression lines are $5x-2y=10$ and $4x-y=8$. Identify which is $y$ on $x$ and which is $x$ on $y$, and find $r$.",
    lines: [
      { reasoning: "Rewrite: $y=2.5x-5$ and $x=0.25y+2$. The steeper gradient belongs to $y$ on $x$: $b_{yx}=2.5$, $b_{xy}=0.25$.", working: "identify lines", markCode: "M" },
      { reasoning: "$r^2=2.5\\times0.25=0.625\\Rightarrow r=\\sqrt{0.625}\\approx0.7906$.", working: "$r\\approx0.7906$", markCode: "A" },
    ],
    finalAnswer: "$y=2.5x-5$ is $y$ on $x$; $x=0.25y+2$ is $x$ on $y$; $r=\\sqrt{0.625}\\approx0.7906$",
  }),
  ansQ({
    id: "bank-u9-reg-s5-q6",
    difficulty: "challenge",
    stem: "Regression lines: $y=3x+4$ and $x=0.2y+1$. Find $r$ and the mean point $(\\bar x,\\bar y)$.",
    lines: [
      { reasoning: "$r^2=3\\times0.2=0.6\\Rightarrow r=\\sqrt{0.6}\\approx0.7746$; mean point: $x=0.2(3x+4)+1=0.6x+1.8\\Rightarrow x=4.5$, $y=3(4.5)+4=17.5$.", working: "$r\\approx0.7746$; $(4.5,17.5)$", markCode: "M" },
      { reasoning: "State answers.", working: "as above", markCode: "A" },
    ],
    finalAnswer: "$r=\\sqrt{0.6}\\approx0.7746$; $(\\bar x,\\bar y)=(4.5,17.5)$",
  }),
  ansQ({
    id: "bank-u9-reg-s5-q7",
    difficulty: "challenge",
    stem: "$\\bar x=15$, $\\bar y=40$, $\\sigma_x=6$, $\\sigma_y=12$. The regression line of $Y$ on $X$ has gradient 1.4. Find $r$ and the regression line of $X$ on $Y$.",
    lines: [
      { reasoning: "$b_{yx}=r\\frac{\\sigma_y}{\\sigma_x}\\Rightarrow1.4=r\\cdot2\\Rightarrow r=0.7$; $b_{xy}=r\\frac{\\sigma_x}{\\sigma_y}=0.7\\cdot0.5=0.35$.", working: "$r=0.7$, $b_{xy}=0.35$", markCode: "M" },
      { reasoning: "$x=0.35y+(15-0.35\\cdot40)=0.35y+1$.", working: "$x=0.35y+1$", markCode: "A" },
    ],
    finalAnswer: "$r=0.7$; $x=0.35y+1$",
  }),
  ansQ({
    id: "bank-u9-reg-s5-q8",
    difficulty: "challenge",
    stem: "The regression line of $Y$ on $X$ is $y=2.5x+10$ with $r=0.8$ and $\\sigma_y=16$. Find $\\sigma_x$.",
    lines: [
      { reasoning: "$b_{yx}=r\\frac{\\sigma_y}{\\sigma_x}\\Rightarrow2.5=0.8\\cdot\\frac{16}{\\sigma_x}=\\frac{12.8}{\\sigma_x}$.", working: "set up", markCode: "M" },
      { reasoning: "$\\sigma_x=\\frac{12.8}{2.5}=5.12$.", working: "$\\sigma_x=5.12$", markCode: "A" },
    ],
    finalAnswer: "$\\sigma_x=5.12$",
  }),
  ansQ({
    id: "bank-u9-reg-s5-q9",
    difficulty: "challenge",
    stem: "Regression lines $y=2.4x+6$ and $x=0.25y+1$ intersect at a point. Find the point and $r$ (correlation positive).",
    lines: [
      { reasoning: "$x=0.25(2.4x+6)+1=0.6x+2.5\\Rightarrow x=6.25$, $y=2.4(6.25)+6=21$.", working: "intersection $(6.25,21)$", markCode: "M" },
      { reasoning: "$r^2=2.4\\times0.25=0.6\\Rightarrow r=\\sqrt{0.6}\\approx0.7746$.", working: "$r\\approx0.7746$", markCode: "A" },
    ],
    finalAnswer: "Intersection $(6.25,21)$; $r=\\sqrt{0.6}\\approx0.7746$",
  }),
];

export const lesson915: Lesson = {
  id: "bank-u9-correlation-regression",
  code: "9-15",
  title: "Correlation and Regression",
  goal: "I CAN compute and interpret Pearson's r, find regression lines from data or summary statistics, use them for prediction, and relate the two regression lines via r².",
  standards: ["AI.AHL.4.17", "AA.AHL.4.17"],
  vocabulary: [
    {
      term: "Pearson correlation coefficient",
      definition: "$r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}\\in[-1,1]$; measures strength and direction of linear association.",
    },
    {
      term: "Regression line",
      definition: "$y$ on $x$: $y=bx+a$ with $b=r\\frac{\\sigma_y}{\\sigma_x}=\\frac{S_{xy}}{S_{xx}}$, passing through $(\\bar x,\\bar y)$.",
    },
    {
      term: "Coefficient of determination",
      definition: "$r^2$ — the proportion of variation in $y$ explained by the linear model.",
    },
  ],
  concepts: [
    {
      id: "bank-u9-corr-coef",
      title: "Correlation coefficient",
      skill:
        "Compute r from raw data or summary statistics, interpret its strength/direction, and distinguish correlation from causation.",
      lesson: {
        sections: [
          {
            heading: "Interpreting r",
            body: "$|r|$ near 1 = strong, near 0 = weak; sign gives direction. $r=\\pm1$ means perfect linear fit.",
          },
          {
            heading: "Correlation vs causation",
            body: "A lurking variable or reverse causality can produce correlation without causation.",
          },
        ],
        keyFormulas: [
          {
            name: "Pearson r",
            statement: "$r=\\frac{\\sum(x-\\bar x)(y-\\bar y)}{\\sqrt{\\sum(x-\\bar x)^2\\sum(y-\\bar y)^2}}$.",
          },
        ],
        workedExample: {
          problem: "$S_{xy}=80$, $S_{xx}=50$, $S_{yy}=200$. Find $r$.",
          solution: "$r=\\frac{80}{\\sqrt{10000}}=0.8$.",
        },
      },
      questions: t20a,
    },
    {
      id: "bank-u9-reg-line",
      title: "Regression line y on x",
      skill:
        "Calculate the least-squares regression line from data or summary statistics and use it for interpolation and extrapolation.",
      lesson: {
        sections: [
          {
            heading: "Least squares",
            body: "$b=\\frac{S_{xy}}{S_{xx}}$, $a=\\bar y-b\\bar x$; the line always passes through $(\\bar x,\\bar y)$.",
          },
          {
            heading: "Interpolation vs extrapolation",
            body: "Predictions inside the data range are interpolations; outside it, extrapolation is unreliable.",
          },
        ],
        keyFormulas: [
          {
            name: "Regression line",
            statement: "$\\hat y=b_{yx}x+a$ where $b_{yx}=r\\frac{s_y}{s_x}$.",
          },
        ],
        workedExample: {
          problem: "$\\bar x=5$, $\\bar y=10$, $b=2$. Write the line.",
          solution: "$y=2x+0$ — it passes through $(5,10)$.",
        },
      },
      questions: [...t20b.slice(0, 23), ...t20c.slice(4)],
    },
    {
      id: "bank-u9-reg-two-lines",
      title: "Both regression lines",
      skill:
        "Relate the two regression lines through r², find means from their intersection, and recover standard deviations.",
      lesson: {
        sections: [
          {
            heading: "The two lines",
            body: "$y$ on $x$ has gradient $b_{yx}=r\\frac{s_y}{s_x}$; $x$ on $y$ has $b_{xy}=r\\frac{s_x}{s_y}$; they intersect at $(\\bar x,\\bar y)$.",
          },
          {
            heading: "Key identity",
            body: "$b_{yx}\\cdot b_{xy}=r^2$ — from this, $r$ and $\\sigma_y/\\sigma_x$ can be recovered.",
          },
        ],
        keyFormulas: [
          {
            name: "Gradient product",
            statement: "$b_{yx}b_{xy}=r^2$; $|b_{yx}|>|b_{xy}|$ when $|r|<1$ and $s_x<s_y$.",
          },
        ],
        workedExample: {
          problem: "$b_{yx}=1.6$, $b_{xy}=0.4$. Find $r$.",
          solution: "$r^2=0.64\\Rightarrow r=0.8$.",
        },
      },
      questions: [...t20b.slice(23), ...t20c.slice(0, 4)],
    },
  ],
};
