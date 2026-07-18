import { subjects } from "../data/subjects";

/**
 * Longer, beginner-friendly topic notes shown when an answer is wrong.
 */
const TOPIC_NOTES = {
  q1: "Every organelle has a job. Mitochondria run cellular respiration and make ATP (energy currency of the cell). That is why they are called the powerhouse. Ribosomes make proteins, Golgi packages materials, and lysosomes digest waste — none of those produce most of the cell's ATP.",
  q2: "Protein synthesis means building proteins from amino acids. This happens on ribosomes (free in cytoplasm or on rough ER). Lysosomes digest, vacuoles store, and centrosomes help in cell division — they do not assemble proteins.",
  q3: "The plasma membrane is described by the fluid mosaic model: a fluid lipid bilayer with proteins floating in it. Singer and Nicolson proposed this model. Hooke saw cells; Schwann & Schleiden gave cell theory; Watson & Crick explained DNA structure.",
  q4: "Lysosomes are membrane bags filled with hydrolytic (digestive) enzymes. They break down worn-out organelles and foreign particles. Oxidative enzymes are more typical of peroxisomes/mitochondria; pigments are for photosynthesis or blood — not lysosomes.",
  q5: "Prokaryotes (like bacteria) have no nuclear membrane. Their DNA sits in a region called the nucleoid. They still have ribosomes, a plasma membrane, and often a cell wall — so the missing feature is the membrane-bound nucleus.",
  q6: "In the stomach, pepsin digests proteins into peptides. Amylase digests starch (mouth/pancreas), lipase digests fats, and trypsin is a pancreatic protease that works in the small intestine — not the stomach.",
  q7: "Bile is made by liver cells and stored/concentrated in the gall bladder. It emulsifies fats so lipase can act better. The pancreas makes digestive enzymes; the stomach makes acid and pepsin — not bile.",
  q8: "Almost all nutrient absorption happens in the small intestine. Villi and microvilli hugely increase surface area. The stomach mainly digests; the large intestine absorbs water/minerals; the oesophagus only transports food.",
  q9: "Pancreatic juice contains trypsin, chymotrypsin, and carboxypeptidase (protein-digesting). Pepsin is made by the stomach (gastric glands), so it is not a pancreatic enzyme.",
  q10: "Succus entericus means intestinal juice from intestinal glands (crypts of Lieberkühn). It contains enzymes that finish digestion. Liver makes bile; pancreas makes pancreatic juice; salivary glands make saliva.",
  q11: "Mendel's law of segregation: the two alleles of a gene separate when gametes form, so each gamete gets only one allele. That is why it is also called the law of purity of gametes. Independent assortment is a different law about different gene pairs.",
  q12: "A test cross crosses an organism of unknown genotype with a homozygous recessive. The offspring ratios reveal whether the unknown parent was homozygous or heterozygous. It does not mainly measure mutation rate or chromosome number.",
  q13: "Enthalpy change ΔH tells heat absorbed or released at constant pressure. Endothermic = system absorbs heat → ΔH is positive. Exothermic releases heat → ΔH is negative.",
  q14: "Entropy (S) measures disorder/randomness. Its SI unit is J K⁻¹ mol⁻¹ (joule per kelvin per mole). Higher entropy means more disordered arrangements of particles.",
  q15: "At constant temperature and pressure, Gibbs free energy decides spontaneity: ΔG < 0 means spontaneous, ΔG = 0 means equilibrium, ΔG > 0 means non-spontaneous. ΔH alone is not enough to decide.",
  q16: "Remember the formula: ΔG = ΔH − TΔS. Temperature (T) is in kelvin. This links enthalpy and entropy to free energy.",
  q17: "Alkanes are saturated (only single bonds), so they do not easily add atoms across a bond. Their typical reaction is free-radical substitution (e.g., halogenation). Addition is for alkenes/alkynes.",
  q18: "Markovnikov's rule is for addition of HX to an unsymmetrical alkene: H goes to the carbon with more hydrogens, and X goes to the more substituted carbon. It is not about alkane halogenation.",
  q19: "Newton's first law is the law of inertia: a body stays at rest or in uniform motion unless a net external force acts. Second law relates force and acceleration; third is action–reaction.",
  q20: "Action and reaction are equal and opposite, but they act on two different bodies. Therefore they do not cancel on the same object. Cancellation only happens for forces on one body.",
  q21: "Force unit in SI is the newton (N). 1 N = 1 kg·m/s². Dyne is CGS; joule is energy; watt is power.",
  q22: "Friction always opposes relative motion (or the tendency of relative motion) between surfaces. It does not always act opposite to the direction you intend if you carefully define relative slip tendency.",
  q23: "Coulomb's law gives electrostatic force between two point charges at rest. It is not a law for magnetic poles alone or for only moving charges (moving charges also involve magnetism).",
  q24: "In electrostatics, excess charge on a conductor resides on the outer surface. Inside the conducting material (and inside a hollow charged spherical shell), electric field is zero.",
  q25: "Electric potential is energy per unit charge. Its SI unit is the volt (V). 1 V = 1 J/C. Coulomb is charge; farad is capacitance; newton is force.",
  q26: "Skin makes vitamin D when exposed to sunlight (UV). Vitamin A is from diet (vision), B12 from animal foods/microbes, C from fruits — they are not synthesised by sunlight in the skin like D.",
  q27: "At 25°C, pure water has [H⁺] = 10⁻⁷ M, so pH = 7 (neutral). Acidic < 7, basic > 7. Temperature can shift neutrality slightly, but the standard school answer is 7.",
  q28: "Work W = F s cosθ. If force and displacement are perpendicular, θ = 90°, cos90° = 0, so work is zero (e.g., centripetal force in uniform circular motion does no work).",
  q29: "The nephron is the kidney's structural and functional unit (filtration, reabsorption, secretion). Neuron is for nervous system; alveolus for lungs; hepatocyte is a liver cell.",
  q30: "Light is fastest in vacuum (≈ 3 × 10⁸ m/s). In water, glass, or diamond it slows down because of the medium's optical density. Diamond has a high refractive index, so light is slowest there among common examples.",
};

export function getTopicLabels(question) {
  const subject = subjects.find((s) => s.id === question.subjectId);
  let chapterName = question.chapterId;
  let topicName = question.topicId;
  let className = question.classId;

  if (subject) {
    for (const cls of subject.classes) {
      if (cls.id === question.classId) className = cls.name;
      const ch = cls.chapters.find((c) => c.id === question.chapterId);
      if (ch) {
        chapterName = ch.name;
        const topic = ch.topics.find((t) => t.id === question.topicId);
        if (topic) topicName = topic.name;
      }
    }
  }

  return {
    subjectName: subject?.name || question.subjectId,
    className,
    chapterName,
    topicName,
  };
}

/**
 * Clear topic explanation used when the student answers incorrectly.
 */
export function getClearTopicExplanation(question) {
  const labels = getTopicLabels(question);
  const correct = question.options[question.correctIndex];
  const note = TOPIC_NOTES[question.id] || question.topicExplanation;

  const body = note
    ? note
    : [
        question.concept ? `Key idea: ${question.concept}` : null,
        question.explanation,
        `Correct answer: ${correct}. Review ${labels.chapterName} → ${labels.topicName}.`,
      ]
        .filter(Boolean)
        .join(" ");

  return {
    title: `Topic explained: ${labels.topicName}`,
    subtitle: `${labels.subjectName} · ${labels.chapterName}`,
    body,
    correct,
    labels,
  };
}
