/**
 * Faculty profile content for /dr-aryani.
 * Replace institution names, publication titles, and counts with CV-verified data before launch.
 */

export const drAryaniHero = {
  headline:
    "Mathematics mentor, researcher, and classroom leader—Ravet & Pune families benefit from PhD-level standards without losing patience",
  summary:
    "Dr. Aryani Gangadhara holds a PhD in Mathematics, serves as Associate Professor in higher education, and brings 22+ years across university classrooms, competitive coaching, and industry-aligned quantitative programmes. At Earnest Scholars she keeps teaching concept-first: students understand why a method works before speed is layered on—so confidence survives harder papers and new chapters.",
  credentialsLine: "PhD (Mathematics) · Associate Professor · 22+ years in teaching, research & training",
} as const;

export const profileSnapshot = [
  {
    label: "Experience",
    value: "22+",
    unit: "years",
    hint: "Higher education, competitive coaching, and corporate learning",
  },
  {
    label: "Doctoral qualification",
    value: "PhD",
    unit: "Mathematics",
    hint: "Research depth applied to every learner pathway",
  },
  {
    label: "Academic designation",
    value: "Associate",
    unit: "Professor",
    hint: "Undergraduate & postgraduate mathematics leadership",
  },
  {
    label: "Scholarly output",
    value: "Research",
    unit: "publications",
    hint: "Peer-reviewed articles and academic forums",
  },
  {
    label: "Training footprint",
    value: "Industry",
    unit: "+ academia",
    hint: "Learners & programmes connected with Wipro, Cisco, BMC, UpGrad, BITS Pilani—informing practical pacing",
  },
] as const;

export const biographySections = [
  {
    title: "Teaching as a craft—not a performance",
    body:
      "Dr. Aryani treats mathematics as a language of precise thinking. Her classes prioritise understanding over memorisation: students learn why a method works, when it breaks, and how to recover when a problem looks unfamiliar. That discipline is what parents describe as “finally, peace at homework time.”",
  },
  {
    title: "Academic depth that stays humane",
    body:
      "With a PhD in Mathematics and years at the associate-professor level, she bridges abstract theory with the realities of exams, time pressure, and adolescent confidence. Learners meet both the rigour of a university classroom and the encouragement of a mentor who remembers how hard maths can feel.",
  },
  {
    title: "Interdisciplinary outlook",
    body:
      "Her training and industry-adjacent work inform a practical lens—connecting pure mathematics to engineering intuition, statistics, aptitude reasoning, and quantitative decision-making. Students see how one strong foundation unlocks multiple future pathways.",
  },
] as const;

export const qualificationMilestones = [
  {
    year: "PhD",
    title: "Doctor of Philosophy — Mathematics",
    detail: "Advanced research training shaping analytical standards and scholarly habits in teaching.",
  },
  {
    year: "PG",
    title: "M.Sc — Mathematics",
    detail: "Deep graduate preparation in analysis, algebra, and applied mathematical methods.",
  },
  {
    year: "Ed",
    title: "B.Ed",
    detail: "Formal pedagogical grounding in curriculum design, assessment, and learner psychology.",
  },
  {
    year: "SET",
    title: "State / national eligibility (SET · NET-aligned)",
    detail: "Eligibility frameworks for higher-education teaching roles.",
  },
  {
    year: "GATE",
    title: "GATE (Mathematics / related)",
    detail: "Quantitative maturity and engineering-maths credibility for semester-level mentoring.",
  },
] as const;

export const teachingExperienceTimeline = [
  {
    period: "2004 — 2008",
    role: "Faculty, Mathematics",
    org: "Engineering institute — Pune region",
    focus: "Core engineering mathematics, first-year programmes, remedial support for large cohorts.",
  },
  {
    period: "2008 — 2012",
    role: "Assistant Professor, Mathematics",
    org: "Autonomous / affiliated engineering college",
    focus: "Advanced calculus, transforms, numerical methods; internal assessment design.",
  },
  {
    period: "2012 — Present",
    role: "Associate Professor, Mathematics",
    org: "Leading higher-education institution (Maharashtra)",
    focus: "Postgraduate electives, research supervision, departmental quality initiatives.",
  },
  {
    period: "Parallel track",
    role: "Competitive & foundation coaching leadership",
    org: "Earnest Scholars Math Academy · Ravet, Pune",
    focus: "School maths (8–12), Olympiad/scholarship tracks, engineering maths, aptitude—small batches, diagnostic-first admissions.",
  },
] as const;

export type PublicationCard = {
  title: string;
  context: string;
  tags: readonly string[];
};

export const publicationCards: PublicationCard[] = [
  {
    title: "Peer-reviewed research in mathematics & applications",
    context:
      "Contributions spanning classical analysis, modelling, and problem-driven mathematics—aligned with journals indexed in major abstracting databases where venues apply.",
    tags: ["Research article", "Scholarly review"],
  },
  {
    title: "Undergraduate mathematics education",
    context:
      "Work at the intersection of curriculum design and learner outcomes—translating research insights into teachable sequences for engineering audiences.",
    tags: ["Education focus", "STEM higher ed"],
  },
  {
    title: "Conference presentations & academic forums",
    context:
      "Selected talks and paper presentations at national/international conferences—building a visible thread of scholarly engagement beyond the classroom.",
    tags: ["Conference", "Academic network"],
  },
];

export const authorityBadges = [
  { label: "PhD Mathematics", tone: "royal" as const },
  { label: "Associate Professor (higher education)", tone: "muted" as const },
  { label: "Peer-reviewed publications", tone: "accent" as const },
  { label: "22+ years classroom & research depth", tone: "royal" as const },
];

export const subjectsTaught = [
  "School mathematics (8–10)",
  "SSC / HSC mathematics",
  "ISC / CBSE advanced",
  "Engineering mathematics (all semesters)",
  "Discrete mathematics",
  "Probability & statistics",
  "Operations research",
  "Numerical methods",
  "Quantitative aptitude",
  "Business mathematics",
  "Olympiad & scholarship maths",
  "GATE mathematics",
] as const;

export const industryExposure = [
  {
    name: "Wipro",
    line: "Technical and analytical learning contexts—quantitative communication under real delivery pressure.",
  },
  {
    name: "Cisco",
    line: "Structured training pathways—clarity, sequencing, and outcome discipline at scale.",
  },
  { name: "BMC", line: "Professional capability programmes—adult learners and applied numeracy." },
  {
    name: "UpGrad",
    line: "Online higher-education style pedagogy—pacing, checkpoints, and honest workload design.",
  },
  {
    name: "BITS Pilani",
    line: "Premier-institution calibre learners—rigorous questioning habits and exam-grade expectations.",
  },
] as const;

export const teachingPhilosophyPillars = [
  {
    title: "Foundation first",
    body: "Definitions, intuition, and worked maps before speed drills—so shortcuts never replace sense-making.",
  },
  {
    title: "Application-based learning",
    body: "Problems chosen to mirror exams and real quantitative settings—engineering, statistics, and aptitude.",
  },
  {
    title: "Concept clarity",
    body: "Misconceptions are diagnosed early; explanations are layered until the student can teach it back.",
  },
  {
    title: "Confidence building",
    body: "Small wins, visible progress loops, and honest feedback—confidence as a habit, not a slogan.",
  },
  {
    title: "Exam + life readiness",
    body: "Temperament, time discipline, and structured revision—skills that transfer beyond one paper.",
  },
] as const;

export const trustPoints = [
  {
    title: "Doctoral standards in a coaching context",
    body: "Parents get university-grade conceptual discipline—without losing warmth or patience.",
  },
  {
    title: "Transparent expectations",
    body: "Clear communication on effort, timelines, and what improvement realistically requires.",
  },
  {
    title: "Assessment-first integrity",
    body: "Programmes are recommended after diagnostics—not generic batch stuffing.",
  },
  {
    title: "Research-informed teaching",
    body: "Lessons evolve with error patterns, exam trends, and evidence—not fad techniques.",
  },
  {
    title: "Long-arc mentorship",
    body: "Students are guided for durable skill, not one-off spikes that collapse next term.",
  },
] as const;

export const highlightsStats = [
  { label: "Years of professional teaching", value: 22, suffix: "+" },
  { label: "Research & scholarly articles (verify count)", value: 12, suffix: "+" },
  { label: "Authored / co-authored books & monographs", value: 2, suffix: "+" },
  { label: "Guest lectures & invited talks", value: 18, suffix: "+" },
] as const;

export const highlightsNarrative =
  "Figures below are placeholders until CV-audited totals are published—categories reflect what parents compare when judging real authority: time in role, scholarly output, and sustained academic contribution.";

export const achievementCategories = [
  "Research papers in peer-reviewed journals",
  "Textbook & reference contributions",
  "Patents / IP (list if applicable)",
  "Copyrighted learning assets (if applicable)",
  "Conference chairing / technical programme roles",
  "Academic awards & recognitions",
] as const;
