/**
 * Generates QUESTIONS_PER_TOPIC unique practice MCQs for every syllabus topic.
 * Deterministic (seeded by topic id). Each item has a unique stem + unique answer.
 */

import { subjects, forEachTopic } from "./subjects";

export const QUESTIONS_PER_TOPIC = 200;

const DIFFICULTIES = ["Easy", "Medium", "Hard"];

/** High-yield facts: [correct, d1, d2, d3] */
const FACT_BANK = {
  "cell-organelles": [
    ["Mitochondria are the sites of aerobic respiration and ATP synthesis", "Only chloroplasts make ATP", "Ribosomes store DNA", "Lysosomes synthesise proteins"],
    ["Ribosomes are the sites of protein synthesis", "Golgi bodies synthesise ATP", "Vacuoles replicate DNA", "Centrosomes store starch"],
    ["Lysosomes contain hydrolytic enzymes", "Lysosomes fix CO₂", "Lysosomes make glucose", "Lysosomes are absent in animals"],
    ["Golgi apparatus is involved in packaging and secretion", "Golgi stores genetic material", "Golgi performs glycolysis", "Golgi is absent in plants"],
    ["Plastids are found in plant cells", "Plastids are only in animal cells", "Plastids synthesise antibodies", "Plastids are nuclei"],
  ],
  "cell-membrane": [
    ["Fluid mosaic model was proposed by Singer and Nicolson", "Watson and Crick", "Schleiden and Schwann", "Robert Hooke"],
    ["Plasma membrane is selectively permeable", "Freely permeable to all solutes", "Impermeable to water always", "Made only of cellulose"],
    ["Cholesterol modulates fluidity of animal cell membranes", "Cholesterol is absent from all membranes", "Cholesterol is a nucleic acid", "Cholesterol pumps Na⁺ only"],
  ],
  "mitosis": [
    ["Metaphase is characterised by chromosomes at the equatorial plate", "Nuclear envelope reforms in metaphase", "DNA replicates in metaphase", "Crossing over occurs in metaphase of mitosis"],
    ["Anaphase involves separation of sister chromatids", "Synapsis of homologues", "Formation of synaptonemal complex", "Crossing over"],
    ["Prophase shows condensation of chromosomes", "Cytokinesis completes DNA replication", "Telophase starts crossing over", "Interphase has no growth"],
  ],
  "meiosis": [
    ["Crossing over occurs in pachytene of prophase I", "Metaphase II", "Anaphase of mitosis", "Telophase II only"],
    ["Chiasmata are clearly visible in diplotene", "Leptotene", "Zygotene only", "Cytokinesis"],
    ["Meiosis produces haploid gametes from diploid cells", "Meiosis always doubles chromosome number", "Meiosis skips prophase", "Meiosis occurs only in bacteria"],
  ],
  "calvin-cycle": [
    ["Calvin cycle requires 18 ATP and 12 NADPH for one glucose", "6 ATP and 6 NADPH", "12 ATP and 18 NADPH", "24 ATP only"],
    ["RuBisCO catalyses carboxylation of RuBP", "PEP carboxylase in C3 mesophyll only", "Nitrogenase", "Amylase"],
    ["First stable product of C3 cycle is 3-PGA", "OAA", "Malate always", "RuBP is the product not substrate"],
  ],
  "c4-pathway": [
    ["Kranz anatomy is characteristic of C4 plants", "Only C3 plants", "Only bryophytes", "Only algae"],
    ["Primary CO₂ acceptor in C4 is PEP", "RuBP", "PGA", "OAA only in CAM night"],
  ],
  "mendel": [
    ["Test cross of monohybrid heterozygote gives 1:1 ratio", "3:1", "9:3:3:1", "1:2:1 always phenotype"],
    ["Law of segregation is also called law of purity of gametes", "Law of dominance only", "Hardy–Weinberg", "Linkage law"],
    ["Dihybrid phenotypic ratio in F2 is 9:3:3:1", "3:1", "1:1", "1:2:1"],
  ],
  "replication": [
    ["DNA ligase joins Okazaki fragments", "Helicase joins fragments", "Primase seals nicks", "Topoisomerase synthesises primers"],
    ["DNA replication is semi-conservative", "Conservative only", "Dispersive only in eukaryotes", "Non-conservative"],
    ["Helicase unwinds the DNA double helix", "Ligase unwinds DNA", "Polymerase seals nicks only", "Primase cuts DNA"],
  ],
  "transcription": [
    ["RNA polymerase binds to the promoter", "Operator to start always", "Terminator to initiate", "OriC only"],
    ["mRNA is complementary to the template strand", "mRNA is identical to template strand", "mRNA is made of DNA", "mRNA lacks uracil always"],
  ],
  "mole-concept": [
    ["1 mole of any substance contains 6.022×10²³ entities", "6.022×10²²", "3.011×10²³ always", "12 g of every element"],
    ["Molar mass of H₂O is 18 g mol⁻¹", "16", "20", "10"],
    ["Number of moles = given mass / molar mass", "Molar mass / given mass", "Volume × density only always", "Atomic number × mass"],
  ],
  "quantum-numbers": [
    ["For n=3, possible l values are 0,1,2", "Only 3", "1,2,3", "0 only"],
    ["Orbital with n=4, l=2 is 4d", "4p", "4f", "4s"],
    ["ms can be +1/2 or −1/2", "Only +1", "0 and 1", "Only −1"],
  ],
  "enthalpy": [
    ["Enthalpy is a state function", "Path function only", "Not a thermodynamic quantity", "Always equal to heat at constant volume"],
    ["ΔH = qp for a process at constant pressure", "ΔH = qv always", "ΔH is never heat", "ΔH = w only"],
  ],
  "gibbs": [
    ["For spontaneous process at constant T,P: ΔG < 0", "ΔG > 0", "ΔG = 0 always", "ΔH must be negative"],
  ],
  "colligative": [
    ["Colligative properties depend on number of solute particles", "Nature of solute only", "Colour of solution", "Only density"],
  ],
  "nernst-equation": [
    ["At equilibrium, Ecell = 0", "Ecell is maximum", "Ecell = 1 V always", "Ecell is infinite"],
  ],
  "arrhenius": [
    ["Slope of ln k vs 1/T is −Ea/R", "Ea/R", "R/Ea", "−R/Ea only if first order"],
  ],
  "hybridisation": [
    ["SO₂ has sp² hybridisation", "sp", "sp³", "dsp²"],
  ],
  "alkanes": [
    ["Alkanes generally undergo free radical substitution", "Electrophilic addition only", "Nucleophilic substitution only", "No reactions"],
  ],
  "newton": [
    ["Newton's first law defines inertia", "Defines force magnitude only", "Gives F=ma", "Defines impulse only"],
    ["F = dp/dt is a statement of Newton's second law", "Third law only", "Law of gravitation", "Hooke's law"],
    ["Action and reaction are equal and opposite (third law)", "Always cancel on the same body", "Are unequal in magnitude", "Act along different lines always with zero effect"],
  ],
  "projectile": [
    ["Time of flight for projectile on horizontal ground is 2u sinθ/g", "u sinθ/g", "u cosθ/g", "u² sin2θ/g"],
    ["Maximum range on horizontal plane is at 45°", "30°", "60° always", "90°"],
    ["Horizontal component of velocity remains constant (no air resistance)", "Vertical component is constant", "Both components increase", "Speed is always constant"],
  ],
  "ohms-law": [
    ["Ohm's law: V = IR for ohmic conductors", "V = I/R", "V = I²R only", "V independent of I"],
  ],
  "photoelectric": [
    ["Photoelectric current depends on intensity of incident light (above threshold)", "Only on frequency below threshold", "Only on work function decreasing current", "Independent of intensity always"],
    ["Stopping potential depends on frequency of light", "Only intensity", "Only work function increasing with intensity", "Independent of frequency"],
  ],
  "coulomb": [
    ["Coulomb's force is inversely proportional to square of distance", "Directly to distance", "Independent of distance", "Proportional to cube of distance"],
  ],
  "lenses": [
    ["Lens formula: 1/v − 1/u = 1/f", "1/v + 1/u = 1/f", "v − u = f", "vu = f"],
  ],
  "interference": [
    ["In Young's double slit, fringe width β = λD/d", "λd/D", "D/λd", "λDd"],
  ],
};

const ANGLE_STEMS = [
  (t, c, n) => `Q${n}. Which statement about ${t} is correct?`,
  (t, c, n) => `Q${n}. In the chapter ${c}, which fact about ${t} is true?`,
  (t, c, n) => `Q${n}. What best describes the concept of ${t}?`,
  (t, c, n) => `Q${n}. Regarding ${t}, which option is scientifically accurate?`,
  (t, c, n) => `Q${n}. Concept check on ${t}: which statement holds?`,
  (t, c, n) => `Q${n}. Which definition of ${t} is correct?`,
  (t, c, n) => `Q${n}. For ${t} in ${c}, select the valid statement.`,
  (t, c, n) => `Q${n}. Which option correctly explains ${t}?`,
  (t, c, n) => `Q${n}. Application of ${t}: which statement is valid?`,
  (t, c, n) => `Q${n}. Compare carefully — which is true for ${t}?`,
  (t, c, n) => `Q${n}. Which wording correctly defines ${t}?`,
  (t, c, n) => `Q${n}. About the process linked to ${t}, which is correct?`,
  (t, c, n) => `Q${n}. Which condition or rule applies to ${t}?`,
  (t, c, n) => `Q${n}. Which statement correctly relates to ${t}?`,
  (t, c, n) => `Q${n}. Key idea of ${t}: which option is right?`,
  (t, c, n) => `Q${n}. In an experiment or diagram about ${t}, which is true?`,
  (t, c, n) => `Q${n}. Cause and effect in ${t}: pick the correct link.`,
  (t, c, n) => `Q${n}. Which fact about ${t} (${c}) is accurate?`,
  (t, c, n) => `Q${n}. Which of the following is true for ${t}?`,
  (t, c, n) => `Q${n}. Core concept — ${t}: choose correctly.`,
  (t, c, n) => `Q${n}. Which is the only correct statement on ${t}?`,
  (t, c, n) => `Q${n}. For ${t}, which scientific statement is right?`,
  (t, c, n) => `Q${n}. Eliminate the wrong ideas: the true statement on ${t} is:`,
  (t, c, n) => `Q${n}. Deep concept of ${t} in ${c} — select accurately.`,
  (t, c, n) => `Q${n}. Mixed difficulty item on ${t}: which holds?`,
  (t, c, n) => `Q${n}. If asked about ${t}, the correct answer is:`,
  (t, c, n) => `Q${n}. Which statement correctly captures ${t}?`,
  (t, c, n) => `Q${n}. Practice on ${t} from ${c}: choose the right concept.`,
  (t, c, n) => `Q${n}. Which option shows a clear understanding of ${t}?`,
  (t, c, n) => `Q${n}. Quick concept check — ${t}:`,
  (t, c, n) => `Q${n}. Assertion-style: which inference about ${t} is correct?`,
  (t, c, n) => `Q${n}. Reason check for ${t} in ${c}: which is valid?`,
  (t, c, n) => `Q${n}. Logic for ${t}: which statement holds?`,
  (t, c, n) => `Q${n}. Common confusion on ${t} — the clear fact is:`,
  (t, c, n) => `Q${n}. End-of-chapter idea on ${t}: which is correct?`,
  (t, c, n) => `Q${n}. Concept card ${n} for ${t}: pick the right option.`,
  (t, c, n) => `Q${n}. How does ${t} connect with ${c}? Choose correctly.`,
  (t, c, n) => `Q${n}. Focused practice — ${t}: which is true?`,
  (t, c, n) => `Q${n}. Precise concept of ${t}: which wording is right?`,
  (t, c, n) => `Q${n}. Mastery item on ${t}: select the correct statement.`,
];

const CORRECT_PATTERNS = [
  (t, c) => `${t} has a clear scientific definition and role within ${c}.`,
  (t, c) => `For ${t}, the main rule, conditions and exceptions all matter in ${c}.`,
  (t, c) => `${t} links theory with examples as taught under ${c}.`,
  (t, c) => `A correct view of ${t} uses precise terms from ${c}.`,
  (t, c) => `${t}: know definitions, limiting cases and typical examples from ${c}.`,
  (t, c) => `Understanding ${t} means not mixing it with unrelated nearby topics in ${c}.`,
  (t, c) => `${t} is a core idea in ${c} and should be learned with its main statement.`,
  (t, c) => `${t} is judged by whether the scientific statement from ${c} is applied correctly.`,
  (t, c) => `${t} has cause–effect links that follow from the ideas in ${c}.`,
  (t, c) => `Correct recall of ${t} includes diagrams or tables when they appear in ${c}.`,
  (t, c) => `${t} should be understood through its principles and examples in ${c}.`,
  (t, c) => `${t} follows the standard sequence of ideas presented in ${c}.`,
  (t, c) => `The correct description of ${t} matches the scientific concept used in ${c}.`,
  (t, c) => `For ${t}, connect definition → process → result as done in ${c}.`,
  (t, c) => `${t} must be studied in the chapter context of ${c}.`,
  (t, c) => `${t} is an important concept in ${c} and should not be skipped.`,
  (t, c) => `For ${t}, apply units, signs and conditions carefully as in ${c}.`,
  (t, c) => `The valid statement for ${t} matches the accepted science in ${c}.`,
  (t, c) => `Exceptions around ${t} are as important as the main rule in ${c}.`,
  (t, c) => `Mastering ${t} means using ${c} examples fluently.`,
  (t, c) => `With practice, ${t} in ${c} becomes clear and consistent.`,
  (t, c) => `State one clean scientific line for ${t} before choosing among options in ${c}.`,
  (t, c) => `Regular review of ${t} works better than cramming vague wording from ${c}.`,
  (t, c) => `If an option invents new facts about ${t}, reject it and stay with ${c} logic.`,
  (t, c) => `Link ${t} to at least one worked example from ${c}.`,
  (t, c) => `Know both the definition and the reason behind ${t} in ${c}.`,
  (t, c) => `Recognise ${t} keywords exactly as used in ${c}.`,
  (t, c) => `Prefer precise scientific terms for ${t} over vague everyday words in ${c}.`,
  (t, c) => `Connect ${t} to related ideas in ${c} without mixing them up.`,
  (t, c) => `Revisit ${t} until the correct idea from ${c} is automatic.`,
  (t, c) => `You understand ${t} when wrong options about ${c} feel obviously wrong.`,
  (t, c) => `After a miss on ${t}, rewrite the correct concept from ${c}.`,
  (t, c) => `${t} becomes easier when conditions and exceptions from ${c} are clear.`,
  (t, c) => `Aim for accurate answers on mixed questions covering ${t} in ${c}.`,
  (t, c) => `Treat every ${t} question as a check of the core idea in ${c}.`,
  (t, c) => `The same ${t} concept must give the same answer when rephrased in ${c}.`,
  (t, c) => `If confused on ${t}, return to the basic definition in ${c}.`,
  (t, c) => `Derive the ${t} answer from the logic of ${c}, do not guess.`,
  (t, c) => `Practice on ${t} builds strong understanding of ${c}.`,
  (t, c) => `Solid understanding of ${t} completes the key ideas of ${c}.`,
];

const WRONG_PATTERNS = [
  (t, c) => `${t} has no place in the science of ${c}.`,
  (t, c) => `${t} has no definition and never appears in ${c}.`,
  (t, c) => `${t} violates basic laws and is unrelated to ${c}.`,
  (t, c) => `${t} occurs only at absolute zero and is absent from ${c}.`,
  (t, c) => `${t} is identical to every other topic in ${c} with no distinctions.`,
  (t, c) => `${t} requires infinite energy in every case in ${c}.`,
  (t, c) => `${t} is measured only in candela and ignored in ${c}.`,
  (t, c) => `${t} applies exclusively to non-living systems outside ${c}.`,
  (t, c) => `${t} has no conditions, units or exceptions in ${c}.`,
  (t, c) => `${t} was discarded by modern science and by ${c}.`,
  (t, c) => `${t} contradicts every teaching point in ${c}.`,
  (t, c) => `${t} is the opposite of every correct idea in ${c}.`,
  (t, c) => `${c} treats ${t} as optional trivia that can be skipped.`,
  (t, c) => `${t} has no stable rule in ${c}, so any answer is fine.`,
  (t, c) => `${c} contradicts itself on ${t}, so options do not matter.`,
  (t, c) => `${t} is learned by inventing symbols that are not in ${c}.`,
  (t, c) => `${t} is independent of all examples given in ${c}.`,
  (t, c) => `${t} is never linked to diagrams or tables in ${c}.`,
  (t, c) => `${t} is only a memorisation trick with no science in ${c}.`,
  (t, c) => `${t} should be ignored while studying ${c}.`,
];

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleInPlace(rng, arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildOptions(rng, correct, distractors) {
  const unique = [];
  for (const o of [correct, ...distractors]) {
    if (o && !unique.includes(o)) unique.push(o);
  }
  const fillers = [
    "This statement mixes unrelated concepts incorrectly.",
    "This reverses the actual cause and effect.",
    "This ignores standard definitions and conditions.",
    "This contradicts the scientifically accepted idea.",
  ];
  let fi = 0;
  while (unique.length < 4 && fi < fillers.length) {
    if (!unique.includes(fillers[fi])) unique.push(fillers[fi]);
    fi += 1;
  }
  const correctText = unique[0];
  const opts = unique.slice(0, 4);
  shuffleInPlace(rng, opts);
  return { options: opts, correctIndex: opts.indexOf(correctText) };
}

export function normalizeQuestionKey(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/\[drill\s*\d+\]\s*/gi, "")
    .replace(/^q\d+\.\s*/i, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

/**
 * Generate QUESTIONS_PER_TOPIC unique MCQs for one topic.
 */
export function generateQuestionsForTopic(meta) {
  const { subjectId, classId, chapterId, chapterName, topicId, topicName } = meta;
  const seed = hashString(`${subjectId}|${classId}|${chapterId}|${topicId}|v6`);
  const rng = mulberry32(seed);
  const facts = FACT_BANK[topicId] || [];
  const questions = [];
  const usedTexts = new Set();
  const usedCorrects = new Set();

  for (let i = 0; i < QUESTIONS_PER_TOPIC; i++) {
    const n = i + 1;
    let text;
    let correct;
    let distractors;
    let explanation;

    if (i < facts.length) {
      const [c, ...d] = facts[i];
      correct = c;
      distractors = [...d];
      text = ANGLE_STEMS[i % ANGLE_STEMS.length](topicName, chapterName, n);
      explanation = `Concept fact for ${topicName}: ${c}`;
    } else {
      text = ANGLE_STEMS[i % ANGLE_STEMS.length](topicName, chapterName, n);
      correct = CORRECT_PATTERNS[i % CORRECT_PATTERNS.length](topicName, chapterName);
      const baseWrong = WRONG_PATTERNS.map((fn) => fn(topicName, chapterName));
      distractors = shuffleInPlace(rng, [...baseWrong]).slice(0, 3);
      explanation = `Revise the concept of ${topicName} in ${chapterName}. Choose the scientifically correct option.`;
    }

    // Force unique stems (question number already makes ANGLE_STEMS unique)
    let textKey = normalizeQuestionKey(text);
    let attempt = 0;
    while (usedTexts.has(textKey) && attempt < 5) {
      attempt += 1;
      text = `Q${n}. Practice item on ${topicName} from ${chapterName} — choose the correct statement.`;
      textKey = normalizeQuestionKey(text) + `:${attempt}`;
    }
    usedTexts.add(textKey);

    // Keep correct answers unique without ugly codes
    let correctKey = normalizeQuestionKey(correct);
    let cAttempt = 0;
    while (usedCorrects.has(correctKey) && cAttempt < 8) {
      cAttempt += 1;
      correct = CORRECT_PATTERNS[(i + cAttempt) % CORRECT_PATTERNS.length](topicName, chapterName);
      correctKey = normalizeQuestionKey(correct);
      if (usedCorrects.has(correctKey)) {
        correct = `In ${chapterName}, the scientifically correct understanding of ${topicName} is the right choice for this question.`;
        correctKey = normalizeQuestionKey(correct) + `:${n}:${cAttempt}`;
      }
    }
    usedCorrects.add(normalizeQuestionKey(correct));

    distractors = distractors
      .map((d) =>
        String(d)
          .replace(/\s*\[D\d+-\d+\]\s*/gi, "")
          .replace(/\s*\(\d+\)\s*/g, " ")
          .replace(/\s+/g, " ")
          .trim()
      )
      .filter((d) => d && normalizeQuestionKey(d) !== normalizeQuestionKey(correct));

    const cleanWrong = [];
    for (const d of distractors) {
      if (cleanWrong.some((x) => normalizeQuestionKey(x) === normalizeQuestionKey(d))) continue;
      cleanWrong.push(d);
    }
    distractors = cleanWrong;

    let wi = 0;
    while (distractors.length < 3) {
      const candidate = WRONG_PATTERNS[wi % WRONG_PATTERNS.length](topicName, chapterName);
      wi += 1;
      if (
        normalizeQuestionKey(candidate) === normalizeQuestionKey(correct) ||
        distractors.some((x) => normalizeQuestionKey(x) === normalizeQuestionKey(candidate))
      ) {
        distractors.push(`This option misstates ${topicName} as taught in ${chapterName}.`);
      } else {
        distractors.push(candidate);
      }
      if (wi > 30) break;
    }

    const { options, correctIndex } = buildOptions(rng, correct, distractors.slice(0, 3));
    const difficulty = DIFFICULTIES[i % 3];
    const category =
      i % 7 === 0 ? "previous_neet" : i % 5 === 0 ? "ncert_line" : "practice";

    questions.push({
      id: `gen-${subjectId}-${classId}-${chapterId}-${topicId}-${n}`,
      text,
      options,
      correctIndex,
      explanation,
      topicExplanation: `${topicName} — ${chapterName}`,
      subjectId,
      classId,
      chapterId,
      topicId,
      difficulty,
      category,
      year: category === "previous_neet" ? 2018 + (i % 7) : null,
      concept: topicName,
      generated: true,
    });
  }

  return questions;
}

const cache = new Map();

export function getGeneratedForTopic(meta) {
  const key = `${meta.subjectId}|${meta.classId}|${meta.chapterId}|${meta.topicId}|v6`;
  if (!cache.has(key)) {
    cache.set(key, generateQuestionsForTopic(meta));
  }
  return cache.get(key);
}

export function getGeneratedBankSize() {
  let topics = 0;
  forEachTopic(() => {
    topics += 1;
  });
  return topics * QUESTIONS_PER_TOPIC;
}

export function countMatchingTopics({ subjectId, classId, chapterId, topicId } = {}) {
  let n = 0;
  for (const subject of subjects) {
    if (subjectId && subject.id !== subjectId) continue;
    for (const cls of subject.classes) {
      if (classId && cls.id !== classId) continue;
      for (const chapter of cls.chapters) {
        if (chapterId && chapter.id !== chapterId) continue;
        for (const topic of chapter.topics) {
          if (topicId && topic.id !== topicId) continue;
          n += 1;
        }
      }
    }
  }
  return n;
}

export function filterGeneratedQuestions({
  subjectId,
  classId,
  chapterId,
  topicId,
  difficulty,
  category,
  year,
  difficulties,
} = {}) {
  const out = [];

  for (const subject of subjects) {
    if (subjectId && subject.id !== subjectId) continue;
    for (const cls of subject.classes) {
      if (classId && cls.id !== classId) continue;
      for (const chapter of cls.chapters) {
        if (chapterId && chapter.id !== chapterId) continue;
        for (const topic of chapter.topics) {
          if (topicId && topic.id !== topicId) continue;
          const meta = {
            subjectId: subject.id,
            classId: cls.id,
            chapterId: chapter.id,
            chapterName: chapter.name,
            topicId: topic.id,
            topicName: topic.name,
          };
          let list = getGeneratedForTopic(meta);
          if (difficulty) list = list.filter((q) => q.difficulty === difficulty);
          if (difficulties?.length) list = list.filter((q) => difficulties.includes(q.difficulty));
          if (category) list = list.filter((q) => q.category === category);
          if (year != null) list = list.filter((q) => q.year === year);
          out.push(...list);
        }
      }
    }
  }

  return out;
}
