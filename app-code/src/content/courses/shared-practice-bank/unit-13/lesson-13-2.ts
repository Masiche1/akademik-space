import type { Lesson, Question } from "../../../types.ts";
import { ansQ } from "../unit-9/problib.ts";
const q = (id: string, stem: string, lines: [string, string, "M" | "A" | "R"][], finalAnswer: string, difficulty: "foundation" | "core" | "challenge" = "core"): Question => ansQ({ id: `bank-u13-normal-${id}`, difficulty, stem, lines: lines.map(([reasoning, working, markCode]) => ({ reasoning, working, markCode })), finalAnswer, principles: [{ kind: "formula", name: "Normal standardisation", statement: "$z=(x-\\mu)/\\sigma$ and $P(a<X<b)=\\Phi(z_b)-\\Phi(z_a)$." }], commonErrors: ["Using variance where a standard deviation is required.", "Using the lower tail when the question asks for an upper tail."] });
const questions: Question[] = [
  q("q1", "For standard normal $Z$, find $P(-1.2<Z<0.8)$ to 4 decimal places.", [["Subtract the lower-tail CDF from the upper boundary CDF.", "$\\Phi(0.8)-\\Phi(-1.2)$", "M"], ["Evaluate using normal tables or technology.", "$0.78814-0.11507=0.67307$", "A"]], "$0.6731$", "foundation"),
  q("q2", "Daily demand $X$ is $N(70,8^2)$. Find $P(X>82)$.", [["Standardise using the standard deviation.", "$z=(82-70)/8=1.5$", "M"], ["Use the upper tail.", "$P(Z>1.5)=1-0.9332=0.0668$", "A"]], "$0.0668$"),
  q("q3", "Exam scores follow $X\\sim N(70,5^2)$. Find $P(X<62.5)$.", [["Convert the boundary to a standard score.", "$z=(62.5-70)/5=-1.5$", "M"], ["Read the lower tail.", "$P(Z<-1.5)=0.0668$", "A"]], "$0.0668$"),
  q("q4", "A measurement is $X\\sim N(100,12^2)$. Find $P(88<X<112)$.", [["Standardise both endpoints.", "$z_1=-1$, $z_2=1$", "M"], ["Find the central probability.", "$P(-1<Z<1)=0.8413-0.1587=0.6826$", "A"]], "Approximately $0.6827$"),
  q("q5", "A normal variable has mean 100 and standard deviation 15. Find its 90th percentile.", [["Find the standard normal quantile.", "$z_{0.90}\\approx1.2816$", "M"], ["Transform to the original scale.", "$x=100+1.2816(15)=119.224$", "M"], ["Round the result.", "$x\\approx119.2$", "A"]], "Approximately $119.2$", "challenge"),
  q("q6", "A normal measurement has mean 50 and standard deviation 6. Find the value exceeded by only 5% of observations.", [["Only 5% above means the 95th percentile.", "$z_{0.95}\\approx1.645$", "M"], ["Use the inverse-normal transformation.", "$x=50+1.645(6)=59.87$", "M"], ["State the threshold.", "$x\\approx59.9$", "A"]], "Approximately $59.9$", "challenge"),
  q("q7", "A count $X\\sim B(80,0.3)$. Use a normal approximation with continuity correction to estimate $P(20\\le X\\le28)$.", [["Calculate mean and standard deviation; $np$ and $n(1-p)$ are adequate.", "$\\mu=24$, $\\sigma=\\sqrt{16.8}\\approx4.099$", "M"], ["Correct inclusive endpoints and standardise.", "$19.5<Y<28.5$; $z_1\\approx-1.098$, $z_2\\approx1.098$", "M"], ["Evaluate the central probability.", "$P(20\\le X\\le28)\\approx0.728$", "A"]], "Approximately $0.728$", "challenge"),
  q("q8", "Let $X\\sim N(50,10^2)$ and define $W=2X+5$. State the distribution of $W$ and find $P(W>125)$.", [["Linear transformations of a normal variable remain normal; transform mean and SD.", "$E(W)=105$, $\\sigma_W=20$, so $W\\sim N(105,20^2)$", "M"], ["Standardise the cutoff.", "$z=(125-105)/20=1$", "M"], ["Find the upper-tail probability.", "$P(W>125)=P(Z>1)=0.1587$", "A"]], "$W\\sim N(105,20^2)$; probability $0.1587$"),
];
export const lesson132: Lesson = {
  id: "bank-u13-normal", code: "13-2", title: "Normal Distributions and Approximations",
  goal: "I can standardise normal variables, use cumulative and inverse probabilities, and apply a justified continuity-corrected approximation.", standards: [],
  vocabulary: [
    { term: "standard score", definition: "The number of standard deviations from the mean: $z=(x-\\mu)/\\sigma$." },
    { term: "CDF", definition: "The cumulative distribution function gives $P(X\\le x)$." },
    { term: "quantile", definition: "A value below which a specified proportion of a distribution lies." },
    { term: "continuity correction", definition: "A half-unit adjustment translating discrete integer boundaries to a continuous normal scale." },
  ],
  concepts: [{ id: "bank-u13-normal-concept", title: "Normal probabilities and quantiles", skill: "Translate between raw values and standard scores, interpret tails, and select suitable normal approximations.",
    lesson: { sections: [
      { heading: "Standardising", body: "For $X\\sim N(\\mu,\\sigma^2)$, use $Z=(X-\\mu)/\\sigma\\sim N(0,1)$. The second parameter is variance; the standard deviation is its square root." },
      { heading: "CDF and inverse normal", body: "Use $P(a<X<b)=\\Phi(z_b)-\\Phi(z_a)$ and the complement for upper tails. For percentile $p$, find $z_p=\\Phi^{-1}(p)$ and then $x=\\mu+z_p\\sigma$." },
      { heading: "Approximating discrete counts", body: "For sufficiently large binomial counts, use a normal variable with the same mean and variance. Convert integer bounds to half-integer boundaries before evaluating the continuous probability." },
    ], keyFormulas: [
      { name: "Standardisation", statement: "$z=(x-\\mu)/\\sigma$" },
      { name: "Inverse normal", statement: "$x=\\mu+z_p\\sigma$" },
    ] }, questions }],
};