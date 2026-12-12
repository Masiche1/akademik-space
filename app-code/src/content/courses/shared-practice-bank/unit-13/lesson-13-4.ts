import type { Lesson, Question } from "../../../types.ts";
import { ansQ } from "../unit-9/problib.ts";
const q = (id: string, stem: string, lines: [string, string, "M" | "A" | "R"][], finalAnswer: string, difficulty: "foundation" | "core" | "challenge" = "core"): Question => ansQ({ id: `bank-u13-regression-${id}`, difficulty, stem, lines: lines.map(([reasoning, working, markCode]) => ({ reasoning, working, markCode })), finalAnswer, principles: [{ kind: "formula", name: "Correlation and regression", statement: "$r=S_{xy}/\\sqrt{S_{xx}S_{yy}}$; the regression line passes through $(\\bar x,\\bar y)$." }], commonErrors: ["Interpreting association as proof of causation.", "Extrapolating beyond the observed predictor range without qualification."] });
const questions: Question[] = [
  q("q1", "A dataset has Pearson's $r=-0.82$. Describe direction and strength and give one conclusion that cannot be made from $r$ alone.", [["The sign is negative; magnitude 0.82 indicates strong linear association.", "Strong negative linear correlation", "M"], ["Correlation describes association, not cause and effect.", "It does not establish that one variable causes the other.", "R"]], "Strong negative linear association; causation cannot be concluded.", "foundation"),
  q("q2", "For paired data, $S_{xx}=25$, $S_{yy}=100$ and $S_{xy}=40$. Calculate Pearson's correlation coefficient.", [["Use the product-moment formula.", "$r=S_{xy}/\\sqrt{S_{xx}S_{yy}}=40/\\sqrt{25(100)}$", "M"], ["Evaluate and check the coefficient is in $[-1,1]$.", "$r=40/50=0.8$", "A"]], "$r=0.8$"),
  q("q3", "A dataset has $r=0.6$, $s_x=4$ and $s_y=10$. Find the gradient of the regression line of $Y$ on $X$.", [["For regression of $Y$ on $X$, use $b_{yx}=r(s_y/s_x)$.", "$b_{yx}=0.6(10/4)$", "M"], ["Calculate the slope.", "$b_{yx}=1.5$", "A"]], "Gradient $1.5$"),
  q("q4", "A regression line of $Y$ on $X$ has gradient 1.5 and passes through $(\\bar x,\\bar y)=(8,25)$. Find its equation.", [["A least-squares line passes through the mean point.", "$25=1.5(8)+c$", "M"], ["Solve for the intercept and write the model.", "$c=13$, so $\\hat y=1.5x+13$", "A"]], "$\\hat y=1.5x+13$"),
  q("q5", "Using $\\hat y=1.5x+13$, estimate $y$ when $x=10$. If the observed $y$ is 30, find the residual.", [["Substitute the predictor value.", "$\\hat y=1.5(10)+13=28$", "M"], ["Residual is observed minus predicted.", "$e=y-\\hat y=30-28=2$", "A"]], "Prediction $28$; residual $2$"),
  q("q6", "For a dataset, $r=0.8$. Calculate the coefficient of determination and interpret it for a simple linear regression.", [["Square the correlation coefficient.", "$r^2=(0.8)^2=0.64$", "M"], ["Interpret the proportion of response variation accounted for by the linear model.", "About 64% of variation in $Y$ is accounted for by its linear relationship with $X$.", "R"]], "$r^2=0.64$; about 64% of variation is explained", "challenge"),
  q("q7", "The regression gradient of $Y$ on $X$ is 1.2 and that of $X$ on $Y$ is 0.3. Find $|r|$ and the sign of $r$.", [["The product of regression gradients equals $r^2$.", "$r^2=(1.2)(0.3)=0.36$", "M"], ["Take the magnitude and note both gradients are positive.", "$|r|=0.6$; therefore $r=0.6$", "A"]], "$|r|=0.6$; $r$ is positive", "challenge"),
  q("q8", "A model predicts household energy use from floor area. The estimate is made for a house much larger than any in the dataset. Explain the main concern and distinguish it from a correlation claim.", [["This is extrapolation outside the observed range, where the linear pattern may not continue.", "The prediction may be unreliable.", "R"], ["A strong association does not establish causation.", "Correlation alone does not prove floor area causes the change.", "R"]], "Extrapolation may be unreliable; correlation alone does not establish causation."),
];
export const lesson134: Lesson = {
  id: "bank-u13-regression", code: "13-4", title: "Correlation and Regression",
  goal: "I can quantify and interpret linear association, construct and use a regression line, and evaluate predictions responsibly.", standards: [],
  vocabulary: [
    { term: "Pearson correlation", definition: "A signed measure of the strength and direction of linear association, ranging from $-1$ to $1$." },
    { term: "regression line", definition: "A least-squares line used to estimate a response from a predictor." },
    { term: "residual", definition: "Observed response minus predicted response." },
    { term: "extrapolation", definition: "Prediction outside the range of predictor values represented in the data." },
  ],
  concepts: [{ id: "bank-u13-regression-concept", title: "Association, least squares and predictions", skill: "Calculate correlation and regression quantities and explain what they do—and do not—show.",
    lesson: { sections: [
      { heading: "Correlation", body: "Pearson's $r$ measures direction and strength of linear association and lies in $[-1,1]$. Correlation does not establish causation." },
      { heading: "Regression of $Y$ on $X$", body: "The gradient is $b_{yx}=r(s_y/s_x)$ and the line passes through $(\\bar x,\\bar y)$. A prediction is $\\hat y=a+bx$; residual is observed $y-\\hat y$." },
      { heading: "Fit and interpretation", body: "$r^2$ is the proportion of variation in $Y$ accounted for by a simple linear model. Check the data range and context; extrapolation can be unreliable." },
    ], keyFormulas: [
      { name: "Pearson coefficient", statement: "$r=S_{xy}/\\sqrt{S_{xx}S_{yy}}$" },
      { name: "Regression gradient", statement: "$b_{yx}=r(s_y/s_x)$" },
      { name: "Regression gradients", statement: "$b_{yx}b_{xy}=r^2$" },
    ] }, questions }],
};