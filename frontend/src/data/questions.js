/**
 * NEET Master question bank (core + expanded NCERT coverage).
 * Categories: previous_neet | ncert_line | ai_generated | practice | daily_challenge
 * Difficulties: Easy | Medium | Hard
 * Educational demo MCQs — not copied from copyrighted textbooks.
 */

import { EXPANDED_QUESTIONS } from "./questionsExpanded";
import { NEET_HARD_BANK } from "./neetHardBank";
import { PREVIOUS_NEET_BANK } from "./previousNeetBank";
import { normalizeClassId } from "./subjects";
import {
  QUESTIONS_PER_TOPIC,
  filterGeneratedQuestions,
  getGeneratedBankSize,
  countMatchingTopics,
  normalizeQuestionKey,
} from "./topicQuestionGenerator";

/** Legacy chemistry section → Class 11/12 + chapter fixes for p-block groups */
const CHEM_TOPIC_REMAP = {
  group15: { classId: "chem-12", chapterId: "p-block-12" },
  group16: { classId: "chem-12", chapterId: "p-block-12" },
  group17: { classId: "chem-12", chapterId: "p-block-12" },
  group18: { classId: "chem-12", chapterId: "p-block-12" },
};

function remapQuestion(q) {
  let classId = q.classId;
  let chapterId = q.chapterId;
  if (q.subjectId === "chemistry") {
    const topicFix = CHEM_TOPIC_REMAP[q.topicId];
    if (topicFix) {
      classId = topicFix.classId;
      chapterId = topicFix.chapterId;
    } else {
      classId = normalizeClassId(q.subjectId, q.classId, q.chapterId);
    }
  }
  return { ...q, classId, chapterId };
}

/** Drop duplicate curated questions. Previous-year items keep year in the key. */
function dedupeByText(list) {
  const seen = new Set();
  const out = [];
  for (const q of list) {
    const base = normalizeQuestionKey(q.text);
    if (!base) continue;
    const key =
      q.category === "previous_neet" && q.year != null ? `${q.year}::${base}` : base;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(q);
  }
  return out;
}

const CORE_QUESTIONS = [
  // —— Biology: Cell Organelles ——
  {
    id: "q1",
    text: "Which organelle is known as the powerhouse of the cell?",
    options: ["Ribosome", "Mitochondria", "Golgi body", "Lysosome"],
    correctIndex: 1,
    explanation:
      "Mitochondria carry out aerobic respiration and produce ATP, so they are called the powerhouse of the cell.",
    subjectId: "biology",
    classId: "bio-11",
    chapterId: "cell-unit",
    topicId: "cell-organelles",
    difficulty: "Easy",
    category: "ncert_line",
    year: null,
    concept: "Cell organelles perform specific functions in eukaryotic cells.",
  },
  {
    id: "q2",
    text: "Which organelle is involved in protein synthesis?",
    options: ["Lysosome", "Ribosome", "Vacuole", "Centrosome"],
    correctIndex: 1,
    explanation:
      "Ribosomes are the sites of protein synthesis in both prokaryotic and eukaryotic cells.",
    subjectId: "biology",
    classId: "bio-11",
    chapterId: "cell-unit",
    topicId: "cell-organelles",
    difficulty: "Easy",
    category: "practice",
    year: null,
  },
  {
    id: "q3",
    text: "The fluid mosaic model of plasma membrane was proposed by:",
    options: [
      "Robert Hooke",
      "Singer and Nicolson",
      "Schwann and Schleiden",
      "Watson and Crick",
    ],
    correctIndex: 1,
    explanation:
      "Singer and Nicolson proposed the fluid mosaic model describing the structure of the plasma membrane.",
    subjectId: "biology",
    classId: "bio-11",
    chapterId: "cell-unit",
    topicId: "cell-theory",
    difficulty: "Medium",
    category: "previous_neet",
    year: 2023,
  },
  {
    id: "q4",
    text: "Lysosomes are rich in:",
    options: ["Oxidative enzymes", "Hydrolytic enzymes", "Photosynthetic pigments", "Respiratory pigments"],
    correctIndex: 1,
    explanation:
      "Lysosomes contain hydrolytic enzymes that digest worn-out organelles and foreign materials.",
    subjectId: "biology",
    classId: "bio-11",
    chapterId: "cell-unit",
    topicId: "cell-organelles",
    difficulty: "Medium",
    category: "ncert_line",
    year: null,
    concept: "Lysosomes help in intracellular digestion.",
  },
  {
    id: "q5",
    text: "Prokaryotic cells lack:",
    options: ["Ribosomes", "Cell wall", "Membrane-bound nucleus", "Plasma membrane"],
    correctIndex: 2,
    explanation:
      "Prokaryotic cells do not have a membrane-bound nucleus; their genetic material lies in the nucleoid.",
    subjectId: "biology",
    classId: "bio-11",
    chapterId: "cell-unit",
    topicId: "prokaryotic",
    difficulty: "Easy",
    category: "practice",
    year: null,
  },
  // —— Biology: Digestion ——
  {
    id: "q6",
    text: "Which enzyme digests proteins in the stomach?",
    options: ["Amylase", "Pepsin", "Lipase", "Trypsin"],
    correctIndex: 1,
    explanation:
      "Pepsin is secreted as pepsinogen and activated in the acidic stomach to digest proteins.",
    subjectId: "biology",
    classId: "bio-11",
    chapterId: "digestion-absorption",
    topicId: "digestion",
    difficulty: "Easy",
    category: "practice",
    year: null,
  },
  {
    id: "q7",
    text: "Bile is produced by the:",
    options: ["Pancreas", "Gall bladder", "Liver", "Stomach"],
    correctIndex: 2,
    explanation:
      "Bile is produced by the liver and stored in the gall bladder; it emulsifies fats.",
    subjectId: "biology",
    classId: "bio-11",
    chapterId: "digestion-absorption",
    topicId: "digestion",
    difficulty: "Easy",
    category: "ncert_line",
    year: null,
    concept: "The liver secretes bile which aids fat digestion.",
  },
  {
    id: "q8",
    text: "The maximum absorption of food takes place in the:",
    options: ["Stomach", "Large intestine", "Small intestine", "Oesophagus"],
    correctIndex: 2,
    explanation:
      "The small intestine has villi and microvilli that greatly increase surface area for absorption.",
    subjectId: "biology",
    classId: "bio-11",
    chapterId: "digestion-absorption",
    topicId: "digestion",
    difficulty: "Medium",
    category: "previous_neet",
    year: 2024,
  },
  {
    id: "q9",
    text: "Which of the following is NOT a pancreatic enzyme?",
    options: ["Trypsin", "Chymotrypsin", "Pepsin", "Carboxypeptidase"],
    correctIndex: 2,
    explanation:
      "Pepsin is a gastric enzyme. Trypsin, chymotrypsin and carboxypeptidase are pancreatic proteases.",
    subjectId: "biology",
    classId: "bio-11",
    chapterId: "digestion-absorption",
    topicId: "digestion",
    difficulty: "Hard",
    category: "ai_generated",
    year: null,
  },
  {
    id: "q10",
    text: "Succus entericus is the secretion of:",
    options: ["Liver", "Pancreas", "Intestinal glands", "Salivary glands"],
    correctIndex: 2,
    explanation:
      "Succus entericus (intestinal juice) is secreted by the intestinal glands (crypts of Lieberkühn).",
    subjectId: "biology",
    classId: "bio-11",
    chapterId: "digestion-absorption",
    topicId: "digestion",
    difficulty: "Hard",
    category: "previous_neet",
    year: 2022,
  },
  // —— Biology: Genetics ——
  {
    id: "q11",
    text: "Mendel's law of segregation is also known as:",
    options: ["Law of purity of gametes", "Law of independent assortment", "Law of dominance", "Law of linkage"],
    correctIndex: 0,
    explanation:
      "The law of segregation states that alleles separate during gamete formation — also called purity of gametes.",
    subjectId: "biology",
    classId: "bio-12",
    chapterId: "genetics",
    topicId: "mendel",
    difficulty: "Medium",
    category: "practice",
    year: null,
  },
  {
    id: "q12",
    text: "A test cross is used to determine:",
    options: [
      "Dominance of an allele",
      "Genotype of an individual",
      "Chromosome number",
      "Mutation rate",
    ],
    correctIndex: 1,
    explanation:
      "A test cross (crossing with homozygous recessive) reveals whether an organism is homozygous or heterozygous.",
    subjectId: "biology",
    classId: "bio-12",
    chapterId: "genetics",
    topicId: "mendel",
    difficulty: "Medium",
    category: "previous_neet",
    year: 2024,
  },
  // —— Chemistry: Thermodynamics ——
  {
    id: "q13",
    text: "For an endothermic reaction, ΔH is:",
    options: ["Zero", "Positive", "Negative", "Always equal to ΔG"],
    correctIndex: 1,
    explanation:
      "In an endothermic reaction heat is absorbed, so enthalpy change (ΔH) is positive.",
    subjectId: "chemistry",
    classId: "chem-physical",
    chapterId: "thermo",
    topicId: "enthalpy",
    difficulty: "Easy",
    category: "practice",
    year: null,
  },
  {
    id: "q14",
    text: "The SI unit of entropy is:",
    options: ["J K⁻¹ mol⁻¹", "J mol⁻¹", "kJ", "cal"],
    correctIndex: 0,
    explanation:
      "Entropy is measured in joules per kelvin per mole (J K⁻¹ mol⁻¹).",
    subjectId: "chemistry",
    classId: "chem-physical",
    chapterId: "thermo",
    topicId: "entropy",
    difficulty: "Easy",
    category: "ncert_line",
    year: null,
    concept: "Entropy is a measure of disorder of a system.",
  },
  {
    id: "q15",
    text: "A spontaneous process at constant T and P has:",
    options: ["ΔG > 0", "ΔG < 0", "ΔG = 0", "ΔH always negative"],
    correctIndex: 1,
    explanation:
      "Gibbs free energy decrease (ΔG < 0) indicates a spontaneous process at constant temperature and pressure.",
    subjectId: "chemistry",
    classId: "chem-physical",
    chapterId: "thermo",
    topicId: "gibbs",
    difficulty: "Medium",
    category: "previous_neet",
    year: 2023,
  },
  {
    id: "q16",
    text: "Which statement about ΔG is correct?",
    options: [
      "ΔG = ΔH + TΔS",
      "ΔG = ΔH − TΔS",
      "ΔG = ΔS − TΔH",
      "ΔG = TΔH − ΔS",
    ],
    correctIndex: 1,
    explanation:
      "The Gibbs–Helmholtz relation is ΔG = ΔH − TΔS.",
    subjectId: "chemistry",
    classId: "chem-physical",
    chapterId: "thermo",
    topicId: "gibbs",
    difficulty: "Easy",
    category: "practice",
    year: null,
  },
  // —— Chemistry: Hydrocarbons ——
  {
    id: "q17",
    text: "Alkanes generally undergo:",
    options: ["Addition reactions", "Substitution reactions", "Elimination only", "Polymerisation only"],
    correctIndex: 1,
    explanation:
      "Alkanes are saturated and typically undergo free-radical substitution reactions.",
    subjectId: "chemistry",
    classId: "chem-organic",
    chapterId: "hydrocarbons",
    topicId: "alkanes",
    difficulty: "Easy",
    category: "practice",
    year: null,
  },
  {
    id: "q18",
    text: "Markovnikov's rule is applied to:",
    options: ["Alkane halogenation", "Alkene addition", "Alkyne ozonolysis", "Aromatic nitration"],
    correctIndex: 1,
    explanation:
      "Markovnikov's rule predicts the major product when HX adds across an unsymmetrical alkene.",
    subjectId: "chemistry",
    classId: "chem-organic",
    chapterId: "hydrocarbons",
    topicId: "alkenes",
    difficulty: "Medium",
    category: "previous_neet",
    year: 2022,
  },
  // —— Physics: Laws of Motion ——
  {
    id: "q19",
    text: "Newton's first law is also called the law of:",
    options: ["Acceleration", "Inertia", "Action-reaction", "Gravitation"],
    correctIndex: 1,
    explanation:
      "Newton's first law describes inertia — a body remains at rest or in uniform motion unless acted upon by a net force.",
    subjectId: "physics",
    classId: "phy-11",
    chapterId: "laws-motion",
    topicId: "newton",
    difficulty: "Easy",
    category: "practice",
    year: null,
  },
  {
    id: "q20",
    text: "Action and reaction forces:",
    options: [
      "Act on the same body",
      "Act on different bodies",
      "Cancel each other always",
      "Have different magnitudes",
    ],
    correctIndex: 1,
    explanation:
      "Action and reaction act on two different bodies, so they do not cancel on a single body.",
    subjectId: "physics",
    classId: "phy-11",
    chapterId: "laws-motion",
    topicId: "newton",
    difficulty: "Medium",
    category: "ncert_line",
    year: null,
    concept: "Forces always occur in pairs (action–reaction).",
  },
  {
    id: "q21",
    text: "The SI unit of force is:",
    options: ["Dyne", "Newton", "Joule", "Watt"],
    correctIndex: 1,
    explanation: "Force is measured in newtons (N); 1 N = 1 kg m s⁻².",
    subjectId: "physics",
    classId: "phy-11",
    chapterId: "laws-motion",
    topicId: "newton",
    difficulty: "Easy",
    category: "practice",
    year: null,
  },
  {
    id: "q22",
    text: "Friction always acts:",
    options: [
      "In the direction of motion",
      "Opposite to the relative tendency of motion",
      "Perpendicular to the surface only",
      "Independent of surface nature",
    ],
    correctIndex: 1,
    explanation:
      "Friction opposes the relative motion (or tendency of motion) between surfaces in contact.",
    subjectId: "physics",
    classId: "phy-11",
    chapterId: "laws-motion",
    topicId: "friction",
    difficulty: "Medium",
    category: "previous_neet",
    year: 2024,
  },
  // —— Physics: Electrostatics ——
  {
    id: "q23",
    text: "Coulomb's law is valid for:",
    options: [
      "Point charges at rest",
      "Moving charges only",
      "Magnetic poles only",
      "Neutral atoms only",
    ],
    correctIndex: 0,
    explanation:
      "Coulomb's law describes the electrostatic force between two point charges at rest.",
    subjectId: "physics",
    classId: "phy-12",
    chapterId: "electric-charges",
    topicId: "coulomb",
    difficulty: "Easy",
    category: "practice",
    year: null,
  },
  {
    id: "q24",
    text: "Electric field inside a charged conducting sphere is:",
    options: ["Maximum", "Zero", "Uniform non-zero", "Infinite"],
    correctIndex: 1,
    explanation:
      "For a charged conductor in electrostatics, the electric field inside the material (and hollow region for a spherical shell) is zero.",
    subjectId: "physics",
    classId: "phy-12",
    chapterId: "electric-charges",
    topicId: "gauss",
    difficulty: "Medium",
    category: "previous_neet",
    year: 2023,
  },
  {
    id: "q25",
    text: "The SI unit of electric potential is:",
    options: ["Newton", "Coulomb", "Volt", "Farad"],
    correctIndex: 2,
    explanation: "Electric potential is measured in volts (V); 1 V = 1 J/C.",
    subjectId: "physics",
    classId: "phy-12",
    chapterId: "electrostatics",
    topicId: "potential",
    difficulty: "Easy",
    category: "practice",
    year: null,
  },
  // —— Daily challenge mix ——
  {
    id: "q26",
    text: "Which vitamin is synthesised in the human body with the help of sunlight?",
    options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
    correctIndex: 3,
    explanation:
      "Vitamin D is synthesised in the skin when exposed to sunlight (UV).",
    subjectId: "biology",
    classId: "bio-11",
    chapterId: "digestion-absorption",
    topicId: "digestion",
    difficulty: "Easy",
    category: "daily_challenge",
    year: null,
  },
  {
    id: "q27",
    text: "pH of a neutral solution at 25°C is:",
    options: ["0", "7", "14", "1"],
    correctIndex: 1,
    explanation: "At 25°C, a neutral aqueous solution has pH = 7.",
    subjectId: "chemistry",
    classId: "chem-physical",
    chapterId: "equilibrium",
    topicId: "kc-kp",
    difficulty: "Easy",
    category: "daily_challenge",
    year: null,
  },
  {
    id: "q28",
    text: "Work done is zero when force and displacement are:",
    options: ["Parallel", "Anti-parallel", "Perpendicular", "Equal in magnitude"],
    correctIndex: 2,
    explanation:
      "W = F·s·cosθ; when θ = 90°, cosθ = 0, so work done is zero.",
    subjectId: "physics",
    classId: "phy-11",
    chapterId: "work-energy",
    topicId: "work",
    difficulty: "Easy",
    category: "daily_challenge",
    year: null,
  },
  {
    id: "q29",
    text: "The functional unit of the kidney is the:",
    options: ["Neuron", "Nephron", "Alveolus", "Hepatocyte"],
    correctIndex: 1,
    explanation: "The nephron is the structural and functional unit of the kidney.",
    subjectId: "biology",
    classId: "bio-11",
    chapterId: "excretory",
    topicId: "excretory-organs",
    difficulty: "Easy",
    category: "daily_challenge",
    year: null,
  },
  {
    id: "q30",
    text: "Speed of light is maximum in:",
    options: ["Water", "Glass", "Diamond", "Vacuum"],
    correctIndex: 3,
    explanation:
      "Light travels fastest in vacuum (≈ 3 × 10⁸ m/s).",
    subjectId: "physics",
    classId: "phy-12",
    chapterId: "optics",
    topicId: "lenses",
    difficulty: "Easy",
    category: "daily_challenge",
    year: null,
  },
];

/** Full curated bank (legacy chemistry ids remapped; duplicates removed) */
export const QUESTIONS = dedupeByText(
  [...CORE_QUESTIONS, ...EXPANDED_QUESTIONS, ...NEET_HARD_BANK, ...PREVIOUS_NEET_BANK].map(
    remapQuestion
  )
);

export { QUESTIONS_PER_TOPIC };

export const CATEGORY_LABELS = {
  previous_neet: "Previous NEET",
  ncert_line: "NCERT Line-Based",
  ai_generated: "AI-Generated",
  practice: "Practice",
  daily_challenge: "Daily Challenge",
};

function shuffle(arr) {
  const pool = [...arr];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool;
}

function matchesFilters(q, {
  subjectId,
  classId,
  chapterId,
  topicId,
  difficulty,
  category,
  year,
  difficulties,
} = {}) {
  if (subjectId && q.subjectId !== subjectId) return false;
  if (classId && q.classId !== classId) return false;
  if (chapterId && q.chapterId !== chapterId) return false;
  if (topicId && q.topicId !== topicId) return false;
  if (difficulty && q.difficulty !== difficulty) return false;
  if (difficulties?.length && !difficulties.includes(q.difficulty)) return false;
  if (category && q.category !== category) return false;
  if (year != null && q.year !== year) return false;
  return true;
}

/**
 * Filter questions by criteria. Merges curated bank + generated Qs per topic
 * when a chapter or topic is selected. Always dedupes by normalized question text.
 */
export function filterQuestions(filters = {}) {
  const curated = QUESTIONS.filter((q) => matchesFilters(q, filters));

  if (filters.topicId || filters.chapterId) {
    const generated = filterGeneratedQuestions(filters);
    return dedupeByText([...curated, ...generated]);
  }

  return curated;
}

/** Count available questions including generated topic banks when scoped */
export function countAvailableQuestions(filters = {}) {
  if (filters.topicId || filters.chapterId) {
    return filterQuestions(filters).length;
  }
  const curated = QUESTIONS.filter((q) => matchesFilters(q, filters)).length;
  const topicCount = countMatchingTopics({
    subjectId: filters.subjectId,
    classId: filters.classId,
  });
  if (filters.difficulty || filters.category || filters.year || filters.difficulties) {
    return curated;
  }
  return curated + topicCount * QUESTIONS_PER_TOPIC;
}

/** Unique fingerprint used to prevent repeat questions in a quiz */
function questionFingerprint(q) {
  return normalizeQuestionKey(q.text);
}

/**
 * Build a quiz pool with no repeated stems (by normalized text).
 */
export function buildQuizPool({
  subjectId,
  classId,
  chapterId,
  topicId,
  difficulty,
  category,
  includePreviousNeet = true,
  count = 10,
} = {}) {
  const baseFilters = {
    subjectId,
    classId: classId || undefined,
    chapterId: chapterId || undefined,
    topicId: topicId || undefined,
  };

  let pool;

  if (category) {
    pool = filterQuestions({
      ...baseFilters,
      category,
      difficulty: difficulty && difficulty !== "Mixed" ? difficulty : undefined,
    });
  } else if (includePreviousNeet) {
    pool = filterQuestions(baseFilters);
  } else {
    pool = filterQuestions(baseFilters).filter((q) => q.category !== "previous_neet");
  }

  if (difficulty && difficulty !== "Mixed") {
    pool = pool.filter((q) => q.difficulty === difficulty);
  }

  // Hard de-dupe before selection
  pool = dedupeByText(pool);

  const pickUnique = (candidates, need, usedKeys) => {
    const picked = [];
    for (const q of candidates) {
      if (picked.length >= need) break;
      const fp = questionFingerprint(q);
      if (!fp || usedKeys.has(fp)) continue;
      usedKeys.add(fp);
      picked.push(q);
    }
    return picked;
  };

  const usedKeys = new Set();

  if (difficulty === "Mixed") {
    const easy = shuffle(pool.filter((q) => q.difficulty === "Easy"));
    const medium = shuffle(pool.filter((q) => q.difficulty === "Medium"));
    const hard = shuffle(pool.filter((q) => q.difficulty === "Hard"));
    const targets = {
      Easy: Math.ceil(count / 3),
      Medium: Math.ceil(count / 3),
      Hard: Math.floor(count / 3),
    };
    const mixed = [
      ...pickUnique(easy, targets.Easy, usedKeys),
      ...pickUnique(medium, targets.Medium, usedKeys),
      ...pickUnique(hard, targets.Hard, usedKeys),
    ];
    const rest = shuffle(pool);
    mixed.push(...pickUnique(rest, count - mixed.length, usedKeys));
    return shuffle(mixed).slice(0, Math.min(count, mixed.length));
  }

  if (includePreviousNeet && !category) {
    const neet = shuffle(pool.filter((q) => q.category === "previous_neet"));
    const other = shuffle(pool.filter((q) => q.category !== "previous_neet"));
    const neetTarget = Math.min(neet.length, Math.max(1, Math.floor(count / 3)));
    const merged = [
      ...pickUnique(neet, neetTarget, usedKeys),
      ...pickUnique(other, count, usedKeys),
      ...pickUnique(neet, count, usedKeys),
    ];
    return shuffle(merged).slice(0, Math.min(count, merged.length));
  }

  return pickUnique(shuffle(pool), count, usedKeys);
}

/**
 * Pick up to `count` questions matching filters (shuffled).
 */
export function pickQuestions(filters, count) {
  return buildQuizPool({ ...filters, count });
}

export function getQuestionById(id) {
  return QUESTIONS.find((q) => q.id === id);
}

export function getPreviousYears() {
  const years = new Set(
    QUESTIONS.filter((q) => q.category === "previous_neet" && q.year).map((q) => q.year)
  );
  // Always expose full NEET/AIPMT range in the UI
  for (let y = 2000; y <= 2026; y++) years.add(y);
  return [...years].sort((a, b) => b - a);
}

export function getDailyChallengeQuestions() {
  const daily = dedupeByText(filterQuestions({ category: "daily_challenge" }));
  if (daily.length >= 5) return shuffle(daily).slice(0, 8);
  const used = new Set(daily.map((q) => normalizeQuestionKey(q.text)));
  const extra = buildQuizPool({ includePreviousNeet: true, count: 16 }).filter((q) => {
    const k = normalizeQuestionKey(q.text);
    if (used.has(k)) return false;
    used.add(k);
    return true;
  });
  return shuffle([...daily, ...extra]).slice(0, 8);
}

export function getBankStats() {
  const byDifficulty = { Easy: 0, Medium: 0, Hard: 0 };
  const byCategory = {};
  for (const q of QUESTIONS) {
    byDifficulty[q.difficulty] = (byDifficulty[q.difficulty] || 0) + 1;
    byCategory[q.category] = (byCategory[q.category] || 0) + 1;
  }
  const generatedTotal = getGeneratedBankSize();
  return {
    total: QUESTIONS.length + generatedTotal,
    curated: QUESTIONS.length,
    generated: generatedTotal,
    perTopic: QUESTIONS_PER_TOPIC,
    previousNeet: byCategory.previous_neet || 0,
    byDifficulty,
    byCategory,
  };
}
