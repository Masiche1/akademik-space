import type { Lesson, Question } from "../../../types.ts";
import { ansQ } from "../unit-9/problib.ts";
const q = (id: string, stem: string, lines: [string, string, "M" | "A" | "R"][], finalAnswer: string, difficulty: "foundation" | "core" | "challenge" = "core"): Question => ansQ({ id: `bank-u13-binomial-${id}`, difficulty, stem, lines: lines.map(([reasoning, working, markCode]) => ({ reasoning, working, markCode })), finalAnswer, principles: [{ kind: "formula", name: "Binomial model", statement: "$P(X=k)=\\binom nkp^k(1-p)^{n-k}$; $E(X)=np$; $\\operatorname{Var}(X)=np(1-p)$." }], commonErrors: ["Confusing an exact probability with a cumulative probability.", "Omitting the continuity correction in a normal approximation."] });
const questions: Question[] = [
  q("q1", "A component fails a quality check with probability $0.2$, independently. For $X\\sim B(8,0.2)$, find $P(X=2)$.", [["Use the binomial mass for exactly two successes.", "$P(X=2)=\\binom82(0.2)^2(0.8)^6$", "M"], ["Evaluate and round.", "$P(X=2)=0.29360128\\approx0.2936$", "A"]], "$0.2936$", "foundation"),
  q("q2", "A fair die is rolled 6 times. Find the probability of at most 2 sixes.", [["Let $X$ count sixes; trials are independent with constant probability $1/6$.", "$X\\sim B(6,1/6)$", "M"], ["Add the masses from zero to two.", "$P(X\\le2)=\\sum_{k=0}^2\\binom6k(1/6)^k(5/6)^{6-k}$", "M"], ["Evaluate the CDF.", "$P(X\\le2)\\approx0.9377$", "A"]], "$0.9377$", "core"),
  q("q3", "A seed germinates with probability $0.7$, independently. For 10 seeds, find the probability that at least 8 germinate.", [["Model the count by a binomial variable.", "$X\\sim B(10,0.7)$", "M"], ["Sum the upper-tail masses (or use $1-P(X\\le7)$).", "$P(X\\ge8)=\\sum_{k=8}^{10}\\binom{10}{k}(0.7)^k(0.3)^{10-k}$", "M"], ["Evaluate the tail.", "$P(X\\ge8)=0.3827828\\approx0.3828$", "A"]], "$0.3828$", "core"),
  q("q4", "For $X\\sim B(20,0.3)$, calculate the mean and variance.", [["Use the binomial mean formula.", "$E(X)=np=20(0.3)=6$", "M"], ["Use the binomial variance formula.", "$\\operatorname{Var}(X)=np(1-p)=20(0.3)(0.7)=4.2$", "A"]], "$E(X)=6$, $\\operatorname{Var}(X)=4.2$", "foundation"),
  q("q5", "A binomial variable has 5 trials and $P(X=0)=0.32768$. Find $p$ and then $E(X)$.", [["Use $P(X=0)=(1-p)^5$ and recognize $0.32768=0.8^5$.", "$(1-p)^5=0.32768=0.8^5$", "M"], ["Solve for the success probability.", "$p=0.2$", "M"], ["Apply the mean formula.", "$E(X)=np=5(0.2)=1$", "A"]], "$p=0.2$, $E(X)=1$", "challenge"),
  q("q6", "Let $X\\sim B(10,0.4)$. Find $P(2\\le X\\le4)$.", [["Include exact counts 2, 3 and 4; use a range of masses or CDF difference.", "$P(X\\le4)-P(X\\le1)$", "M"], ["Evaluate the included masses.", "$0.120932352+0.214990848+0.250822656$", "M"], ["Add them.", "$P(2\\le X\\le4)=0.586745856\\approx0.5868$", "A"]], "$0.5868$"),
  q("q7", "A machine produces a defective item with probability $0.4$. For 100 independent items, use a normal approximation to estimate $P(X\\ge45)$.", [["Calculate mean and standard deviation; expected successes and failures are both sufficiently large.", "$\\mu=40$, $\\sigma=\\sqrt{100(0.4)(0.6)}=\\sqrt{24}\\approx4.899$", "M"], ["Apply the continuity correction and standardise.", "$P(X\\ge45)\\approx P(Y\\ge44.5)$; $z=(44.5-40)/\\sqrt{24}\\approx0.919$", "M"], ["Find the upper-tail probability.", "$P(Z\\ge0.919)\\approx0.179$", "A"]], "Approximately $0.179$", "challenge"),
  q("q8", "A basketball player makes a free throw with probability $0.6$. In 5 independent attempts, find (a) exactly 3 makes and (b) at most 3 makes. Explain the difference.", [["Model and find the exact-count probability.", "$X\\sim B(5,0.6)$; $P(X=3)=\\binom53(0.6)^3(0.4)^2=0.3456$", "M"], ["Use the complement for the cumulative probability.", "$P(X\\le3)=1-[P(X=4)+P(X=5)]=0.66304$", "M"], ["Distinguish a single probability mass from an accumulated range.", "$P(X=3)$ is exact; $P(X\\le3)$ sums outcomes 0,1,2,3.", "R"]], "(a) $0.3456$; (b) $0.66304$", "core"),
];
export const lesson131: Lesson = {
  id: "bank-u13-binomial", code: "13-1", title: "Binomial Models: Exact and Cumulative Probability",
  goal: "I can model repeated independent trials with a binomial distribution and calculate exact, cumulative and approximated probabilities.", standards: [],
  vocabulary: [
    { term: "binomial variable", definition: "A count of successes in a fixed number of independent trials with constant success probability." },
    { term: "probability mass", definition: "The probability of one exact discrete outcome, such as $P(X=k)$." },
    { term: "cumulative probability", definition: "A probability accumulated over a range, such as $P(X\\le k)$." },
    { term: "continuity correction", definition: "A half-unit boundary adjustment when approximating a discrete distribution by a continuous normal distribution." },
  ],
  concepts: [{ id: "bank-u13-binomial-concept", title: "Binomial probability and approximation", skill: "Check binomial assumptions, select PDF or CDF, and evaluate or approximate the required event.",
    lesson: { sections: [
      { heading: "When the binomial model applies", body: "There are a fixed number $n$ of trials; each has two outcomes, trials are independent, and success probability $p$ is constant. Then $X\\sim B(n,p)$." },
      { heading: "Exact versus cumulative", body: "Use $P(X=k)=\\binom nkp^k(1-p)^{n-k}$ for an exact count. For a range, add masses or use a cumulative distribution; $P(X\\ge k)=1-P(X\\le k-1)$." },
      { heading: "Mean, variance and approximation", body: "The mean and variance are $np$ and $np(1-p)$. For sufficiently large $np$ and $n(1-p)$, approximate by $N(np,np(1-p))$ (second parameter is variance), with continuity correction." },
    ], keyFormulas: [
      { name: "Binomial mass", statement: "$P(X=k)=\\binom nkp^k(1-p)^{n-k}$" },
      { name: "Mean and variance", statement: "$E(X)=np$, $\\operatorname{Var}(X)=np(1-p)$" },
    ] }, questions }],
};