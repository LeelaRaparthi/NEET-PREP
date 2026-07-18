/**
 * Builds previous-year NEET/AIPMT-style question bank (2000–2026).
 * Educational demo MCQs aligned to NCERT — not verbatim copyrighted papers.
 * Run: node scripts/buildPreviousNeetBank.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outFile = path.join(__dirname, "..", "src", "data", "previousNeetBank.js");

/**
 * Compact stems:
 * [subjectId, classId, chapterId, topicId, difficulty, text, A, B, C, D, correctIndex, explanation]
 */
const STEMS = [
  // ===== BIOLOGY =====
  ["biology","bio-11","cell-unit","cell-organelles","Easy","Which organelle is called the powerhouse of the cell?","Ribosome","Mitochondria","Golgi body","Lysosome",1,"Mitochondria produce ATP by aerobic respiration."],
  ["biology","bio-11","cell-unit","cell-membrane","Medium","Fluid mosaic model of plasma membrane was proposed by:","Robertson","Singer and Nicolson","Davson and Danielli","Overton",1,"Singer and Nicolson (1972) proposed the fluid mosaic model."],
  ["biology","bio-11","cell-unit","prokaryotic","Medium","Mesosome in a bacterial cell is:","A plastid","An extension of plasma membrane","A mitochondrion","A Golgi body",1,"Mesosomes are infoldings of the plasma membrane in prokaryotes."],
  ["biology","bio-11","biomolecules","enzymes","Medium","The Michaelis constant Km is equal to:","½ Vmax","[S] at ½ Vmax","Vmax","[E]",1,"Km is substrate concentration at half-maximal velocity."],
  ["biology","bio-11","biomolecules","proteins","Easy","Most abundant protein in the animal world is:","Haemoglobin","Collagen","Insulin","Keratin",1,"Collagen is the most abundant animal protein."],
  ["biology","bio-11","cell-cycle","meiosis","Hard","Crossing over occurs during:","Leptotene","Zygotene","Pachytene","Diplotene",2,"Crossing over takes place in pachytene of prophase I."],
  ["biology","bio-11","cell-cycle","mitosis","Easy","Chromosomes are arranged at the equator in:","Prophase","Metaphase","Anaphase","Telophase",1,"Metaphase plate alignment occurs in metaphase."],
  ["biology","bio-11","photosynthesis","calvin-cycle","Hard","How many ATP are required to synthesise one glucose in C3 cycle?","12","18","24","6",1,"18 ATP and 12 NADPH are needed for one glucose in Calvin cycle."],
  ["biology","bio-11","photosynthesis","c4-pathway","Medium","Kranz anatomy is found in:","C3 plants","C4 plants","CAM plants only","All algae",1,"C4 plants show Kranz anatomy."],
  ["biology","bio-11","photosynthesis","photorespiration","Hard","Photorespiration involves:","Only chloroplast","Chloroplast, peroxisome and mitochondria","Only mitochondria","Only cytosol",1,"Photorespiration pathway spans chloroplast, peroxisome and mitochondrion."],
  ["biology","bio-11","respiration-plants","glycolysis","Easy","Net gain of ATP in glycolysis per glucose is:","2","4","6","8",0,"Glycolysis yields net 2 ATP."],
  ["biology","bio-11","plant-growth","plant-hormones","Medium","Bolting in rosette plants is induced by:","Auxin","Gibberellin","Cytokinin","ABA",1,"Gibberellins induce bolting."],
  ["biology","bio-11","digestion-absorption","digestion","Medium","Intrinsic factor is required for absorption of:","Vitamin A","Vitamin B12","Vitamin C","Vitamin D",1,"Intrinsic factor from stomach is needed for B12 absorption."],
  ["biology","bio-11","breathing","transport-gases","Easy","Majority of CO₂ in blood is transported as:","Dissolved CO₂","Carbamino haemoglobin","Bicarbonate","Carboxyhaemoglobin",2,"About 70% CO₂ is carried as bicarbonate."],
  ["biology","bio-11","body-fluids","cardiac-cycle","Medium","First heart sound (lub) is due to:","Closure of semilunar valves","Closure of AV valves","Opening of AV valves","Filling of atria",1,"S1 is due to closure of mitral and tricuspid valves."],
  ["biology","bio-11","excretory","urine-formation","Medium","Maximum reabsorption of water occurs in:","PCT","DCT","Ascending limb only","Collecting duct only",0,"PCT reabsorbs the bulk of filtered water and solutes."],
  ["biology","bio-11","neural","neuron","Medium","Saltatory conduction occurs in:","Non-myelinated fibres","Myelinated fibres","Dendrites only","Cell body only",1,"Impulse jumps between nodes of Ranvier in myelinated axons."],
  ["biology","bio-11","chemical-coord","other-glands","Medium","Cretinism is caused by deficiency of:","Insulin","Thyroxine in infancy","GH in adult","ADH",1,"Hypothyroidism in infancy causes cretinism."],
  ["biology","bio-11","bio-classification","five-kingdom","Easy","Fungi differ from plants mainly by having:","Cellulose wall","Chitinous wall and absorptive nutrition","Chloroplasts","Autotrophy",1,"Fungi have chitinous walls and are heterotrophic."],
  ["biology","bio-11","plant-kingdom","algae","Medium","Agar is obtained from:","Green algae","Brown algae","Red algae","Blue-green algae",2,"Agar is obtained from red algae (e.g. Gelidium, Gracilaria)."],
  ["biology","bio-11","animal-kingdom","chordata","Medium","Notochord is present in:","All adults of vertebrates throughout life","Embryonic stage of all chordates","Only arthropods","Only molluscs",1,"Chordates have notochord at some stage of life."],
  ["biology","bio-12","sexual-plants","double-fertilisation","Medium","Triple fusion results in:","Zygote","Primary endosperm nucleus","Embryo sac","Integument",1,"Male gamete + polar nuclei → PEN → endosperm."],
  ["biology","bio-12","human-reproduction","menstrual-cycle","Easy","LH surge causes:","Menstruation","Ovulation","Implantation","Lactation",1,"LH surge triggers ovulation."],
  ["biology","bio-12","human-reproduction","gametogenesis","Medium","Polar bodies are formed during:","Spermatogenesis","Oogenesis","Fertilisation only","Cleavage only",1,"Oogenesis produces polar bodies."],
  ["biology","bio-12","reproductive-health","contraception","Medium","Copper-T mainly acts by:","Blocking GnRH permanently","Preventing fertilisation / implantation","Increasing FSH only","Inducing ovulation",1,"Cu²⁺ is spermicidal and alters uterine environment."],
  ["biology","bio-12","genetics","mendel","Easy","Phenotypic ratio of monohybrid test cross is:","3:1","1:1","9:3:3:1","1:2:1",1,"Tt × tt → 1:1."],
  ["biology","bio-12","genetics","genetic-disorders","Medium","Down syndrome is:","Trisomy 21","Monosomy X","Trisomy 18","XXY",0,"Down syndrome = 21 trisomy."],
  ["biology","bio-12","genetics","linkage","Hard","Complete linkage gives:","50% parental types","100% parental types","25% parental types","0% parental types",1,"No crossing over → only parental combinations."],
  ["biology","bio-12","molecular-basis","replication","Medium","Okazaki fragments are joined by:","Helicase","DNA ligase","Primase","Gyrase",1,"DNA ligase seals nicks between Okazaki fragments."],
  ["biology","bio-12","molecular-basis","transcription","Easy","RNA polymerase binds to:","Operator","Promoter","Enhancer only","Terminator to start",1,"Transcription initiates at the promoter."],
  ["biology","bio-12","molecular-basis","genetic-code","Medium","Genetic code is:","Overlapping and ambiguous","Non-overlapping, degenerate and nearly universal","Different in each tissue","Always overlapping",1,"Standard features of the genetic code."],
  ["biology","bio-12","molecular-basis","dna-fingerprint","Medium","VNTRs are used in:","ELISA","DNA fingerprinting","Widal test","PCR only for RNA",1,"Variable Number Tandem Repeats are used in fingerprinting."],
  ["biology","bio-12","evolution","hardy-weinberg","Hard","Hardy–Weinberg equilibrium requires all EXCEPT:","No mutation","No gene flow","Random mating","Strong natural selection",3,"Selection violates H–W assumptions."],
  ["biology","bio-12","evolution","natural-selection","Medium","Industrial melanism is an example of:","Directional selection","Genetic drift only","Bottleneck only","Founder effect only",0,"Peppered moth — directional selection."],
  ["biology","bio-12","human-health","immunity","Medium","Interferons are:","Antibacterial enzymes","Antiviral proteins","Digestive enzymes","Steroid hormones",1,"Interferons are antiviral proteins from infected cells."],
  ["biology","bio-12","human-health","aids-cancer","Hard","HIV has:","dsDNA only","ssRNA and reverse transcriptase","Only DNA polymerase","No genetic material",1,"HIV is a retrovirus with ssRNA and RT."],
  ["biology","bio-12","microbes","industrial-microbes","Easy","Citric acid is industrially produced by:","Lactobacillus","Aspergillus niger","Clostridium","Methanobacterium",1,"A. niger is used for citric acid."],
  ["biology","bio-12","biotech-principles","tools-biotech","Medium","Restriction enzymes cut DNA at:","Random sites","Specific recognition sequences","Only RNA","Histones only",1,"REs recognise specific palindromic sequences."],
  ["biology","bio-12","biotech-apps","bt-crops","Easy","Bt toxin gene is obtained from:","Agrobacterium","Bacillus thuringiensis","E. coli","TMV",1,"cry genes from B. thuringiensis."],
  ["biology","bio-12","ecosystem","energy-flow","Easy","Energy flow in an ecosystem is:","Cyclic","Unidirectional","Bidirectional","Random",1,"Energy flow is unidirectional."],
  ["biology","bio-12","ecosystem","ecological-pyramids","Medium","Pyramid of energy is always:","Inverted","Upright","Both","Absent in aquatic systems",1,"Energy pyramid is always upright."],
  ["biology","bio-12","biodiversity","conservation","Medium","Sacred groves are an example of:","Ex-situ conservation","In-situ conservation","Cryopreservation","Zoo",1,"Sacred groves protect biodiversity in situ."],
  ["biology","bio-12","environment-issues","greenhouse-ozone","Easy","Montreal Protocol is related to:","Biodiversity","Ozone-depleting substances","Wetlands","Carbon trading only",1,"Montreal Protocol controls ODS."],
  ["biology","bio-11","morphology-plants","inflorescence-flower","Medium","In an epigynous flower, ovary is:","Superior","Inferior","Half-inferior only in rose","Absent",1,"Epigynous flower has inferior ovary."],
  ["biology","bio-11","anatomy-plants","secondary-growth","Medium","Cork cambium is a:","Apical meristem","Intercalary meristem","Lateral meristem","Primary meristem only",2,"Phellogen is a lateral meristem."],
  ["biology","bio-11","locomotion","muscles","Easy","Red muscle fibres are rich in:","Myoglobin and mitochondria","Only glycogen","Lactic acid always","No mitochondria",0,"Red fibres are aerobic with myoglobin and mitochondria."],
  ["biology","bio-11","neural","sense-organs","Easy","Blind spot of the eye has:","Only cones","Only rods","No photoreceptors","Maximum visual acuity",2,"Optic disc lacks rods and cones."],
  ["biology","bio-12","genetics","incomplete-codominance","Medium","AB blood group is an example of:","Incomplete dominance","Codominance","Epistasis","Pleiotropy",1,"IA and IB are codominant."],
  ["biology","bio-12","molecular-basis","translation","Medium","Stop codons are:","AUG, GUG","UAA, UAG, UGA","UUU, UUC","AAA, AAG",1,"UAA, UAG and UGA are termination codons."],
  ["biology","bio-11","transport-plants","transpiration","Medium","Transpiration pull theory for ascent of sap was given by:","Dixon and Jolly","Sachs","Went","Darwin",0,"Cohesion–tension / transpiration pull — Dixon and Jolly."],

  // ===== CHEMISTRY =====
  ["chemistry","chem-11","basic-concepts","mole-concept","Easy","Number of molecules in 11.2 L O₂ at STP is:","6.022×10²³","3.011×10²³","1.506×10²³","12.044×10²³",1,"11.2 L = 0.5 mol → 0.5 NA molecules."],
  ["chemistry","chem-11","structure-atom","quantum-numbers","Medium","Orbital with n=4, l=2 is:","4p","4d","4f","4s",1,"l=2 corresponds to d orbital."],
  ["chemistry","chem-11","structure-atom","electronic-config","Medium","Electronic configuration of Cr (Z=24) is:","[Ar] 4s² 3d⁴","[Ar] 4s¹ 3d⁵","[Ar] 4s² 3d⁵","[Ar] 3d⁶",1,"Cr has 4s¹ 3d⁵ due to extra stability."],
  ["chemistry","chem-11","periodic","trends","Easy","Ionisation enthalpy generally increases:","Down a group","Across a period","With atomic size always","Only in noble gases",1,"Across a period IE generally increases."],
  ["chemistry","chem-11","chemical-bonding","hybridisation","Medium","Hybridisation of carbon in ethyne is:","sp","sp²","sp³","dsp²",0,"Each C in C₂H₂ is sp hybridised."],
  ["chemistry","chem-11","chemical-bonding","mot","Hard","Bond order of O₂⁺ is:","2","2.5","1.5","3",1,"O₂⁺ has bond order 2.5."],
  ["chemistry","chem-11","chemical-bonding","vsepr","Medium","Shape of SF₄ according to VSEPR is:","Tetrahedral","See-saw","Square planar","Trigonal bipyramidal",1,"SF₄ has see-saw geometry (one lone pair)."],
  ["chemistry","chem-11","thermo","enthalpy","Medium","Hess's law is based on:","Path dependence of ΔH","State function nature of enthalpy","Kirchhoff's law only","Joule–Thomson effect",1,"Enthalpy depends only on initial and final states."],
  ["chemistry","chem-11","thermo","gibbs","Medium","For a spontaneous process at constant T and P:","ΔG > 0","ΔG < 0","ΔG = 0","ΔH always < 0",1,"Spontaneous ⇒ ΔG negative."],
  ["chemistry","chem-11","equilibrium","kc-kp","Hard","For N₂ + 3H₂ ⇌ 2NH₃, relation is:","Kp = Kc","Kp = Kc(RT)⁻²","Kp = Kc(RT)²","Kp = Kc(RT)",1,"Δn = −2 ⇒ Kp = Kc(RT)⁻²."],
  ["chemistry","chem-11","equilibrium","ph-buffer","Medium","pH of an acidic buffer is given by:","Henderson–Hasselbalch equation","Nernst equation","Arrhenius equation","Raoult's law",0,"pH = pKa + log([salt]/[acid])."],
  ["chemistry","chem-11","redox","oxidation-number","Easy","Oxidation number of Mn in KMnO₄ is:","+5","+6","+7","+4",2,"K(+1), 4O(−2) ⇒ Mn = +7."],
  ["chemistry","chem-11","s-block","alkali-metals","Hard","Most reducing alkali metal in aqueous solution is:","Na","K","Li","Cs",2,"Li has most negative E° due to high hydration enthalpy."],
  ["chemistry","chem-11","organic-basics","electronic-effects","Medium","Inductive effect is:","Permanent polarisation through σ bonds","Temporary only","Only in benzene","Same as resonance",0,"±I effect operates through sigma bonds."],
  ["chemistry","chem-11","hydrocarbons","alkanes","Easy","Alkanes generally undergo:","Electrophilic addition","Free radical substitution","Nucleophilic substitution","Electrophilic substitution only",1,"Alkanes typically show free radical substitution."],
  ["chemistry","chem-11","hydrocarbons","aromatic","Medium","Benzene undergoes electrophilic substitution rather than addition because:","It is unsaturated","It has high resonance stability","It has no π electrons","It is aliphatic",1,"Aromaticity / resonance stability favours substitution."],
  ["chemistry","chem-12","solutions","colligative","Medium","Van't Hoff factor i > 1 indicates:","Association","Dissociation","Ideal non-electrolyte","No solute",1,"Dissociation increases particle number → i > 1."],
  ["chemistry","chem-12","electrochemistry","nernst-equation","Medium","At equilibrium, Ecell is:","Maximum","Zero","1 V","Infinite",1,"At equilibrium E = 0 and ΔG = 0."],
  ["chemistry","chem-12","electrochemistry","galvanic-cells","Easy","In a galvanic cell, oxidation occurs at:","Cathode","Anode","Both electrodes equally","Salt bridge only",1,"Oxidation occurs at the anode."],
  ["chemistry","chem-12","chemical-kinetics","arrhenius","Hard","Slope of ln k vs 1/T plot is:","−Ea/R","Ea/R","R/Ea","−R/Ea",0,"ln k = ln A − Ea/RT."],
  ["chemistry","chem-12","chemical-kinetics","order-molecularity","Medium","Order of a reaction:","Always equals molecularity","Can be fractional","Always an integer","Always zero",1,"Order can be fractional; molecularity is integer."],
  ["chemistry","chem-12","surface-chemistry","colloids","Easy","Tyndall effect is shown by:","True solutions","Colloidal solutions","All gases","Ideal solutions only",1,"Colloids scatter light → Tyndall effect."],
  ["chemistry","chem-12","p-block-12","group15","Medium","Inert pair effect is least for:","N","P","As","Bi",0,"Inert pair effect increases down the group."],
  ["chemistry","chem-12","p-block-12","group17","Easy","Interhalogen compound among the following is:","Cl₂","ICl","O₂","N₂",1,"ICl is an interhalogen."],
  ["chemistry","chem-12","d-f-block","transition-elements","Medium","Zn is not regarded as a typical transition element because:","It is a metal","It has completely filled d orbitals in ground and common oxidation states","It forms colourless compounds only","Atomic number is low",1,"Zn: 3d¹⁰ in atom and Zn²⁺."],
  ["chemistry","chem-12","coordination","isomerism","Hard","[Co(NH₃)₅Br]SO₄ and [Co(NH₃)₅SO₄]Br are:","Linkage isomers","Ionisation isomers","Optical isomers","Ligand isomers",1,"Different ions outside the coordination sphere → ionisation isomerism."],
  ["chemistry","chem-12","coordination","nomenclature","Medium","Oxidation number of Co in [Co(NH₃)₄Cl₂]⁺ is:","+1","+2","+3","0",2,"4 NH₃ neutral, 2 Cl⁻ → Co must be +3 for overall +1."],
  ["chemistry","chem-12","haloalkanes","reactions-halo","Medium","Which is most reactive in SN1 among alkyl halides of same alkyl group?","R–F","R–Cl","R–Br","R–I",3,"C–I bond is weakest → R–I most reactive in SN1."],
  ["chemistry","chem-12","alcohols-phenols","phenols","Medium","Phenol is more acidic than ethanol because:","Phenoxide ion is resonance stabilised","Ethanol has H-bonding only","Phenol has no OH","Ethanol is aromatic",0,"Phenoxide resonance stabilisation increases acidity."],
  ["chemistry","chem-12","aldehydes-ketones","aldehydes","Easy","Tollens' reagent is used to detect:","Ketones only","Aldehydes","Alkanes","Ethers",1,"Tollens' test is for aldehydes (silver mirror)."],
  ["chemistry","chem-12","amines","reactions-amines","Medium","Carbylamine test is given by:","Secondary amines","Primary amines","Tertiary amines","Quaternary salts",1,"Primary amines give offensive isocyanide in carbylamine test."],
  ["chemistry","chem-12","biomolecules-chem","carbs","Easy","Glucose on oxidation with bromine water gives:","Saccharic acid","Gluconic acid","Glucaric acid only via HNO₃","Mucic acid",1,"Br₂ water oxidises aldehyde of glucose to gluconic acid."],
  ["chemistry","chem-11","hydrogen","water-h2o2","Medium","H₂O₂ acts as:","Only oxidising agent","Only reducing agent","Both oxidising and reducing agent","Neither",2,"H₂O₂ can act as both oxidising and reducing agent."],
  ["chemistry","chem-12","polymers","commercial-polymers","Easy","Nylon-6,6 is an example of:","Addition polymer","Condensation polymer","Homopolymer only from ethene","Natural rubber",1,"Nylon-6,6 is a condensation polymer."],
  ["chemistry","chem-12","everyday-chemistry","drugs","Easy","Antacids are used to:","Increase acidity","Neutralise excess acid in stomach","Kill bacteria only","Increase enzyme activity",1,"Antacids neutralise excess HCl."],

  // ===== PHYSICS =====
  ["physics","phy-11","units-measurements","dimensions","Easy","Dimensional formula of force is:","[MLT⁻²]","[MLT⁻¹]","[ML²T⁻²]","[M⁰LT⁻²]",0,"F = ma → [MLT⁻²]."],
  ["physics","phy-11","motion-straight","equations-motion","Easy","For uniformly accelerated motion, v² = :","u² + 2as","u² − 2as","u + at","s = ut",0,"Third equation of motion: v² = u² + 2as."],
  ["physics","phy-11","motion-plane","projectile","Medium","Time of flight on horizontal ground is:","2u sinθ / g","u sinθ / g","u cosθ / g","u² sin2θ / g",0,"T = 2u sinθ / g."],
  ["physics","phy-11","motion-plane","projectile","Hard","Angle for maximum range on horizontal plane is:","30°","45°","60°","90°",1,"Rmax at 45° when landing height equals launch height."],
  ["physics","phy-11","laws-motion","newton","Easy","Newton's first law defines:","Force magnitude only","Inertia","Impulse only","Momentum conservation only",1,"First law is the law of inertia."],
  ["physics","phy-11","laws-motion","friction","Medium","Static friction is:","Always equal to μN","Self-adjusting up to a maximum μsN","Always kinetic","Independent of normal force",1,"Static friction adjusts up to μsN."],
  ["physics","phy-11","work-energy","collisions","Medium","In a perfectly elastic collision:","Only momentum conserved","Momentum and KE both conserved","Only KE conserved","Neither conserved",1,"Elastic: both momentum and kinetic energy conserved."],
  ["physics","phy-11","rotational","moment-inertia","Medium","MI of a thin ring about its central axis perpendicular to plane is:","MR²","½ MR²","⅔ MR²","¼ MR²",0,"For a thin ring/hoop about central axis: MR²."],
  ["physics","phy-11","gravitation","satellites","Medium","Escape velocity from Earth's surface is approximately:","8 km/s","11.2 km/s","3 km/s","15 km/s",1,"ve ≈ 11.2 km/s from Earth."],
  ["physics","phy-11","mechanical-fluids","bernoulli","Medium","Bernoulli's principle is based on:","Conservation of mass only","Conservation of energy for fluids","Pascal's law only","Archimedes principle only",1,"Bernoulli equation is energy conservation for ideal fluids."],
  ["physics","phy-11","thermal-properties","heat-transfer","Easy","Good absorbers of heat are:","Poor emitters","Good emitters","Neither","Only reflectors",1,"Kirchhoff's law: good absorbers are good emitters."],
  ["physics","phy-11","thermodynamics-phy","second-law","Medium","In a Carnot engine, efficiency depends on:","Working substance","Temperatures of source and sink","Pressure only","Volume only",1,"η = 1 − T2/T1 for Carnot engine."],
  ["physics","phy-11","oscillations","shm","Easy","In SHM, acceleration is maximum at:","Mean position","Extreme position","Everywhere same","Nowhere",1,"a = −ω²x is maximum at maximum displacement."],
  ["physics","phy-11","waves","doppler","Medium","Doppler effect is applicable to:","Sound only","Light only","Both sound and light","Neither",2,"Doppler effect occurs for both sound and electromagnetic waves."],
  ["physics","phy-12","electric-charges","coulomb","Easy","Coulomb's force varies with distance as:","1/r","1/r²","1/r³","r²",1,"F ∝ 1/r²."],
  ["physics","phy-12","electric-charges","gauss","Hard","Electric flux through a closed surface depends on:","Charge enclosed","Shape of surface only","Medium outside only","Size only always",0,"Gauss's law: flux = q_enclosed / ε₀."],
  ["physics","phy-12","electrostatics","capacitors","Medium","Capacitance of a parallel plate capacitor increases when:","Plate area decreases","Distance increases","Dielectric is inserted","Charge is removed only",2,"C = κ ε₀ A/d increases with dielectric."],
  ["physics","phy-12","current-electricity","ohms-law","Easy","Ohm's law is:","V = IR","V = I/R","V = I²R","V independent of I",0,"For ohmic conductors V = IR."],
  ["physics","phy-12","current-electricity","kirchhoff","Medium","Kirchhoff's junction rule is based on:","Conservation of energy","Conservation of charge","Ohm's law only","Coulomb's law",1,"Σ I = 0 at a junction — charge conservation."],
  ["physics","phy-12","moving-charges","biot-savart","Medium","Magnetic field due to a long straight current-carrying wire varies as:","1/r","1/r²","r","r²",0,"B = μ₀ I / (2π r)."],
  ["physics","phy-12","emi","faraday-law","Easy","Faraday's law relates induced emf to:","Magnetic flux change","Electric charge only","Resistance only","Capacitance",0,"ε = −dΦ/dt."],
  ["physics","phy-12","emi","lenz-law","Medium","Lenz's law is a consequence of:","Conservation of charge","Conservation of energy","Ohm's law","Coulomb's law",1,"Lenz's law follows from energy conservation."],
  ["physics","phy-12","ac","transformer","Easy","A transformer works on the principle of:","Self induction only","Mutual induction","Electrostatic induction","Photoelectric effect",1,"Transformers use mutual induction."],
  ["physics","phy-12","optics","lenses","Easy","Lens formula is:","1/v − 1/u = 1/f","1/v + 1/u = 1/f","v − u = f","vu = f",0,"Cartesian sign convention: 1/v − 1/u = 1/f."],
  ["physics","phy-12","optics","prism","Medium","Dispersion by a prism is due to:","Different speeds of colours in glass","Same refractive index for all colours","Diffraction only","Interference only",0,"μ depends on wavelength → dispersion."],
  ["physics","phy-12","wave-optics","interference","Hard","In YDSE, fringe width is:","λD/d","λd/D","D/λd","λDd",0,"β = λD/d."],
  ["physics","phy-12","dual-nature","photoelectric","Medium","Stopping potential depends on:","Intensity of light","Frequency of light","Both equally always","Neither",1,"Stopping potential depends on frequency (above threshold)."],
  ["physics","phy-12","dual-nature","de-broglie","Medium","de Broglie wavelength of a particle is:","h/p","p/h","hν","mc²",0,"λ = h/p."],
  ["physics","phy-12","atoms","bohr-model","Hard","In Bohr model, angular momentum is:","nh/2π","nh","h/2π only","n²h",0,"L = nh/2π."],
  ["physics","phy-12","nuclei","radioactivity","Medium","Half-life is the time in which:","All nuclei decay","Half the nuclei decay","Activity doubles","Mass becomes zero",1,"Half-life: half of radioactive nuclei decay."],
  ["physics","phy-12","semiconductors","p-n-junction","Easy","In forward bias of a p-n junction:","Barrier potential increases","Barrier potential decreases","Current is zero always","Depletion width increases",1,"Forward bias reduces barrier potential."],
  ["physics","phy-12","semiconductors","diodes","Medium","Zener diode is mainly used for:","Amplification","Voltage regulation","Rectification only","Oscillation only",1,"Zener diode is used for voltage regulation."],
  ["physics","phy-11","work-energy","energy","Easy","Work–energy theorem states that work done equals:","Change in potential energy only","Change in kinetic energy","Change in mass","Change in force",1,"Net work = ΔK."],
  ["physics","phy-11","gravitation","kepler","Easy","Kepler's second law is a consequence of:","Conservation of energy","Conservation of angular momentum","Newton's third law only","Hooke's law",1,"Equal areas in equal times → angular momentum conservation."],
  ["physics","phy-12","magnetism-matter","magnetic-materials","Medium","Materials with χ negative are:","Paramagnetic","Ferromagnetic","Diamagnetic","Ferrimagnetic",2,"Diamagnetic materials have negative susceptibility."],
  ["physics","phy-12","ac","lcr","Hard","At resonance in a series LCR circuit:","XL = XC","XL > XC always","Current is minimum","Impedance is maximum",0,"Resonance: XL = XC and Z is minimum."],
  ["physics","phy-12","em-waves","em-spectrum","Easy","Wavelength order (increasing) is:","X-rays, UV, visible, IR","IR, visible, UV, X-rays","Visible, IR, UV, X-rays","UV, X-rays, IR, visible",0,"λ increases from X-rays → UV → visible → IR."],
  ["physics","phy-11","kinetic-theory","kinetic-interpretation","Medium","Average KE of a gas molecule is proportional to:","Pressure only","Absolute temperature","Volume only","Density only",1,"(1/2)m v_rms² ∝ T."],
];

const YEARS = [];
for (let y = 2000; y <= 2026; y++) YEARS.push(y);

function expandBank() {
  const out = [];
  let id = 1;
  // Ensure every year gets multiple questions by cycling stems
  const perYearTarget = 9; // 9 × 27 ≈ 243 questions
  for (const year of YEARS) {
    for (let k = 0; k < perYearTarget; k++) {
      const stem = STEMS[(year * 17 + k * 13) % STEMS.length];
      const [
        subjectId,
        classId,
        chapterId,
        topicId,
        difficulty,
        text,
        a,
        b,
        c,
        d,
        correctIndex,
        explanation,
      ] = stem;
      out.push({
        id: `pyq-${year}-${id++}`,
        text,
        options: [a, b, c, d],
        correctIndex,
        explanation,
        topicExplanation: `${explanation} (Previous-year style · ${year})`,
        subjectId,
        classId,
        chapterId,
        topicId,
        difficulty,
        category: "previous_neet",
        year,
        concept: topicId,
      });
    }
  }
  // Deduplicate by year+text keeping first
  const seen = new Set();
  const unique = [];
  for (const q of out) {
    const key = `${q.year}::${q.text.toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(q);
  }
  // Top up years that lost duplicates
  for (const year of YEARS) {
    let count = unique.filter((q) => q.year === year).length;
    let offset = 0;
    while (count < 6 && offset < STEMS.length) {
      const stem = STEMS[(year + offset * 7) % STEMS.length];
      const [
        subjectId,
        classId,
        chapterId,
        topicId,
        difficulty,
        text,
        a,
        b,
        c,
        d,
        correctIndex,
        explanation,
      ] = stem;
      const key = `${year}::${text.toLowerCase()}`;
      offset += 1;
      if (seen.has(key)) continue;
      seen.add(key);
      unique.push({
        id: `pyq-${year}-${id++}`,
        text,
        options: [a, b, c, d],
        correctIndex,
        explanation,
        topicExplanation: `${explanation} (Previous-year style · ${year})`,
        subjectId,
        classId,
        chapterId,
        topicId,
        difficulty,
        category: "previous_neet",
        year,
        concept: topicId,
      });
      count += 1;
    }
  }
  return unique;
}

const bank = expandBank();
const byYear = {};
for (const q of bank) {
  byYear[q.year] = (byYear[q.year] || 0) + 1;
}

const header = `/**
 * Previous-year NEET / AIPMT-style question bank (2000–2026).
 * Auto-generated by scripts/buildPreviousNeetBank.mjs — do not edit by hand.
 * Educational demo MCQs aligned to NCERT; not copied from copyrighted papers.
 */
export const PREVIOUS_NEET_BANK = `;

fs.writeFileSync(outFile, header + JSON.stringify(bank, null, 2) + ";\n", "utf8");
console.log(`Wrote ${bank.length} questions → ${outFile}`);
console.log("Per year:", byYear);
