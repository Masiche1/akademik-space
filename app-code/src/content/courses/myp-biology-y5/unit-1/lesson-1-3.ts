import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
} from "../figures.ts";

export const lesson13: Lesson = {
  id: "mypb5-u1-lesson-1-3",
  code: "1-3",
  title: "Genetic Engineering and Biotechnology",
  goal: "I CAN explain how restriction enzymes, ligase and vectors are used to produce recombinant DNA, and evaluate applications and risks of genetic engineering.",
  standards: [
    "Key concept: Form",
    "MYP Sciences: Living things",
    "Criterion D: Reflecting on the impacts of science",
  ],
  vocabulary: [
    {
      term: "Recombinant DNA",
      definition:
        "DNA containing genes from two or more different organisms, joined using restriction enzymes and ligase.",
    },
    {
      term: "Restriction enzyme",
      definition:
        "Bacterial enzyme that cuts DNA at specific base sequences, producing sticky or blunt ends.",
    },
    {
      term: "DNA ligase",
      definition:
        "Enzyme that joins DNA fragments together by forming phosphodiester bonds, sealing nicks in the backbone.",
    },
    {
      term: "Vector",
      definition:
        "Carrier molecule (e.g. plasmid, bacteriophage) that delivers foreign DNA into a host cell.",
    },
    {
      term: "Plasmid",
      definition:
        "Small circular DNA molecule in bacteria, often carrying antibiotic-resistance genes used as cloning vectors.",
    },
    {
      term: "Gene cloning",
      definition:
        "Making many identical copies of a gene or the protein it codes for using a host organism.",
    },
  ],
  concepts: [
    {
      id: "mypb5-u1-ge-techniques",
      title: "Making recombinant DNA",
      skill:
        "Describe the steps of genetic engineering and explain how transformed host cells express foreign genes.",
      lesson: {
        sections: [
          {
            heading: "Cutting and joining",
            figure: processFigure(
              [
                {
                  title: "Extract",
                  subtitle: "Cut the desired gene from donor DNA",
                  icon: "dna",
                },
                {
                  title: "Cut",
                  subtitle: "Restriction enzyme makes sticky ends",
                  icon: "zap",
                },
                {
                  title: "Ligate",
                  subtitle: "DNA ligase seals the gene into the plasmid",
                  icon: "git-branch",
                },
              ],
              { caption: "Making recombinant DNA" },
            ),
            body: "**Restriction enzymes** recognise and cut DNA at specific sequences, leaving **sticky ends** that can pair with complementary ends. The desired gene (e.g. human insulin) is cut from donor DNA and inserted into a **vector** such as a bacterial **plasmid**. **DNA ligase** seals the sugar-phosphate bonds, producing **recombinant DNA**.",
          },
          {
            heading: "Transformation and expression",
            figure: processFigure(
              [
                {
                  title: "Transform",
                  subtitle: "Plasmid enters host bacteria",
                  icon: "dna",
                },
                {
                  title: "Select",
                  subtitle: "Antibiotic agar keeps only transformants",
                  icon: "flask",
                },
                {
                  title: "Express",
                  subtitle: "Foreign gene makes human protein",
                  icon: "check-circle",
                },
              ],
              { caption: "Producing a foreign protein in bacteria" },
            ),
            body: "The recombinant plasmid is introduced into host bacteria by **transformation** (heat shock or electroporation). Bacteria carrying plasmids with **antibiotic-resistance marker genes** are selected on antibiotic agar. Inside the cell, the foreign gene is transcribed and translated, producing the human protein — insulin, growth hormone or vaccines.",
          },
          {
            heading: "Other techniques",
            figure: compareTables(
              {
                title: "PCR",
                columns: ["Purpose", "How it works"],
                rows: [
                  [
                    "Amplify a DNA sequence",
                    "Denature → anneal → extend, repeated ~30 times",
                  ],
                ],
              },
              {
                title: "Gel electrophoresis",
                columns: ["Purpose", "How it works"],
                rows: [
                  [
                    "Separate DNA by size",
                    "Electric field pulls fragments; small ones move furthest",
                  ],
                ],
              },
              { caption: "Two core biotechnology techniques" },
            ),
            body: "**Polymerase chain reaction (PCR)** amplifies a specific DNA sequence billions of times using heat-stable Taq polymerase — essential for DNA fingerprinting and diagnostics. **Gel electrophoresis** separates DNA fragments by size using an electric field, used to analyse PCR products and forensic samples.",
          },
        ],
        keyFormulas: [
          {
            name: "Recombinant DNA",
            statement:
              "Restriction cut + ligase seal + vector delivery = recombinant plasmid",
          },
          {
            name: "Selection",
            statement:
              "Antibiotic resistance marker identifies transformed bacteria",
          },
          {
            name: "PCR cycle",
            statement: "Denature → anneal primers → extend (repeat ~30 times)",
          },
        ],
        workedExample: {
          figure: processFigure(
            [
              { title: "Gene", subtitle: "Human insulin gene or cDNA", icon: "dna" },
              { title: "Vector", subtitle: "Cut and ligate into a plasmid", icon: "git-branch" },
              { title: "Host", subtitle: "Transform bacteria; select on agar", icon: "flask" },
              { title: "Harvest", subtitle: "Collect insulin from culture", icon: "check-circle" },
            ],
            { caption: "Engineering bacteria to produce insulin" },
          ),
          problem: "Outline the steps to make bacteria produce human insulin.",
          solution:
            "Extract insulin gene (or make cDNA), cut with a restriction enzyme, ligate into a plasmid vector with a resistance marker, transform bacteria, select on antibiotic agar, and harvest insulin from the culture.",
        },
      },
      questions: [
        {
          id: "mypb5-u1-ge-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which enzyme joins the insulin gene into a plasmid vector?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "DNA ligase" },
              { id: "b", text: "RNA polymerase" },
              { id: "c", text: "Restriction enzyme" },
              { id: "d", text: "DNA polymerase" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "DNA ligase",
                statement:
                  "Seals DNA fragments by forming phosphodiester bonds between sugar-phosphate backbones.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ligase joins the cut ends; restriction enzymes only cut.",
                working: "\\text{ligase joins}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** DNA ligase",
            commonErrors: [
              "Confusing ligase (joins) with restriction enzyme (cuts).",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypb5-u1-ge-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the purpose of including an antibiotic-resistance gene on the plasmid vector?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "To make the bacteria resistant to human disease",
              },
              {
                id: "b",
                text: "To identify and select bacteria that have taken up the recombinant plasmid",
              },
              { id: "c", text: "To cut the plasmid DNA into fragments" },
              { id: "d", text: "To increase the rate of insulin production" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Selectable marker",
                statement:
                  "Antibiotic-resistance genes allow only transformed bacteria to grow on antibiotic medium.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only bacteria containing the plasmid survive on antibiotic agar.",
                working: "\\text{selection}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This identifies transformants carrying the recombinant DNA.",
                working: "\\text{identify transformants}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "To identify and select bacteria that have taken up the recombinant plasmid",
            commonErrors: [
              "Thinking the marker produces more insulin — it is a selection tool only.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u1-ge-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "In gel electrophoresis, a sample of DNA fragments is loaded into a gel and an electric current is applied. Which fragments move furthest toward the positive electrode?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All fragments move the same distance" },
              { id: "b", text: "Only positively charged fragments" },
              { id: "c", text: "The smallest fragments" },
              { id: "d", text: "The largest fragments" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gel electrophoresis",
                statement:
                  "DNA is negatively charged; smaller fragments migrate faster through the gel toward the anode.",
              },
            ],
            steps: [
              {
                reasoning: "DNA migrates toward the positive electrode.",
                working: "\\to\\text{ anode}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Smaller fragments pass through the gel pores more easily.",
                working: "\\text{size separation}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore the smallest fragments travel furthest.",
                working: "\\text{smallest furthest}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "The smallest fragments",
            commonErrors: [
              "Choosing largest — large fragments are retarded by the gel matrix.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u1-ge-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A pharmaceutical company proposes growing GM bacteria in fermenters to produce insulin, replacing insulin extracted from pigs and cows.",
          parts: [
            {
              label: "a",
              prompt:
                "Outline the steps a scientist would follow to insert the human insulin gene into a bacterial plasmid.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe how you would confirm that a transformed bacterial colony is producing insulin.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Design a valid experiment to compare insulin yield from the GM bacteria and from a control culture.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate one social benefit and one environmental risk of large-scale production of GM bacteria.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Recombinant DNA technology",
                statement:
                  "Restriction enzymes cut, ligase joins, vectors deliver, hosts express.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Cut insulin gene and plasmid with the same restriction enzyme, then ligate the gene into the plasmid.",
                working: "\\text{cut + ligate}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Transform bacteria and select transformants using the antibiotic marker.",
                working: "\\text{transform + select}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Test culture medium with an insulin-specific antibody (ELISA) or measure protein bands on a gel.",
                working: "\\text{ELISA/antibody}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Compare against untransformed control to confirm insulin is produced.",
                working: "\\text{vs control}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Grow transformed and untransformed bacteria in identical fermenter conditions with controlled variables.",
                working: "\\text{controlled conditions}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Measure insulin concentration over time and compare means; repeat for reliability.",
                working: "\\text{replicates}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Benefit: cheaper, purer, scalable insulin supply; risk: escape of GMOs or transfer of resistance genes to environmental bacteria.",
                working: "\\text{benefit vs risk}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Balanced evaluation acknowledging both sides.",
                working: "\\text{evaluation}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) restriction cut, ligate into plasmid, transform, select; (b) insulin antibody test vs control; (c) identical controlled fermenters, measure yields with replicates; (d) cheap pure insulin vs gene transfer/ecosystem risks",
            commonErrors: [
              "In (c), changing more than one variable between the two cultures.",
            ],
            examinerNote:
              "M1 A1 for (a), M1 A1 for (b), M1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u1-ge-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A linear DNA molecule is cut into 3 fragments. How many cut sites are required?",
          response: {
            type: "numeric",
            parts: [{ label: "Cut sites", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Restriction digestion",
                statement:
                  "For linear DNA, the number of fragments equals the number of cut sites plus one.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Three fragments require two cuts because each additional cut adds one fragment.",
                working: "3-1=2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 cut sites",
          },
        },
        {
          id: "mypb5-u1-ge-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A PCR reaction starts with 2 DNA templates and completes 3 cycles. Calculate the final number of DNA copies and the number of newly synthesised copies.",
          response: {
            type: "numeric",
            parts: [
              { label: "Final copies", answer: 16 },
              { label: "Newly synthesised copies", answer: 14 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "PCR amplification",
                statement:
                  "Each cycle approximately doubles the number of target DNA molecules.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Three cycles multiply the starting amount by $2^3=8$.",
                working: "2\\times2^3=16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The original two templates are not newly synthesised, so new copies = $16-2=14$.",
                working: "16-2=14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "16 final copies and 14 newly synthesised copies",
          },
        },
        {
          id: "mypb5-u1-ge-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Scientists insert a human insulin gene into a bacterial plasmid.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe how restriction enzymes and DNA ligase produce recombinant DNA.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain how antibiotic selection identifies bacteria containing the plasmid.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Recombinant DNA",
                statement:
                  "A foreign gene is cut, ligated into a vector and introduced into host cells.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Restriction enzymes cut the insulin gene and plasmid at compatible sticky ends.",
                working: "restriction\\text{ cut}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "DNA ligase seals the gene into the plasmid to form recombinant DNA.",
                working: "ligase\\text{ joins}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The plasmid carries an antibiotic-resistance marker gene.",
                working: "marker\\text{ gene}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Only transformed bacteria survive on antibiotic agar, so colonies can be selected.",
                working: "selection\\text{ on agar}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Restriction enzymes cut compatible ends and ligase joins the gene into the plasmid; antibiotic resistance selects transformed bacteria.",
          },
        },
        {
          id: "mypb5-u1-ge-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A circular plasmid is cut by a restriction enzyme at 3 sites. Calculate the number of DNA fragments and the total number of cut ends produced.",
          response: {
            type: "numeric",
            parts: [
              { label: "Fragments", answer: 3 },
              { label: "Cut ends", answer: 6 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Restriction digestion",
                statement:
                  "Each cut creates two ends; a circular plasmid cut n times yields n fragments.",
              },
            ],
            steps: [
              {
                reasoning: "Three cuts in a circle produce three fragments.",
                working: "3\\text{ fragments}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each cut has two ends, giving $3\\times2=6$ ends.",
                working: "3\\times2=6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3 fragments and 6 cut ends",
          },
        },
        {
          id: "mypb5-u1-ge-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which enzyme seals nicks in the sugar-phosphate backbone after a gene is inserted?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "DNA ligase" },
              { id: "b", text: "DNA polymerase" },
              { id: "c", text: "Restriction enzyme" },
              { id: "d", text: "Lipase" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "DNA ligase",
                statement:
                  "DNA ligase joins DNA fragments by forming phosphodiester bonds.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ligase seals the recombinant plasmid after insertion.",
                working: "ligase\\text{ seals}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** DNA ligase",
          },
        },
        {
          id: "mypb5-u1-ge-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Gel electrophoresis separates PCR products of 200 bp, 350 bp and 600 bp. Calculate the total length of all fragments and the number of bands expected.",
          figure: acctTable(
            ["Band", "1", "2", "3"],
            [["Size (bp)", "200", "350", "600"]],
            { caption: "PCR products separated on a gel" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Total bases", answer: 1150 },
              { label: "Bands", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Gel electrophoresis",
                statement:
                  "DNA fragments separate by size, producing one band per fragment length.",
              },
            ],
            steps: [
              {
                reasoning: "Add the fragment sizes: $200+350+600=1150$ bp.",
                working: "200+350+600=1150",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Three different fragment sizes give three bands.",
                working: "3\\text{ bands}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1150 bp total and 3 bands",
          },
        },
        {
          id: "mypb5-u1-ge-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "A recombinant plasmid is introduced into bacteria by transformation.",
          parts: [
            {
              label: "a",
              prompt: "Explain what transformation means in this context.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "State how you would confirm that bacteria are producing the foreign protein.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Transformation",
                statement:
                  "Transformation is the uptake of foreign DNA by host cells.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The recombinant plasmid enters bacterial cells, often after heat shock or electroporation.",
                working: "plasmid\\to bacteria",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Inside the cell the foreign gene can be transcribed and translated.",
                working: "gene\\to protein",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Use an antibody or assay specific to the protein, such as an ELISA for insulin.",
                working: "antibody\\text{ test}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Compare transformed bacteria with an untransformed control under the same conditions.",
                working: "control\\text{ culture}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Transformation is uptake of recombinant plasmid DNA; confirm protein production with a specific antibody test and a control.",
          },
        },
        {
          id: "mypb5-u1-ge-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why is a plasmid a useful vector for genetic engineering?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It is a small circular DNA molecule that can carry foreign genes",
              },
              { id: "b", text: "It prevents gene expression" },
              { id: "c", text: "It contains only human DNA" },
              { id: "d", text: "It cannot enter bacterial cells" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Vector",
                statement:
                  "A vector carries foreign DNA into a host cell; plasmids are common bacterial vectors.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Plasmids can be cut, ligated and replicated inside bacteria.",
                working: "plasmid\\text{ vector}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** It is a small circular DNA molecule that can carry foreign genes",
          },
        },
        {
          id: "mypb5-u1-ge-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A linear DNA fragment is cut by a restriction enzyme at 2 sites. Calculate the number of fragments produced and the number of cuts made.",
          response: {
            type: "numeric",
            parts: [
              { label: "Fragments", answer: 3 },
              { label: "Cuts", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Linear digestion",
                statement:
                  "A linear DNA molecule cut n times produces n+1 fragments.",
              },
            ],
            steps: [
              {
                reasoning:
                  "For linear DNA, cuts = fragments - 1, so 2 cuts give 3 fragments.",
                working: "2+1=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The enzyme was used at two recognition sites.",
                working: "2\\text{ cuts}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3 fragments from 2 cuts",
          },
        },
        {
          id: "mypb5-u1-ge-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does gel electrophoresis separate?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Proteins by colour only" },
              { id: "b", text: "Lipids by smell" },
              { id: "c", text: "Cells by age" },
              {
                id: "d",
                text: "DNA fragments by size using an electric field",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Gel electrophoresis",
                statement:
                  "An electric field moves negatively charged DNA through a gel, separating fragments by size.",
              },
            ],
            steps: [
              {
                reasoning: "Smaller fragments travel farther, producing bands.",
                working: "size\\text{ separation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** DNA fragments by size using an electric field",
          },
        },
        {
          id: "mypb5-u1-ge-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which feature allows transformed bacteria to be selected on agar containing an antibiotic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A flagellum" },
              {
                id: "b",
                text: "A gene for antibiotic resistance on the plasmid",
              },
              { id: "c", text: "A capsule" },
              { id: "d", text: "A larger cell wall" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Selectable marker",
                statement:
                  "Antibiotic-resistance genes on vectors allow selection of transformed cells.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only bacteria carrying the resistance gene survive the antibiotic.",
                working: "marker\\text{ selection}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** A gene for antibiotic resistance on the plasmid",
          },
        },
        {
          id: "mypb5-u1-ge-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why is cDNA often used instead of a human gene containing introns for bacterial expression?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "cDNA is made from spliced mRNA and lacks introns that bacteria cannot remove",
              },
              { id: "b", text: "cDNA contains introns" },
              { id: "c", text: "cDNA is larger than genomic DNA" },
              { id: "d", text: "cDNA cannot be translated" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "cDNA",
                statement:
                  "cDNA is reverse-transcribed from mature mRNA and excludes introns.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Bacteria lack the splicing machinery needed to remove introns.",
                working: "no\\text{ introns}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** cDNA is made from spliced mRNA and lacks introns that bacteria cannot remove",
          },
        },
      ],
    },
    {
      id: "mypb5-u1-biotech-apps",
      title: "Applications and implications of biotechnology",
      skill:
        "Evaluate uses of genetic engineering in medicine, agriculture and forensics, and discuss ethical and environmental concerns.",
      lesson: {
        sections: [
          {
            heading: "Medical applications",
            figure: acctTable(
              ["Application", "How biotechnology helps"],
              [
                ["Insulin & growth hormone", "Produced by GM bacteria"],
                ["Gene therapy", "Functional gene inserted to treat disorders"],
                ["mRNA vaccines", "Cells make viral antigens, no live virus"],
                ["DNA fingerprinting", "PCR + electrophoresis identifies people"],
              ],
              { caption: "Medical uses of biotechnology" },
            ),
            body: "GM bacteria produce **insulin** and **human growth hormone**. **Gene therapy** inserts functional genes to treat disorders such as severe combined immunodeficiency (SCID). **mRNA vaccines** deliver instructions for cells to make viral antigens, triggering immunity without using the live virus. **DNA fingerprinting** (PCR + gel electrophoresis) identifies individuals in forensics and paternity cases.",
          },
          {
            heading: "Agricultural applications",
            figure: compareTables(
              {
                title: "Bt cotton",
                columns: ["Trait", "Benefit"],
                rows: [["Insecticidal protein", "Less pesticide spraying"]],
              },
              {
                title: "Golden rice",
                columns: ["Trait", "Benefit"],
                rows: [["Beta-carotene in grain", "Prevents vitamin A deficiency"]],
              },
              { caption: "Two GM crop examples" },
            ),
            body: "GM crops such as **Bt cotton** produce insecticidal proteins, reducing pesticide use; **golden rice** is engineered with beta-carotene to prevent vitamin A deficiency. Marker-assisted selection speeds up breeding for disease resistance and yield in livestock and crops.",
          },
          {
            heading: "Risks and ethics",
            figure: acctTable(
              ["Risk category", "Example concern"],
              [
                ["Health", "Allergenicity of novel proteins"],
                ["Environmental", "Gene flow to wild relatives; biodiversity loss"],
                ["Social/ethical", "Unequal access to benefits between countries"],
              ],
              { caption: "Risk categories for GM technology" },
            ),
            body: "Concerns include **allergenicity** of novel proteins, **gene flow** from GM crops to wild relatives, **loss of biodiversity**, antibiotic-resistance marker spread, and unequal access to biotechnology benefits between rich and poor countries. Regulation, labelling and containment are used to manage these risks.",
          },
        ],
        keyFormulas: [
          {
            name: "Applications",
            statement:
              "Insulin, growth hormone, gene therapy, vaccines, DNA fingerprinting, GM crops",
          },
          {
            name: "DNA fingerprint",
            statement: "PCR amplify → electrophoresis → compare band patterns",
          },
          {
            name: "Risk categories",
            statement: "Health, environmental, social/ethical",
          },
        ],
        workedExample: {
          figure: compareTables(
            {
              title: "Benefit",
              columns: ["Aspect", "Effect"],
              rows: [["Insect resistance", "Fewer sprays; lower costs"]],
            },
            {
              title: "Risk",
              columns: ["Aspect", "Effect"],
              rows: [["Gene flow", "Transgenes may spread to wild cotton"]],
            },
            { caption: "Weighing Bt cotton for a farmer" },
          ),
          problem:
            "A farmer asks whether to plant GM Bt cotton. Give one benefit and one risk.",
          solution:
            "Benefit: built-in insect resistance reduces pesticide spraying and costs. Risk: genes could spread to wild cotton relatives, potentially affecting biodiversity or creating resistant pests.",
        },
      },
      questions: [
        {
          id: "mypb5-u1-biotech-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which technique is used to produce many copies of a specific DNA sequence for forensic analysis?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Restriction digestion alone" },
              { id: "b", text: "Polymerase chain reaction (PCR)" },
              { id: "c", text: "Gel electrophoresis alone" },
              { id: "d", text: "Translation" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "PCR",
                statement:
                  "Amplifies a target DNA sequence exponentially using primers and Taq polymerase.",
              },
            ],
            steps: [
              {
                reasoning:
                  "PCR makes billions of copies of a defined sequence.",
                working: "\\text{PCR amplification}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** PCR",
            commonErrors: [
              "Choosing gel electrophoresis — it separates fragments but does not amplify DNA.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypb5-u1-biotech-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the main advantage of producing insulin in GM bacteria rather than extracting it from animals?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Bacterial insulin is chemically different from human insulin",
              },
              { id: "b", text: "It avoids all ethical concerns" },
              {
                id: "c",
                text: "It is cheaper, faster to scale up and produces a pure human protein",
              },
              { id: "d", text: "It requires no quality control" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Recombinant insulin",
                statement:
                  "Human gene in bacteria yields authentic human insulin at low cost and high purity.",
              },
            ],
            steps: [
              {
                reasoning: "Fermenter production is scalable and inexpensive.",
                working: "\\text{cheap, scalable}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The product is pure human insulin, avoiding animal impurities and religious objections.",
                working: "\\text{pure human protein}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It is cheaper, faster to scale up and produces a pure human protein",
            commonErrors: [
              "Claiming bacterial insulin differs chemically — it is identical human insulin.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u1-biotech-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Golden rice has been engineered to produce beta-carotene in its grains. Evaluate one benefit and one concern of growing it in a developing country.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Benefit: removes need for fertiliser; concern: it cannot be eaten",
              },
              {
                id: "b",
                text: "Benefit: increases protein content; concern: it always fails in the field",
              },
              {
                id: "c",
                text: "Benefit: prevents vitamin A deficiency; concern: seed patents may make farmers dependent on companies",
              },
              {
                id: "d",
                text: "Benefit: cures malaria; concern: it harms soil permanently",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "GM crop evaluation",
                statement:
                  "Assess nutritional benefit against economic, environmental and social concerns.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Beta-carotene is converted to vitamin A, addressing deficiency-related blindness.",
                working: "\\text{vitamin A}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Seed ownership/patent issues can create dependency on suppliers.",
                working: "\\text{seed patents}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Choose the option giving one genuine benefit and one genuine concern.",
                working: "\\text{balanced}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Benefit: prevents vitamin A deficiency; concern: seed patents may make farmers dependent on companies",
            commonErrors: [
              "Selecting options with invented benefits rather than the documented vitamin A advantage.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u1-biotech-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A country is deciding whether to approve the commercial growing of GM maize engineered to resist a devastating pest.",
          parts: [
            {
              label: "a",
              prompt:
                "State a hypothesis a scientist could test before approving the crop.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Identify two variables that should be controlled in a field trial comparing GM and non-GM maize.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe one piece of evidence that would support approval of the GM maize.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate the decision from environmental, economic and social perspectives.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Risk assessment",
                statement:
                  "Evidence from controlled trials plus multi-perspective evaluation guides GM crop decisions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Testable prediction, e.g. 'GM maize will show lower pest damage and higher yield than non-GM maize under the same conditions.'",
                working: "\\text{testable hypothesis}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "a",
                reasoning: "Hypothesis includes a measurable outcome.",
                working: "\\text{measurable}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Controlled variables: soil type, water, fertiliser, planting density, climate/season.",
                working: "\\text{controlled vars}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Two or more valid variables identified.",
                working: "\\text{2+ variables}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Evidence: multi-season field data showing equal or better yield, no toxin/allergen effects, and no gene flow to wild relatives.",
                working: "\\text{field trial data}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evidence must relate directly to the hypothesis.",
                working: "\\text{relevant evidence}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Environmental: reduced pesticide use vs gene-flow/biodiversity risks; economic: yield vs seed costs; social: farmer choice and food security.",
                working: "\\text{multi-perspective}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Balanced judgement weighing benefits against risks.",
                working: "\\text{judgement}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) hypothesis predicting pest resistance/yield; (b) soil, water, fertiliser, density controlled; (c) multi-season yield and safety data; (d) weigh reduced pesticides and yield against gene-flow, cost and equity concerns",
            commonErrors: [
              "In (b), treating pest damage as a controlled variable — it is the measured outcome.",
            ],
            examinerNote:
              "R1 A1 for (a), M1 A1 for (b), M1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u1-biotech-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many medical biotechnology applications are named in the lesson?",
          response: {
            type: "numeric",
            parts: [{ label: "Medical applications", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Medical biotechnology",
                statement:
                  "Medical applications include insulin, growth hormone, gene therapy, mRNA vaccines and DNA fingerprinting.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Insulin, growth hormone, gene therapy, mRNA vaccines and DNA fingerprinting give five applications.",
                working: "5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "5 applications",
          },
        },
        {
          id: "mypb5-u1-biotech-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Two DNA fingerprints each have 10 bands, and 7 bands are shared. Calculate the percentage of shared bands and the number of non-shared bands per sample.",
          response: {
            type: "numeric",
            parts: [
              { label: "Shared percentage", answer: 70 },
              { label: "Non-shared bands", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage match",
                statement:
                  "Percentage shared = shared bands / total bands × 100.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Seven of ten bands match, giving $7/10\\times100=70\\%$.",
                working: "7/10=0.70",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each sample has $10-7=3$ bands not shared.",
                working: "10-7=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "70% shared and 3 non-shared bands per sample",
          },
        },
        {
          id: "mypb5-u1-biotech-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "GM bacteria are used to produce human insulin for diabetic patients.",
          parts: [
            {
              label: "a",
              prompt: "Give two benefits of producing insulin in bacteria.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Give one health or environmental risk and explain how it could be managed.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Biotechnology evaluation",
                statement:
                  "Applications must be weighed against health, environmental and social risks.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Benefits include rapid, large-scale production and lower cost than extracting insulin from animals.",
                working: "cheap\\text{ and scalable}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The product can be pure human insulin, reducing allergic reactions to animal insulin.",
                working: "pure\\text{ human protein}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "A valid risk is gene transfer to other bacteria, allergenicity, or loss of access for poorer communities.",
                working: "risk\\text{ identified}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Management may include containment, removal of resistance markers, testing purity and regulation.",
                working: "containment\\text{ and regulation}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Benefits: cheap scalable pure insulin; risk: gene transfer/allergenicity/equity, managed by containment, testing and regulation.",
          },
        },
        {
          id: "mypb5-u1-biotech-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Each of 500 engineered bacteria produces 0.2 units of insulin. Calculate the total insulin produced and the number of bacteria needed for 1 unit.",
          figure: acctTable(
            ["Parameter", "Value"],
            [
              ["Bacteria in culture", "500"],
              ["Insulin per bacterium", "0.2 units"],
            ],
            { caption: "Insulin production data" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Total units", answer: 100 },
              { label: "Bacteria per unit", answer: 5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Yield calculation",
                statement:
                  "Total yield = number of producers × yield per producer.",
              },
            ],
            steps: [
              {
                reasoning: "Total insulin = $500\\times0.2=100$ units.",
                working: "500\\times0.2=100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "One unit requires $1/0.2=5$ bacteria.",
                working: "1/0.2=5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "100 units total; 5 bacteria per unit",
          },
        },
        {
          id: "mypb5-u1-biotech-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the main purpose of DNA fingerprinting?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To produce insulin" },
              { id: "b", text: "To stain cells" },
              { id: "c", text: "To sequence every gene in a genome" },
              {
                id: "d",
                text: "To compare variable DNA band patterns between individuals",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "DNA fingerprinting",
                statement:
                  "PCR and gel electrophoresis produce band patterns used to identify individuals.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The band pattern is highly variable between people.",
                working: "band\\text{ pattern}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** To compare variable DNA band patterns between individuals",
          },
        },
        {
          id: "mypb5-u1-biotech-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A conventional cotton field needs 8 pesticide sprays per season, while Bt cotton needs 2. Calculate the reduction in sprays and the percentage reduction.",
          response: {
            type: "numeric",
            parts: [
              { label: "Reduction in sprays", answer: 6 },
              { label: "Percentage reduction", answer: 75 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage change",
                statement:
                  "Percentage reduction = (original - new) / original × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Spray reduction = $8-2=6$.",
                working: "8-2=6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Percentage reduction = $6/8\\times100=75\\%$.",
                working: "6/8=0.75",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6 fewer sprays; 75% reduction",
          },
        },
        {
          id: "mypb5-u1-biotech-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "DNA fingerprinting is used in a forensic investigation.",
          parts: [
            {
              label: "a",
              prompt: "Describe the main steps of DNA fingerprinting.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain how a match between a suspect and crime-scene DNA would be interpreted.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "DNA fingerprinting",
                statement:
                  "PCR amplifies variable regions and gel electrophoresis separates the fragments into band patterns.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "DNA is extracted and PCR amplifies specific variable regions.",
                working: "PCR\\text{ amplification}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Fragments are separated by gel electrophoresis to produce a band pattern.",
                working: "gel\\text{ bands}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "A matching band pattern supports the conclusion that the samples came from the same individual.",
                working: "matching\\text{ bands}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Because patterns are variable, non-matches can exclude a suspect but matches are strong evidence.",
                working: "exclusion\\text{ and inclusion}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "PCR then gel electrophoresis gives band patterns; a strong match supports common origin, while differences exclude.",
          },
        },
        {
          id: "mypb5-u1-biotech-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which is a possible risk of growing GM crops?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They always increase biodiversity" },
              { id: "b", text: "They require no regulation" },
              { id: "c", text: "They cannot be labelled" },
              {
                id: "d",
                text: "Transgenes may spread to wild relatives or create resistant pests",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "GM crop risk",
                statement:
                  "Gene flow and resistance evolution are recognised environmental risks.",
              },
            ],
            steps: [
              {
                reasoning:
                  "GM traits can move to wild populations or select for resistant pests.",
                working: "gene\\text{ flow}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Transgenes may spread to wild relatives or create resistant pests",
          },
        },
        {
          id: "mypb5-u1-biotech-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A PCR reaction starts with 3 DNA templates and runs for 4 cycles. Calculate the final number of copies and the fold increase.",
          figure: acctTable(
            ["Parameter", "Value"],
            [
              ["Starting templates", "3"],
              ["Cycles completed", "4"],
              ["Copies per cycle", "×2"],
            ],
            { caption: "PCR amplification data" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Final copies", answer: 48 },
              { label: "Fold increase", answer: 16 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "PCR fold increase",
                statement:
                  "Each cycle doubles DNA; final copies = initial templates × $2^{cycles}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Four cycles multiply by $2^4=16$: $3\\times16=48$ copies.",
                working: "3\\times16=48",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fold increase = $48/3=16$.",
                working: "48/3=16",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "48 copies, a 16-fold increase",
          },
        },
        {
          id: "mypb5-u1-biotech-q14",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A seed bank contains 200 seeds and 85% are viable. Calculate the number of viable seeds and the number that fail to germinate.",
          response: {
            type: "numeric",
            parts: [
              { label: "Viable seeds", answer: 170 },
              { label: "Non-viable seeds", answer: 30 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage viability",
                statement: "Viable number = total × percentage / 100.",
              },
            ],
            steps: [
              {
                reasoning: "Viable seeds = $200\\times0.85=170$.",
                working: "200\\times0.85=170",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Non-viable seeds = $200-170=30$.",
                working: "200-170=30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "170 viable and 30 non-viable seeds",
          },
        },
        {
          id: "mypb5-u1-biotech-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which ethical concern is most directly linked to GM crops?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Whether all people have equal access to benefits and risks",
              },
              { id: "b", text: "Whether plants photosynthesise" },
              { id: "c", text: "Whether seeds need water" },
              { id: "d", text: "Whether DNA has a colour" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Biotechnology ethics",
                statement:
                  "GM technology raises issues of equity, safety, labelling and environmental impact.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Unequal access to benefits is a recognised social/ethical concern.",
                working: "equity\\text{ concern}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Whether all people have equal access to benefits and risks",
          },
        },
        {
          id: "mypb5-u1-biotech-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How do mRNA vaccines differ from vaccines containing live viruses?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They cannot trigger immunity" },
              { id: "b", text: "They require antibiotics" },
              {
                id: "c",
                text: "They deliver instructions for cells to make viral antigens without using live virus",
              },
              { id: "d", text: "They insert viral DNA into the human genome" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "mRNA vaccine",
                statement:
                  "mRNA vaccines provide temporary instructions for cells to produce an antigen.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The immune system responds to the antigen without infection by live virus.",
                working: "mRNA\\to antigen",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** They deliver instructions for cells to make viral antigens without using live virus",
          },
        },
        {
          id: "mypb5-u1-biotech-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure summarises a PCR run. Calculate the final number of DNA copies, the fold increase over the starting material, and the number of newly synthesised copies.",
          figure: acctTable(
            ["Parameter", "Value"],
            [
              ["Starting templates", "4"],
              ["Cycles completed", "5"],
              ["Doubling per cycle", "×2"],
            ],
            { caption: "PCR run parameters" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Final copies", answer: 128 },
              { label: "Fold increase", answer: 32 },
              { label: "Newly synthesised copies", answer: 124 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "PCR amplification",
                statement:
                  "Each cycle doubles the DNA: final copies = initial × 2^cycles.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Four templates double five times: $4\\times2^5=4\\times32=128$ copies.",
                working: "4\\times2^5=128",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The fold increase is $2^5=32$ times the starting number of molecules.",
                working: "2^5=32",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Newly synthesised copies = final − initial = $128-4=124$.",
                working: "128-4=124",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "128 copies; 32-fold increase; 124 new copies",
          },
        },
      ],
    },
  ],
};
