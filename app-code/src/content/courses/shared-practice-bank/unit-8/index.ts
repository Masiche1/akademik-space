import type { Lesson, Unit, Question, VocabTerm } from "../../../types.ts";
import { lesson as u8Integers } from "./lesson-u8-integers.ts";
import { lesson as u8Decimals } from "./lesson-u8-decimals.ts";
import { lesson as u8Percent } from "./lesson-u8-percent.ts";
import { lesson as u8NumberTheory } from "./lesson-u8-number-theory.ts";
import { lesson as u8AdvancedPercent } from "./lesson-u8-advanced-percent.ts";
import { lesson as u8AlgebraicArea } from "./lesson-u8-algebraic-area.ts";
import { lesson as u8AdvancedSolids } from "./lesson-u8-advanced-solids.ts";
import { lesson as u8SurfaceVolumeRatio } from "./lesson-u8-surface-volume-ratio.ts";
import { lesson as u8SimplifyEquiv } from "./lesson-u8-simplify-equiv.ts";
import { lesson as u8Equiv } from "./lesson-u8-equiv.ts";
import { lesson as u8Equiv2 } from "./lesson-u8-equiv2.ts";
import { lesson as u8Add } from "./lesson-u8-add.ts";
import { lesson as u8Sub } from "./lesson-u8-sub.ts";
import { lesson as u8Mul } from "./lesson-u8-mul.ts";
import { lesson as u8Div } from "./lesson-u8-div.ts";
import { lesson as u8Bodmas } from "./lesson-u8-bodmas.ts";
import { lesson as u8Convert } from "./lesson-u8-convert.ts";
import { lesson as u8FracOf } from "./lesson-u8-fracof.ts";
import { lesson as u8DecBasics } from "./lesson-u8-dec-basics.ts";
import { lesson as u8DecAdd } from "./lesson-u8-dec-add.ts";
import { lesson as u8DecSub } from "./lesson-u8-dec-sub.ts";
import { lesson as u8DecMul } from "./lesson-u8-dec-mul.ts";
import { lesson as u8DecDiv } from "./lesson-u8-dec-div.ts";
import { lesson as u8FracDecDiv } from "./lesson-u8-frac-dec-div.ts";
import { lesson as u8FracDecMul } from "./lesson-u8-frac-dec-mul.ts";
import { lesson as u8DecMixed } from "./lesson-u8-dec-mixed.ts";
import { lesson as u8DecConvert } from "./lesson-u8-dec-convert.ts";
import { lesson as u8DecRecurring } from "./lesson-u8-dec-recurring.ts";
import { lesson as u8Area } from "./lesson-u8-area.ts";
import { lesson as u8Similarity } from "./lesson-u8-similarity.ts";
import { lesson as u8SurfaceArea } from "./lesson-u8-surface-area.ts";
import { lesson as u8Volume } from "./lesson-u8-volume.ts";

/**
 * Unit-8 lesson files are generated "drill" sets: a flat object of practice
 * questions rather than a full Lesson. This adapter wraps each drill in a
 * Lesson with a single concept so it can live in the course tree.
 */
type Drill = {
  id: string;
  unitId: string;
  title: string;
  description: string;
  questions: Question[];
};

type Meta = {
  code: string;
  goal: string;
  standards: string[];
  vocab: VocabTerm[];
  body: string;
};

const wrap = (d: Drill, meta: Meta): Lesson => ({
  id: `bank-${d.id}`,
  code: meta.code,
  title: d.title,
  goal: meta.goal,
  standards: meta.standards,
  vocabulary: meta.vocab,
  concepts: [
    {
      id: `bank-${d.id}-practice`,
      title: d.title,
      skill: d.description,
      lesson: {
        sections: [{ heading: d.title, body: meta.body }],
      },
      questions: d.questions,
    },
  ],
});

export const unit8: Unit = {
  id: "bank-u8",
  code: "8",
  title: "Numbers: Integers, Decimals, Fractions & Percentages",
  description:
    "Reusable practice sets covering integers, decimals, fractions, percentages and their conversions and operations, shared across relevant grades, levels and pathways.",
  lessons: [
    wrap(u8Integers, {
      code: "8-1",
      goal: "I CAN recognise, order and compare integers and add, subtract, multiply and divide positive and negative integers, including multi-step problems.",
      standards: ["6.NS.C.5", "6.NS.C.6", "7.NS.A.1", "7.NS.A.2"],
      vocab: [
        {
          term: "Integer",
          definition:
            "A whole number that is positive, negative or zero, with no fractional or decimal part.",
        },
        {
          term: "Absolute value",
          definition:
            "The distance of a number from zero on the number line, written |a|; always non-negative.",
        },
      ],
      body: "Integers extend the whole numbers to include negative values. This set covers recognising integers, ordering and comparing them on the number line, absolute value, the four operations with signed numbers, order of operations (BODMAS), and integer word problems such as temperature, altitude and money.",
    }),
    wrap(u8Decimals, {
      code: "8-2",
      goal: "I CAN use place value with decimals, add, subtract, multiply and divide decimals, round and estimate, and convert between decimals and fractions.",
      standards: ["6.NS.B.2", "6.NS.B.3", "7.NS.A.2"],
      vocab: [
        {
          term: "Place value",
          definition:
            "The value of a digit depends on its position: each place to the right of the decimal point is ten times smaller.",
        },
        {
          term: "Equivalent decimals",
          definition:
            "Decimals with the same value written with different numbers of decimal places, e.g. 0.5 = 0.50 = 0.500.",
        },
      ],
      body: "Decimals let us write parts of a whole precisely. This set covers reading and writing decimals in words and expanded form, place value of digits, ordering and equivalent decimals, column addition and subtraction, multiplication and division by scaling to whole numbers, order of operations, rounding and estimation, and decimal word problems.",
    }),
    wrap(u8Percent, {
      code: "8-3",
      goal: "I CAN find percentages of amounts, calculate percentage increase and decrease, work backwards from a percentage change, and handle successive percentage changes and profit and loss.",
      standards: ["6.RP.A.3", "6.RP.A.3c", "7.RP.A.3"],
      vocab: [
        {
          term: "Percentage",
          definition:
            "A ratio out of 100; x% means x per hundred, written as the decimal x/100.",
        },
        {
          term: "Percentage change",
          definition:
            "The change expressed as a percentage of the original amount: (new − original) ÷ original × 100.",
        },
      ],
      body: "Percentages are a way of comparing quantities per hundred. This set covers finding a percentage of an amount, expressing a part as a percentage of a whole, finding the whole from a percentage, percentage increase and decrease, reverse percentages, successive percentage changes, profit and loss, and applied word problems.",
    }),
    wrap(u8NumberTheory, {
      code: "8-3NT",
      goal: "I CAN apply divisibility, remainders, modular arithmetic, GCD, LCM and prime factorisation to solve integer problems.",
      standards: ["6.NS.B.4", "7.NS.A.2", "HSA-SSE.A.2"],
      vocab: [
        { term: "Congruence", definition: "Two integers are congruent modulo n when they leave the same remainder after division by n, written a ≡ b (mod n)." },
        { term: "Greatest common divisor", definition: "The largest positive integer that divides two or more integers exactly." },
        { term: "Least common multiple", definition: "The smallest positive common multiple of two or more integers." },
      ],
      body: "This advanced drill set develops the division algorithm, divisibility tests, modular residues, congruence calculation, greatest common divisor, least common multiple and prime-power factorisation.",
    }),
    wrap(u8AdvancedPercent, {
      code: "8-3AP",
      goal: "I CAN reverse percentage changes and solve proportion, mixture, compound percentage, compound interest and depreciation problems.",
      standards: ["7.RP.A.2", "7.RP.A.3", "HSA-CED.A.1"],
      vocab: [
        { term: "Reverse percentage", definition: "A calculation that finds the original amount by dividing the final amount by the appropriate percentage multiplier." },
        { term: "Proportional division", definition: "Sharing a quantity by ratio so that each share equals a common unit value multiplied by its ratio term." },
        { term: "Compound multiplier", definition: "The product of successive percentage multipliers applied to an original amount." },
      ],
      body: "This set applies one or more percentage multipliers, reverse reasoning, ratio shares, mixture and concentration equations, compound interest and depreciation to exam-style word problems.",
    }),
    wrap(u8AlgebraicArea, {
      code: "8-3AA",
      goal: "I CAN form, expand and solve algebraic area expressions and quadratic area equations, including constrained optimisation.",
      standards: ["7.G.B.6", "HSA-SSE.A.1", "HSA-SSE.A.2", "HSA-CED.A.1"],
      vocab: [
        { term: "Quadratic area equation", definition: "An equation formed by setting an area expression containing a squared variable equal to a known area." },
        { term: "Area identity", definition: "An algebraic expansion or factorisation that represents the area of a shape or compound shape." },
      ],
      body: "This set uses algebraic side lengths, difference and sum area identities, quadratic dimensions and completed-square or vertex reasoning for small area-optimisation problems.",
    }),
    wrap(u8Area, {
      code: "8-3A",
      goal: "I CAN calculate area for 2D shapes and compound figures and find missing dimensions.",
      standards: ["6.G.A.1", "7.G.B.6", "8.G.B.7"],
      vocab: [
        { term: "Area", definition: "The amount of surface enclosed by a 2D shape, measured in square units." },
        { term: "Perpendicular height", definition: "The shortest distance between a base and the opposite side or vertex, measured at right angles." },
      ],
      body: "This set covers area of rectangles, squares, triangles, parallelograms, trapezia, rhombuses and circles, together with missing dimensions and compound/removed shapes.",
    }),
    wrap(u8Similarity, {
      code: "8-3B",
      goal: "I CAN identify similar and congruent shapes and use scale factors and congruence criteria.",
      standards: ["8.G.A.2", "8.G.A.4", "HSG-SRT.A.2"],
      vocab: [
        { term: "Similarity", definition: "The property of shapes having equal corresponding angles and proportional corresponding sides." },
        { term: "Congruence", definition: "The property of shapes having the same size and shape." },
        { term: "Scale factor", definition: "The multiplier that relates corresponding lengths in similar shapes." },
      ],
      body: "This set covers similarity in 2D shapes, scale factors, missing corresponding sides, and SSS, SAS, RHS and AAA reasoning.",
    }),
    wrap(u8SurfaceArea, {
      code: "8-3C",
      goal: "I CAN express and simplify the surface area of algebraic 3D solids.",
      standards: ["7.G.B.6", "HSA-SSE.A.2", "HSA-SSE.B.3"],
      vocab: [
        { term: "Surface area", definition: "The sum of the areas of every face or curved surface of a solid." },
        { term: "Net", definition: "A 2D arrangement of faces that folds to make a 3D solid." },
      ],
      body: "This set expresses total or curved surface areas of cubes, cuboids, triangular prisms and cylinders using algebraic dimensions.",
    }),
    wrap(u8AdvancedSolids, {
      code: "8-3AS",
      goal: "I CAN calculate open, hollow and frustum surface areas and volumes and use similarity ratios for 3D solids.",
      standards: ["8.G.C.9", "HSG-GMD.A.1", "HSG-GMD.A.3", "HSG-MG.A.1"],
      vocab: [
        { term: "Frustum", definition: "The part of a cone or pyramid remaining after a smaller, similar solid is removed by a plane parallel to the base." },
        { term: "Open solid", definition: "A container or shell that has a missing face, most commonly a lid or top, and whose surface area excludes that face." },
        { term: "Similarity scale", definition: "For similar 3D solids, area scales by the square and volume scales by the cube of the linear scale factor." },
      ],
      body: "This set covers open cylinders and cuboids, hollow spheres, hemispheres, frustum surface-area and volume formulas, algebraic dimensions and area/volume similarity ratios.",
    }),
    wrap(u8Volume, {
      code: "8-3D",
      goal: "I CAN calculate and find unknown dimensions for volumes of 3D solids.",
      standards: ["8.G.C.9", "HSG-GMD.A.3", "7.G.B.6"],
      vocab: [
        { term: "Volume", definition: "The amount of space occupied by a 3D solid, measured in cubic units." },
        { term: "Cross-section", definition: "The 2D face exposed when a solid is sliced perpendicular to its length." },
      ],
      body: "This set covers cubes, cuboids, prisms, cylinders, cones, spheres, compound measures and percentage/scale-factor effects on volume.",
    }),
    wrap(u8SurfaceVolumeRatio, {
      code: "8-3SV",
      goal: "I CAN calculate and compare surface-area-to-volume ratios for cubes, cuboids, cylinders and spheres and solve optimization applications.",
      standards: ["7.G.B.6", "8.G.C.9", "HSG-GMD.A.3", "HSG-MG.A.1"],
      vocab: [
        { term: "Surface-area-to-volume ratio", definition: "The quotient surface area ÷ volume, commonly describing exchange surface available per unit of capacity or quantity." },
        { term: "Fixed-volume optimisation", definition: "Choosing dimensions subject to a constant volume so that surface area is minimized or another constrained quantity is optimized." },
      ],
      body: "This set calculates and simplifies surface/volume quotients for several solids, compares equal-volume designs, explains biological exchange applications and derives the equal-height-and-diameter cylinder optimum.",
    }),
    wrap(u8SimplifyEquiv, {
      code: "8-4",
      goal: "I CAN simplify fractions to their lowest terms and write equivalent fractions.",
      standards: ["4.NF.A.1", "4.NF.A.2", "5.NF.A.1"],
      vocab: [
        {
          term: "Equivalent fractions",
          definition:
            "Fractions that represent the same value, found by multiplying or dividing numerator and denominator by the same non-zero number.",
        },
        {
          term: "Simplest form",
          definition:
            "A fraction whose numerator and denominator have no common factor other than 1.",
        },
      ],
      body: "Simplifying and generating equivalent fractions underpins all fraction work. This drill covers finding the highest common factor, reducing fractions (including improper fractions and mixed numbers) and writing families of equivalent fractions.",
    }),
    wrap(u8Equiv, {
      code: "8-5",
      goal: "I CAN recognise, generate and compare equivalent fractions and order them.",
      standards: ["4.NF.A.2", "5.NF.A.1"],
      vocab: [
        {
          term: "Common denominator",
          definition:
            "A shared denominator used to rewrite fractions so they can be compared or added.",
        },
      ],
      body: "This drill practises recognising equivalent fractions, finding missing numerators and denominators, comparing fractions of different sizes, and ordering fractions from smallest to largest.",
    }),
    wrap(u8Equiv2, {
      code: "8-6",
      goal: "I CAN test whether fractions are equivalent and choose equivalent forms.",
      standards: ["4.NF.A.2", "5.NF.A.1"],
      vocab: [
        {
          term: "Cross-multiplication",
          definition:
            "A test for equivalent fractions: a/b = c/d exactly when a×d = c×b.",
        },
      ],
      body: "This drill focuses on deciding whether two fractions are equivalent (by cross-multiplication) and selecting all fractions equivalent to a given one.",
    }),
    wrap(u8Add, {
      code: "8-7",
      goal: "I CAN add fractions with the same and different denominators, including mixed numbers and chains of operations.",
      standards: [
        "4.NF.B.3",
        "4.NF.B.3a",
        "4.NF.B.3b",
        "4.NF.B.3c",
        "4.NF.B.3d",
      ],
      vocab: [
        {
          term: "Lowest common denominator",
          definition:
            "The smallest denominator that both fractions can be rewritten over before adding.",
        },
      ],
      body: "Adding fractions requires a common denominator. This drill covers same-denominator addition, unlike denominators, three or more fractions, mixed numbers and multi-step fraction sums, all in simplest form.",
    }),
    wrap(u8Sub, {
      code: "8-8",
      goal: "I CAN subtract fractions with the same and different denominators, including mixed numbers and chains.",
      standards: ["4.NF.B.3", "5.NF.A.1"],
      vocab: [
        {
          term: "Additive inverse",
          definition:
            "Subtracting a fraction is the same as adding its negative; the inverse of a/b is −a/b.",
        },
      ],
      body: "This drill covers subtracting fractions with equal and unlike denominators, borrowing across mixed numbers, mixed-number subtraction and multi-step fraction differences.",
    }),
    wrap(u8Mul, {
      code: "8-9",
      goal: "I CAN multiply fractions and mixed numbers, including cancelling before multiplying.",
      standards: [
        "4.NF.B.4",
        "4.NF.B.4a",
        "4.NF.B.4b",
        "4.NF.B.4c",
        "5.NF.B.4",
        "5.NF.B.6",
      ],
      vocab: [
        {
          term: "Reciprocal",
          definition:
            "The fraction obtained by swapping numerator and denominator; used when dividing fractions.",
        },
      ],
      body: "Multiplying fractions means multiplying numerators and denominators, then simplifying. This drill covers fraction × fraction, mixed numbers, cancelling common factors and multi-step products.",
    }),
    wrap(u8Div, {
      code: "8-10",
      goal: "I CAN divide fractions and mixed numbers by multiplying by the reciprocal.",
      standards: ["5.NF.B.3", "5.NF.B.3a", "5.NF.B.3b", "5.NF.B.7"],
      vocab: [
        {
          term: "Reciprocal",
          definition:
            "The fraction obtained by swapping numerator and denominator; division by a fraction is multiplication by its reciprocal.",
        },
      ],
      body: "Dividing by a fraction is the same as multiplying by its reciprocal. This drill covers fraction ÷ fraction, mixed numbers, whole-number divisors and multi-step quotients.",
    }),
    wrap(u8Bodmas, {
      code: "8-11",
      goal: "I CAN evaluate fraction expressions correctly using the order of operations.",
      standards: ["5.OA.A.1", "6.EE.A.1", "6.EE.A.2"],
      vocab: [
        {
          term: "Order of operations",
          definition:
            "Brackets first, then multiplication and division left to right, then addition and subtraction left to right (BODMAS/PEMDAS).",
        },
      ],
      body: "This drill mixes all four fraction operations in single expressions so that the order of operations is practised: brackets and nested brackets, multiplication/division before addition/subtraction, and mixed numbers throughout.",
    }),
    wrap(u8Convert, {
      code: "8-12",
      goal: "I CAN convert between fractions, decimals, percentages, improper fractions and mixed numbers, and compare and order them.",
      standards: ["4.NF.A.2", "4.NF.C.6", "6.RP.A.3", "6.RP.A.3c", "6.RP.A.3d"],
      vocab: [
        {
          term: "Improper fraction",
          definition:
            "A fraction whose numerator is greater than or equal to its denominator, e.g. 7/4.",
        },
        {
          term: "Mixed number",
          definition:
            "A whole number plus a proper fraction, e.g. 1¾, equivalent to an improper fraction.",
        },
      ],
      body: "Fractions, decimals and percentages are three names for the same kind of quantity. This set covers converting in every direction (including recurring decimals), improper ↔ mixed forms, simplifying, comparing, ordering, reciprocals and finding fractions of quantities.",
    }),
    wrap(u8FracOf, {
      code: "8-13",
      goal: "I CAN find a fraction of a quantity and find the original quantity from a known fraction of it.",
      standards: ["4.NF.B.4a", "4.NF.B.4c", "5.NF.B.5", "5.NF.B.6", "5.NF.B.7"],
      vocab: [
        {
          term: "Fraction of a quantity",
          definition:
            "The result of multiplying the quantity by the fraction, e.g. 3/4 of 60 = 45.",
        },
      ],
      body: "This drill practises finding a fraction of an amount (including money and measures) and reversing the process: given that a fraction of a quantity equals a value, find the whole quantity.",
    }),
    wrap(u8DecBasics, {
      code: "8-14",
      goal: "I CAN use decimal place value, write decimals in words and expanded form, order and compare decimals, and evaluate the four operations with decimals.",
      standards: ["5.NBT.A.3", "6.NS.B.2", "6.NS.B.3"],
      vocab: [
        {
          term: "Place value",
          definition:
            "The value of a digit depends on its position; each place right of the decimal point is ten times smaller.",
        },
        {
          term: "Expanded form",
          definition:
            "A number written as the sum of each digit times its place value, e.g. 9.063 = 9 + 0.06 + 0.003.",
        },
      ],
      body: "This drill covers decimal place value and notation — words, expanded form, digit values, ordering, equivalent decimals — plus the four basic operations and rounding and estimation.",
    }),
    wrap(u8DecAdd, {
      code: "8-15",
      goal: "I CAN add decimals accurately by lining up decimal points, including chains of three or more decimals and missing-number problems.",
      standards: ["5.NBT.B.7", "6.NS.B.3"],
      vocab: [
        {
          term: "Decimal places",
          definition:
            "The number of digits after the decimal point; addition requires the same number of places on each term.",
        },
      ],
      body: "Adding decimals is column addition with the decimal points aligned. This drill covers same and different decimal places, chains of addends, zero placeholders, missing addends, and decimals combined with fractions.",
    }),
    wrap(u8DecSub, {
      code: "8-16",
      goal: "I CAN subtract decimals accurately, including borrowing across zero placeholders and missing-number problems.",
      standards: ["5.NBT.B.7", "6.NS.B.3"],
      vocab: [
        {
          term: "Regrouping (borrowing)",
          definition:
            "Exchanging one unit of a higher place for ten of the next lower place when a digit is too small to subtract.",
        },
      ],
      body: "Subtracting decimals follows the same column method as whole numbers once the decimal points are aligned. This drill covers different decimal places, zero placeholders, chains, missing subtrahends and decimals combined with fractions.",
    }),
    wrap(u8DecMul, {
      code: "8-17",
      goal: "I CAN multiply decimals by multiplying as integers and placing the decimal point using the total number of decimal places.",
      standards: ["5.NBT.B.7", "6.NS.B.3"],
      vocab: [
        {
          term: "Decimal places rule",
          definition:
            "In a product, the number of decimal places equals the sum of the decimal places of the factors.",
        },
      ],
      body: "Multiplying decimals: ignore the points, multiply the integers, then count the total decimal places and place the point. This drill covers decimal × whole, decimal × decimal, powers of ten scaling, chains, missing factors and fractions.",
    }),
    wrap(u8DecDiv, {
      code: "8-18",
      goal: "I CAN divide decimals by whole numbers and by decimals, including division by 0.1, 0.01 and 0.001.",
      standards: ["5.NBT.B.7", "6.NS.B.3"],
      vocab: [
        {
          term: "Dividing by a decimal",
          definition:
            "Multiply both numbers by a power of 10 so the divisor becomes a whole number, then divide.",
        },
      ],
      body: "Dividing decimals: scale both numbers by the same power of 10 until the divisor is a whole number, or divide by 0.1/0.01/0.001 by multiplying by 10/100/1000. This drill covers all forms plus missing divisors and mixed operations.",
    }),
    wrap(u8FracDecDiv, {
      code: "8-19",
      goal: "I CAN divide fractions by decimals (and vice versa) by converting the decimal to a fraction and giving the answer as a decimal.",
      standards: ["5.NF.B.3", "6.NS.B.3", "7.NS.A.2"],
      vocab: [
        {
          term: "Fraction–decimal equivalence",
          definition:
            "Every terminating decimal is a fraction with a denominator that is a power of 10, e.g. 0.4 = 4/10 = 2/5.",
        },
      ],
      body: "Mixed fraction–decimal division: rewrite the decimal as a fraction, divide using the reciprocal, then convert back to a decimal. Includes improper fractions, mixed numbers, complex fractions and missing-number problems.",
    }),
    wrap(u8FracDecMul, {
      code: "8-20",
      goal: "I CAN multiply fractions by decimals and mixed numbers, giving answers as decimals.",
      standards: ["5.NF.B.4", "6.NS.B.3", "7.NS.A.2"],
      vocab: [
        {
          term: "Fraction–decimal equivalence",
          definition:
            "Every terminating decimal is a fraction with a denominator that is a power of 10.",
        },
      ],
      body: "Mixed fraction–decimal multiplication: convert the decimal to a fraction (or work with fraction arithmetic), multiply, and express the result as a decimal — including chains, missing factors and ordering tasks.",
    }),
    wrap(u8DecMixed, {
      code: "8-21",
      goal: "I CAN evaluate multi-step decimal expressions correctly using BODMAS, including brackets and missing numbers.",
      standards: ["5.OA.A.1", "6.EE.A.1", "6.EE.A.2"],
      vocab: [
        {
          term: "Order of operations (BODMAS)",
          definition:
            "Brackets first, then × and ÷ left to right, then + and − left to right.",
        },
      ],
      body: "Mixed decimal operations in every combination — addition with multiplication, subtraction with division, three-operation chains, brackets, nested brackets and missing values — all answered as decimals.",
    }),
    wrap(u8DecConvert, {
      code: "8-22",
      goal: "I CAN convert between decimals, fractions, percentages, mixed numbers and place-value units in both directions.",
      standards: ["4.NF.C.6", "5.NBT.A.3", "6.RP.A.3"],
      vocab: [
        {
          term: "Terminating decimal",
          definition:
            "A decimal that ends after a finite number of digits; its fraction denominator has only factors 2 and 5.",
        },
      ],
      body: "Conversion drill covering decimals ↔ fractions ↔ percentages, mixed numbers ↔ decimals, place-value unit conversions (tenths, hundredths, metric units) and conversion reasoning.",
    }),
    wrap(u8DecRecurring, {
      code: "8-23",
      goal: "I CAN recognise, write and convert recurring decimals to fractions using the algebraic shifting method.",
      standards: ["8.NS.A.1", "8.EE.A.3"],
      vocab: [
        {
          term: "Recurring (repeating) decimal",
          definition:
            "A decimal in which a block of digits repeats forever, written with a bar, e.g. 0.3̄ = 1/3.",
        },
      ],
      body: "Recurring decimals: identify terminating vs recurring, write recurring notation, convert pure and mixed recurring decimals to fractions (including the ×10^k shifting method), convert to percentages, and fractions to recurring decimals.",
    }),
  ],
};
