import type { FaqItem } from "@/components/ui/faq-accordion";
import type { CourseEntry } from "@/lib/courses-data";
import { coursesSorted } from "@/lib/courses-data";

export type TopicModule = { title: string; items: readonly string[] };
export type TextCard = { title: string; description: string };

export type CoursePageDetail = {
  pageH1: string;
  topicModules: TopicModule[];
  whoForCards: TextCard[];
  teachingPillars: TextCard[];
  whyChoose: TextCard[];
  assessmentSteps: TextCard[];
  benefitCards: TextCard[];
  parentPoints: TextCard[];
  faq: FaqItem[];
  relatedSlugs: string[];
};

const teachingPillars: TextCard[] = [
  {
    title: "Concept-first explanations",
    description:
      "Every topic is introduced with intuition and precise language—so students can defend their steps under exam pressure, not memorise unexplained patterns.",
  },
  {
    title: "Diagnostic assessments",
    description:
      "Entry and periodic checks map strengths and gaps. Plans adjust to reality—not generic batch pacing.",
  },
  {
    title: "Structured practice worksheets",
    description:
      "Graded problem sets build accuracy before speed, with error analysis so the same mistakes do not repeat across chapters.",
  },
  {
    title: "Dedicated doubt solving",
    description:
      "Weekly doubt workflows close loops quickly—especially important when school homework piles up alongside coaching.",
  },
  {
    title: "Progress tracking",
    description:
      "Checkpoints and short feedback cycles keep learners and parents aligned on trajectory—not last-minute surprises.",
  },
  {
    title: "Personalised attention",
    description:
      "Small-batch discipline at Earnest Scholars means questions get airtime—without lowering the academic bar.",
  },
];

const whyChoose: TextCard[] = [
  {
    title: "PhD-led academic standards",
    description:
      "Programmes are designed and mentored under Dr. Aryani Gangadhara—research-grounded rigour with classroom patience.",
  },
  {
    title: "Foundation before hype",
    description:
      "We avoid fragile shortcut culture. Speed and tricks are taught only when they remain logically valid for your exam.",
  },
  {
    title: "Honest fit conversations",
    description:
      "If a pathway is not the right match, we say so. Admissions begin with assessment—not pressure.",
  },
  {
    title: "Ravet · Pune focus",
    description:
      "Structured batches run from our Ravet centre—many families choose weekly depth over scattered ad-hoc tuition. Confirm commute fit and timings with admissions before you lock schedules.",
  },
];

const assessmentSteps: TextCard[] = [
  {
    title: "Pre-learning diagnostic",
    description:
      "A structured assessment maps prior knowledge, misconceptions, and exam goals—so the first month is purposeful, not guesswork.",
  },
  {
    title: "Personalised plan",
    description:
      "You receive a clear sequence: what to prioritise, what to defer, and what success looks like in 4–8 week windows.",
  },
  {
    title: "Ongoing checkpoints",
    description:
      "Short evaluations track retention and exam skills—not just homework completion—so gaps are caught early.",
  },
  {
    title: "Parent-readable signals",
    description:
      "Progress is communicated in plain language: what improved, what still needs work, and what to reinforce at home.",
  },
];

const benefitCards: TextCard[] = [
  {
    title: "Confidence that shows up in tests",
    description:
      "Students practise performing under mild time pressure—so nerves do not erase what they already know.",
  },
  {
    title: "Marks improvement with integrity",
    description:
      "Score gains come from stronger understanding and repeatable methods—not last-minute cramming that collapses next term.",
  },
  {
    title: "Exam readiness",
    description:
      "Paper strategy, attempt discipline, and error review are trained as habits—not optional extras.",
  },
  {
    title: "Concept clarity",
    description:
      "Definitions, representations, and “why this step” reasoning are non-negotiable—especially across algebra and calculus transitions.",
  },
  {
    title: "Analytical thinking",
    description:
      "Non-routine and multi-step problems are introduced progressively so reasoning matures without overwhelm.",
  },
];

const parentPoints: TextCard[] = [
  {
    title: "Transparent communication",
    description:
      "You hear what is improving, what is fragile, and what requires patience—without jargon-heavy mystery updates.",
  },
  {
    title: "Mentoring, not micromanaging",
    description:
      "Students build ownership of homework and revision; parents get clarity on how to support without conflict.",
  },
  {
    title: "Consistent classroom leadership",
    description:
      "Predictable structure reduces anxiety: students know what “done well” looks like each week.",
  },
];

const pageH1BySlug: Record<string, string> = {
  "class-8-maths": "Class 8 Maths Coaching for Ravet & Pune Students",
  "class-9-maths": "Class 9 Maths Tuition — Ravet, Pune & Nearby",
  "class-10-maths": "Class 10 & SSC Maths Coaching in Ravet & Pune",
  "class-11-maths": "Class 11 Maths — JEE-Style Foundations in Pune",
  "class-12-maths": "Class 12 Maths — Boards & Entrance Focus, Pune",
  "olympiad-maths": "Olympiad Maths Programme — Ravet & Pune",
  "scholarship-exams": "Scholarship Exam Maths Coaching — Pune Region",
  "ntse-nmms": "NTSE & NMMS Preparation — Ravet & Pune",
  "engineering-maths": "Engineering Mathematics Support — Pune",
  "diploma-maths": "Diploma & Polytechnic Maths — Ravet & Pune",
  "mba-mca-maths": "MBA / MCA Quantitative Methods — Pune",
  "aptitude-placement": "Placement Aptitude Training — Ravet & Pune",
};

function topicsForSlug(slug: string): TopicModule[] {
  const map: Record<string, TopicModule[]> = {
    "class-8-maths": [
      { title: "Numbers & algebra bridge", items: ["Rational numbers", "Linear equations", "Exponents & powers"] },
      { title: "Geometry & measurement", items: ["Quadrilaterals", "Mensuration basics", "Introduction to graphs"] },
      { title: "Data & reasoning", items: ["Data handling", "Word-problem translation", "Arithmetic applications"] },
      { title: "Exam habits", items: ["Step discipline", "Accuracy drills", "Periodic topic tests"] },
    ],
    "class-9-maths": [
      { title: "Algebra & coordinate geometry", items: ["Polynomials", "Linear equations in two variables", "Coordinate geometry"] },
      { title: "Geometry & proofs intuition", items: ["Triangles", "Quadrilaterals", "Circles (intro)"] },
      { title: "Number systems & statistics", items: ["Real numbers", "Statistics", "Probability (intro)"] },
      { title: "Board-style application", items: ["Mixed practice sets", "Common error patterns", "Timed worksheets"] },
    ],
    "class-10-maths": [
      { title: "SSC-aligned core", items: ["Quadratic equations", "Arithmetic progressions", "Triangles & similarity"] },
      { title: "Geometry & trigonometry", items: ["Circles", "Constructions", "Introduction to trigonometry"] },
      { title: "Applications", items: ["Surface areas & volumes", "Coordinate geometry applications"] },
      { title: "Exam performance", items: ["Paper planning", "High-weight topics", "Mock cycles"] },
    ],
    "class-11-maths": [
      { title: "Calculus foundations", items: ["Sets & relations", "Functions", "Limits & derivatives (intro)"] },
      { title: "Algebra & trigonometry depth", items: ["Trigonometric identities", "Complex numbers (intro)", "Binomial theorem"] },
      { title: "Coordinate & vectors", items: ["Straight lines", "Conic sections (intro)", "3D geometry (intro)"] },
      { title: "Competitive alignment", items: ["Non-routine problem sets", "Time discipline", "Doubt-first revision"] },
    ],
    "class-12-maths": [
      { title: "Calculus & differential equations", items: ["Continuity & differentiability", "Integrals", "Differential equations (intro)"] },
      { title: "Algebra & vectors", items: ["Matrices & determinants", "Vector algebra", "3D geometry"] },
      { title: "Probability & applications", items: ["Probability distributions", "Applied reasoning problems"] },
      { title: "Board + entrance mix", items: ["Revision architecture", "Full-length tests", "Rank-oriented feedback"] },
    ],
    "olympiad-maths": [
      { title: "Contest core skills", items: ["Inequalities & bounds", "Induction patterns", "Functional equations (intro)"] },
      { title: "Combinatorics & counting", items: ["Pigeonhole intuition", "Counting strategies", "Parity arguments"] },
      { title: "Number theory threads", items: ["Divisibility", "Modular reasoning", "Diophantine sketches"] },
      { title: "Contest tempo", items: ["Timed problem sets", "Solution write-ups", "Portfolio review"] },
    ],
    "scholarship-exams": [
      { title: "Quantitative speed with control", items: ["Short-cut validity checks", "Error-rate tracking", "Mixed-topic speed sets"] },
      { title: "Scholarship-style reasoning", items: ["Pattern detection", "Multi-step simplification", "Data interpretation"] },
      { title: "Test simulation", items: ["Section-wise mocks", "Full paper simulations", "Post-test analysis"] },
      { title: "Study plan discipline", items: ["Weekly milestones", "Priority maps", "Parent checkpoints"] },
    ],
    "ntse-nmms": [
      { title: "Mental ability", items: ["Series & analogy", "Classification & coding-decoding", "Spatial reasoning"] },
      { title: "Scholastic aptitude", items: ["Science/maths integrated drills", "Reading-based quantitative items"] },
      { title: "Paper craft", items: ["Time budgeting", "Question selection", "Guess discipline"] },
      { title: "Milestone pacing", items: ["Weekly targets", "Revision loops", "Confidence tracking"] },
    ],
    "engineering-maths": [
      { title: "Calculus & transforms", items: ["ODE techniques", "Laplace/Fourier (as per syllabus)", "Series solutions (where applicable)"] },
      { title: "Linear algebra", items: ["Matrices", "Eigen concepts (as per syllabus)", "System solving"] },
      { title: "Vector calculus / probability", items: ["Gradient-divergence-curl (as applicable)", "Probability & statistics modules"] },
      { title: "Exam repeatability", items: ["Past-paper archetypes", "Short revision maps", "Speed with accuracy"] },
    ],
    "diploma-maths": [
      { title: "Core applied topics", items: ["Algebra & trigonometry refresh", "Coordinate basics", "Technical word problems"] },
      { title: "Calculus & series (as per syllabus)", items: ["Differentiation applications", "Integration techniques", "Series (where applicable)"] },
      { title: "Internal + board patterns", items: ["Repeated question types", "Marking-scheme awareness", "Revision sets"] },
      { title: "Workload management", items: ["Semester pacing", "Crash-safe revision", "Doubt closure"] },
    ],
    "mba-mca-maths": [
      { title: "Quantitative techniques", items: ["Linear programming basics", "Transportation/assignment (as applicable)", "Matrices in business models"] },
      { title: "Statistics & OR", items: ["Probability refresher", "Distributions (intro)", "Decision-making quantitative tools"] },
      { title: "Exam-focused numeracy", items: ["Formula maps", "Worked templates", "Timed practice"] },
      { title: "Placement alignment", items: ["Accuracy discipline", "Internal exam readiness", "Confidence under deadlines"] },
    ],
    "aptitude-placement": [
      { title: "Quantitative aptitude", items: ["Arithmetic & percentages", "Ratios & mixtures", "Time-speed-distance", "Profit & loss"] },
      { title: "Logical & data reasoning", items: ["Arrangements", "Blood relations / puzzles (as needed)", "Charts & tables"] },
      { title: "Company-pattern practice", items: ["Topic-wise drills", "Mixed sectional tests", "Error logs"] },
      { title: "Interview readiness", items: ["Reliability under pressure", "Speed control", "Attempt strategy"] },
    ],
  };
  return map[slug] ?? map["class-8-maths"]!;
}

function whoForCards(course: CourseEntry): TextCard[] {
  const fitTitles = ["Primary fit", "Strong match", "Also common here"];
  const base = course.idealFor.map((line, i) => ({
    title: fitTitles[i] ?? `Learner profile ${i + 1}`,
    description: line,
  }));
  const extras: TextCard[] = [
    {
      title: "Families wanting structure",
      description:
        "Parents who prefer predictable weekly rhythm, honest feedback, and measurable checkpoints—not vague promises.",
    },
    {
      title: "Learners rebuilding confidence",
      description:
        "Students who have had inconsistent school results and need a calm, systematic rebuild—not panic cramming.",
    },
  ];
  return [...base, ...extras].slice(0, 6);
}

function faqTrackQuestion(course: CourseEntry): FaqItem {
  const name = course.title;
  const cat = course.category;

  if (cat === "school") {
    return {
      id: "boards",
      question: "Which boards and school patterns do you support?",
      answer:
        "Coaching is structured around conceptual outcomes first; board-specific past-paper practice is layered as exams approach. Tell us your board during enquiry so practice aligns to your paper style.",
    };
  }

  if (cat === "competitive") {
    return {
      id: "competitive-school-balance",
      question: `How does ${name} fit alongside regular school maths?`,
      answer:
        "We protect school averages first: weekly doubt loops, homework-aware pacing, and competitive blocks that do not silently inflate workload. If school stress is already high, say so—plans adjust.",
    };
  }

  if (cat === "higher") {
    return {
      id: "higher-semester-align",
      question: "How are sessions aligned to university papers and semester backlog?",
      answer:
        "Support is module-driven with past-paper style sets, short revision maps, and repeatable solving. Share branch, semester, and exam dates so intensity matches what is actually due on campus.",
    };
  }

  return {
    id: "aptitude-hiring-align",
    question: "Is placement aptitude coaching aligned to Indian campus hiring tests?",
    answer:
      "Yes—quant and reasoning drills map to common sectional patterns, with accuracy-first pacing before speed tricks that stay valid under hiring time limits.",
  };
}

function faqForSlug(course: CourseEntry): FaqItem[] {
  const name = course.title;
  return [
    {
      id: "fit",
      question: `How do I know if ${name} is the right fit?`,
      answer:
        "Start with the free assessment. We map your current level, misconceptions, and goals—then recommend intensity, batch fit, and a realistic timeline before you commit fees or schedules.",
    },
    faqTrackQuestion(course),
    {
      id: "batch",
      question: "What are batch sizes and doubt support like?",
      answer:
        "Earnest Scholars prioritises small-batch discipline so doubts get resolved weekly—not pushed indefinitely. Confirm current caps with admissions for the programme you want.",
    },
    {
      id: "online",
      question: "Do you offer hybrid or online support?",
      answer:
        "Policy varies by programme and season. Ask admissions for the current mode (offline-only vs selective hybrid) and any recording rules.",
    },
    {
      id: "parent",
      question: "How will parents know if progress is real?",
      answer:
        "You receive readable signals: what improved, what is still fragile, and what to practise at home—plus periodic checkpoints rather than one-off exam surprises.",
    },
    {
      id: "duration",
      question: "How long until we see improvement?",
      answer:
        "Honest answer: it depends on starting level, attendance, and homework discipline. Most families notice confidence shifts first; mark movement follows once routines stabilise—usually over several weeks of consistent work.",
    },
  ];
}

function relatedSlugs(course: CourseEntry): string[] {
  const sorted = coursesSorted().filter((c) => c.slug !== course.slug);
  const sameCat = sorted.filter((c) => c.category === course.category);
  const others = sorted.filter((c) => c.category !== course.category);
  const pick: CourseEntry[] = [];
  for (const c of sameCat) {
    if (pick.length >= 2) break;
    pick.push(c);
  }
  for (const c of others) {
    if (pick.length >= 3) break;
    if (!pick.includes(c)) pick.push(c);
  }
  return pick.slice(0, 3).map((c) => c.slug);
}

export function getCoursePageDetail(course: CourseEntry): CoursePageDetail {
  const pageH1 = pageH1BySlug[course.slug] ?? `${course.title} in Ravet & Pune`;
  return {
    pageH1,
    topicModules: topicsForSlug(course.slug),
    whoForCards: whoForCards(course),
    teachingPillars,
    whyChoose,
    assessmentSteps,
    benefitCards,
    parentPoints,
    faq: faqForSlug(course),
    relatedSlugs: relatedSlugs(course),
  };
}

