/**
 * Full NCERT-aligned NEET syllabus:
 * Subject → Class 11 / Class 12 → Chapter (lesson) → Topics
 *
 * Every chapter is one NCERT lesson; topics are the main concept sections under it.
 */

function ch(id, name, topics) {
  return {
    id,
    name,
    topics: topics.map(([tid, tname]) => ({ id: tid, name: tname })),
  };
}

export const subjects = [
  {
    id: "biology",
    name: "Biology",
    color: "biology",
    description: "Complete NCERT Class 11 & 12 Biology for NEET",
    classes: [
      {
        id: "bio-11",
        name: "Class 11",
        chapters: [
          ch("living-world", "The Living World", [
            ["biodiversity-intro", "What is Living?"],
            ["diversity-living", "Diversity in the Living World"],
            ["taxonomic-categories", "Taxonomic Categories"],
            ["taxonomical-aids", "Taxonomical Aids"],
          ]),
          ch("bio-classification", "Biological Classification", [
            ["five-kingdom", "Five Kingdom Classification"],
            ["monera", "Kingdom Monera"],
            ["protista", "Kingdom Protista"],
            ["fungi", "Kingdom Fungi"],
            ["viruses", "Viruses, Viroids & Lichens"],
          ]),
          ch("plant-kingdom", "Plant Kingdom", [
            ["algae", "Algae"],
            ["bryophytes", "Bryophytes"],
            ["pteridophytes", "Pteridophytes"],
            ["gymnosperms", "Gymnosperms"],
            ["angiosperms", "Angiosperms"],
            ["plant-life-cycles", "Plant Life Cycles & Alternation of Generations"],
          ]),
          ch("animal-kingdom", "Animal Kingdom", [
            ["basis-classification", "Basis of Classification"],
            ["porifera-cnidaria", "Porifera & Cnidaria"],
            ["ctenophora-platy", "Ctenophora & Platyhelminthes"],
            ["platy-aschel", "Aschelminthes"],
            ["annelida-arthropoda", "Annelida & Arthropoda"],
            ["mollusca-echino", "Mollusca, Echinodermata & Hemichordata"],
            ["chordata", "Chordata"],
          ]),
          ch("morphology-plants", "Morphology of Flowering Plants", [
            ["root", "The Root"],
            ["stem", "The Stem"],
            ["leaf", "The Leaf"],
            ["inflorescence-flower", "Inflorescence & Flower"],
            ["fruit-seed", "Fruit & Seed"],
            ["families", "Description of Some Important Families"],
          ]),
          ch("anatomy-plants", "Anatomy of Flowering Plants", [
            ["tissues", "The Tissues"],
            ["tissue-system", "The Tissue System"],
            ["anatomy-dicot-monocot", "Anatomy of Dicotyledonous & Monocotyledonous Plants"],
            ["secondary-growth", "Secondary Growth"],
          ]),
          ch("structural-animals", "Structural Organisation in Animals", [
            ["epithelial", "Epithelial Tissue"],
            ["connective", "Connective Tissue"],
            ["muscle-neural", "Muscle & Neural Tissue"],
            ["earthworm-cockroach-frog", "Earthworm, Cockroach & Frog"],
          ]),
          ch("cell-unit", "Cell: The Unit of Life", [
            ["cell-theory", "Cell Theory"],
            ["prokaryotic", "Prokaryotic Cell"],
            ["eukaryotic", "Eukaryotic Cell"],
            ["cell-membrane", "Cell Membrane"],
            ["cell-wall", "Cell Wall"],
            ["endomembrane", "Endomembrane System"],
            ["cell-organelles", "Mitochondria, Plastids & Ribosomes"],
            ["cytoskeleton-cilia", "Cytoskeleton, Cilia & Flagella"],
            ["nucleus", "Nucleus"],
          ]),
          ch("biomolecules", "Biomolecules", [
            ["carbohydrates", "Carbohydrates"],
            ["proteins", "Proteins"],
            ["lipids", "Lipids"],
            ["nucleic-acids", "Nucleic Acids"],
            ["enzymes", "Enzymes"],
            ["metabolites", "Primary & Secondary Metabolites"],
          ]),
          ch("cell-cycle", "Cell Cycle and Cell Division", [
            ["cell-cycle-phases", "Cell Cycle"],
            ["mitosis", "Mitosis"],
            ["meiosis", "Meiosis"],
            ["significance-division", "Significance of Mitosis & Meiosis"],
          ]),
          ch("transport-plants", "Transport in Plants", [
            ["means-transport", "Means of Transport"],
            ["plant-water-relations", "Plant–Water Relations"],
            ["long-distance-transport", "Long Distance Transport of Water"],
            ["transpiration", "Transpiration"],
            ["phloem-transport", "Uptake & Transport of Mineral Nutrients & Phloem Transport"],
          ]),
          ch("mineral-nutrition", "Mineral Nutrition", [
            ["essential-elements", "Essential Mineral Elements"],
            ["mechanism-absorption", "Mechanism of Absorption of Elements"],
            ["nitrogen-metabolism", "Metabolism of Nitrogen"],
          ]),
          ch("photosynthesis", "Photosynthesis in Higher Plants", [
            ["site-photosynthesis", "Site of Photosynthesis"],
            ["pigments", "Photosynthetic Pigments"],
            ["light-reaction", "Light Reaction"],
            ["calvin-cycle", "Calvin Cycle (C3 Pathway)"],
            ["c4-pathway", "C4 Pathway"],
            ["photorespiration", "Photorespiration"],
            ["factors-photosynthesis", "Factors Affecting Photosynthesis"],
          ]),
          ch("respiration-plants", "Respiration in Plants", [
            ["glycolysis", "Glycolysis"],
            ["fermentation", "Fermentation"],
            ["aerobic-respiration", "Aerobic Respiration"],
            ["respiratory-quotient", "Respiratory Quotient"],
            ["amphibolic", "Amphibolic Pathway & Respiratory Balance Sheet"],
          ]),
          ch("plant-growth", "Plant Growth and Development", [
            ["growth", "Growth"],
            ["differentiation", "Differentiation, Dedifferentiation & Redifferentiation"],
            ["development", "Development"],
            ["plant-hormones", "Plant Growth Regulators"],
            ["photoperiodism", "Photoperiodism"],
            ["vernalisation", "Vernalisation"],
          ]),
          ch("digestion-absorption", "Digestion and Absorption", [
            ["digestive-system", "Digestive System"],
            ["digestion", "Digestion of Food"],
            ["absorption", "Absorption of Digested Products"],
            ["disorders-digestion", "Disorders of Digestive System"],
          ]),
          ch("breathing", "Breathing and Exchange of Gases", [
            ["respiratory-organs", "Respiratory Organs"],
            ["mechanism-breathing", "Mechanism of Breathing"],
            ["gas-exchange", "Exchange of Gases"],
            ["transport-gases", "Transport of Gases"],
            ["regulation-respiration", "Regulation of Respiration"],
            ["disorders-respiratory", "Disorders of Respiratory System"],
          ]),
          ch("body-fluids", "Body Fluids and Circulation", [
            ["blood", "Blood"],
            ["lymph", "Lymph"],
            ["circulatory-system", "Circulatory Pathways"],
            ["heart", "Human Heart"],
            ["cardiac-cycle", "Cardiac Cycle"],
            ["ecg", "Electrocardiograph (ECG)"],
            ["disorders-circulation", "Disorders of Circulatory System"],
          ]),
          ch("excretory", "Excretory Products and their Elimination", [
            ["excretory-organs", "Human Excretory System"],
            ["urine-formation", "Urine Formation"],
            ["osmoregulation", "Function of the Tubules & Regulation"],
            ["micturition", "Micturition"],
            ["disorders-excretion", "Disorders of the Excretory System"],
          ]),
          ch("locomotion", "Locomotion and Movement", [
            ["muscles", "Types of Movement & Muscle"],
            ["muscle-contraction", "Mechanism of Muscle Contraction"],
            ["skeletal-system", "Skeletal System"],
            ["joints", "Joints"],
            ["disorders-muscles", "Disorders of Muscular & Skeletal System"],
          ]),
          ch("neural", "Neural Control and Coordination", [
            ["neuron", "Neuron & Nerves"],
            ["impulse", "Generation & Conduction of Nerve Impulse"],
            ["synapse", "Transmission of Impulses"],
            ["cns", "Central Nervous System"],
            ["pns", "Peripheral & Autonomic Nervous System"],
            ["reflex", "Reflex Action & Reflex Arc"],
            ["sense-organs", "Sense Organs (Eye & Ear)"],
          ]),
          ch("chemical-coord", "Chemical Coordination and Integration", [
            ["endocrine-glands", "Human Endocrine System"],
            ["hormones-action", "Hormones & their Mechanism of Action"],
            ["hypothalamus-pituitary", "Hypothalamus & Pituitary Gland"],
            ["other-glands", "Thyroid, Parathyroid, Adrenal, Pancreas, Gonads & Thymus"],
          ]),
        ],
      },
      {
        id: "bio-12",
        name: "Class 12",
        chapters: [
          ch("reproduction-organisms", "Reproduction in Organisms", [
            ["asexual", "Asexual Reproduction"],
            ["sexual", "Sexual Reproduction"],
            ["events-sexual", "Events in Sexual Reproduction"],
          ]),
          ch("sexual-plants", "Sexual Reproduction in Flowering Plants", [
            ["pre-fertilisation", "Pre-fertilisation: Structures & Events"],
            ["double-fertilisation", "Double Fertilisation"],
            ["post-fertilisation", "Post-fertilisation: Structures & Events"],
            ["apomixis-polyembryony", "Apomixis & Polyembryony"],
          ]),
          ch("human-reproduction", "Human Reproduction", [
            ["male-system", "Male Reproductive System"],
            ["female-system", "Female Reproductive System"],
            ["gametogenesis", "Gametogenesis"],
            ["menstrual-cycle", "Menstrual Cycle"],
            ["fertilisation-pregnancy", "Fertilisation & Implantation"],
            ["pregnancy-embryo", "Pregnancy & Embryonic Development"],
            ["parturition-lactation", "Parturition & Lactation"],
          ]),
          ch("reproductive-health", "Reproductive Health", [
            ["problems-strategies", "Reproductive Health – Problems & Strategies"],
            ["contraception", "Population Explosion & Birth Control"],
            ["mtp", "Medical Termination of Pregnancy"],
            ["stds", "Sexually Transmitted Diseases"],
            ["infertility", "Infertility & ART"],
          ]),
          ch("genetics", "Principles of Inheritance and Variation", [
            ["mendel", "Mendel's Laws of Inheritance"],
            ["incomplete-codominance", "Incomplete Dominance & Codominance"],
            ["multiple-alleles", "Multiple Alleles & Inheritance of Blood Groups"],
            ["pleiotropy-polygenic", "Pleiotropy & Polygenic Inheritance"],
            ["linkage", "Linkage & Crossing Over"],
            ["sex-determination", "Sex Determination"],
            ["mutation", "Mutation"],
            ["genetic-disorders", "Genetic Disorders"],
          ]),
          ch("molecular-basis", "Molecular Basis of Inheritance", [
            ["dna-structure", "The DNA"],
            ["search-genetic-material", "The Search for Genetic Material"],
            ["replication", "Replication"],
            ["transcription", "Transcription"],
            ["genetic-code", "Genetic Code"],
            ["translation", "Translation"],
            ["regulation-gene", "Regulation of Gene Expression"],
            ["human-genome", "Human Genome Project"],
            ["dna-fingerprint", "DNA Fingerprinting"],
          ]),
          ch("evolution", "Evolution", [
            ["origin-life", "Origin of Life"],
            ["evolution-life-forms", "Evolution of Life Forms – A Theory"],
            ["evidences", "Evidences for Evolution"],
            ["adaptive-radiation", "Adaptive Radiation"],
            ["natural-selection", "Biological Evolution & Natural Selection"],
            ["hardy-weinberg", "Hardy–Weinberg Principle"],
            ["human-evolution", "A Brief Account of Evolution & Human Evolution"],
          ]),
          ch("human-health", "Human Health and Disease", [
            ["pathogens", "Common Diseases in Humans"],
            ["immunity", "Immunity"],
            ["aids-cancer", "AIDS"],
            ["cancer", "Cancer"],
            ["drugs-alcohol", "Drugs & Alcohol Abuse"],
          ]),
          ch("strategies-food", "Strategies for Enhancement in Food Production", [
            ["animal-husbandry", "Animal Husbandry"],
            ["plant-breeding", "Plant Breeding"],
            ["tissue-culture", "Single Cell Protein & Tissue Culture"],
          ]),
          ch("microbes", "Microbes in Human Welfare", [
            ["household-microbes", "Microbes in Household Products"],
            ["industrial-microbes", "Microbes in Industrial Products"],
            ["sewage-biogas", "Microbes in Sewage Treatment & Biogas"],
            ["biocontrol-biofertilizer", "Microbes as Biocontrol Agents & Biofertilisers"],
          ]),
          ch("biotech-principles", "Biotechnology: Principles and Processes", [
            ["principles-biotech", "Principles of Biotechnology"],
            ["tools-biotech", "Tools of Recombinant DNA Technology"],
            ["processes-biotech", "Processes of Recombinant DNA Technology"],
          ]),
          ch("biotech-apps", "Biotechnology and its Applications", [
            ["bt-crops", "Biotechnological Applications in Agriculture"],
            ["medical-biotech", "Biotechnological Applications in Medicine"],
            ["transgenic", "Transgenic Animals"],
            ["ethical-issues", "Ethical Issues"],
          ]),
          ch("organisms-populations", "Organisms and Populations", [
            ["organism-environment", "Organism & its Environment"],
            ["populations", "Populations"],
            ["population-interactions", "Population Interactions"],
          ]),
          ch("ecosystem", "Ecosystem", [
            ["ecosystem-structure", "Ecosystem – Structure & Function"],
            ["productivity", "Productivity"],
            ["decomposition", "Decomposition"],
            ["energy-flow", "Energy Flow"],
            ["ecological-pyramids", "Ecological Pyramids"],
            ["nutrient-cycling", "Ecological Succession & Nutrient Cycling"],
            ["ecosystem-services", "Ecosystem Services"],
          ]),
          ch("biodiversity", "Biodiversity and Conservation", [
            ["biodiversity-patterns", "Biodiversity"],
            ["importance-biodiversity", "Importance of Biodiversity"],
            ["loss-biodiversity", "Loss of Biodiversity"],
            ["conservation", "Biodiversity Conservation"],
          ]),
          ch("environment-issues", "Environmental Issues", [
            ["air-pollution", "Air Pollution & its Control"],
            ["water-pollution", "Water Pollution & its Control"],
            ["solid-waste", "Solid Wastes"],
            ["agrochemicals", "Agrochemicals & their Effects"],
            ["radioactive-waste", "Radioactive Wastes"],
            ["greenhouse-ozone", "Greenhouse Effect & Ozone Depletion"],
            ["degradation", "Degradation by Improper Resource Utilisation"],
          ]),
        ],
      },
    ],
  },
  {
    id: "chemistry",
    name: "Chemistry",
    color: "chemistry",
    description: "Complete NCERT Class 11 & 12 Chemistry for NEET",
    classes: [
      {
        id: "chem-11",
        name: "Class 11",
        chapters: [
          ch("basic-concepts", "Some Basic Concepts of Chemistry", [
            ["importance-chemistry", "Importance of Chemistry"],
            ["nature-matter", "Nature of Matter"],
            ["properties-matter", "Properties of Matter & their Measurement"],
            ["uncertainty", "Uncertainty in Measurement"],
            ["mole-concept", "Laws of Chemical Combination & Mole Concept"],
            ["stoichiometry", "Stoichiometry & Stoichiometric Calculations"],
            ["concentration-terms", "Concentration Terms"],
          ]),
          ch("structure-atom", "Structure of Atom", [
            ["atomic-models", "Atomic Models (Thomson, Rutherford, Bohr)"],
            ["dual-nature-em", "Dual Behaviour of Electromagnetic Radiation"],
            ["bohr-atom", "Bohr's Model for Hydrogen Atom"],
            ["quantum-numbers", "Quantum Mechanical Model & Quantum Numbers"],
            ["electronic-config", "Electronic Configuration of Atoms"],
          ]),
          ch("periodic", "Classification of Elements and Periodicity in Properties", [
            ["modern-periodic", "Modern Periodic Law & Periodic Table"],
            ["nomenclature-elements", "Nomenclature of Elements with Atomic Number > 100"],
            ["trends", "Periodic Trends in Properties of Elements"],
            ["s-block-intro", "s-, p-, d-, f-Block Elements Overview"],
          ]),
          ch("chemical-bonding", "Chemical Bonding and Molecular Structure", [
            ["ionic-covalent", "Kössel–Lewis Approach & Ionic Bond"],
            ["bond-parameters", "Bond Parameters"],
            ["vsepr", "VSEPR Theory"],
            ["valence-bond", "Valence Bond Theory"],
            ["hybridisation", "Hybridisation"],
            ["mot", "Molecular Orbital Theory"],
            ["hydrogen-bonding", "Hydrogen Bonding"],
          ]),
          ch("states-matter", "States of Matter", [
            ["intermolecular-forces", "Intermolecular Forces"],
            ["gas-laws-chem", "The Gas Laws"],
            ["ideal-gas", "Ideal Gas Equation"],
            ["kinetic-molecular", "Kinetic Molecular Theory of Gases"],
            ["liquefaction", "Liquefaction of Gases & Liquid State"],
          ]),
          ch("thermo", "Thermodynamics", [
            ["thermodynamic-terms", "Thermodynamic Terms"],
            ["first-law", "First Law of Thermodynamics"],
            ["enthalpy", "Enthalpy"],
            ["hess-law", "Hess's Law & Enthalpies of Reactions"],
            ["entropy", "Entropy & Spontaneity"],
            ["gibbs", "Gibbs Energy Change & Equilibrium"],
          ]),
          ch("equilibrium", "Equilibrium", [
            ["dynamic-equilibrium", "Equilibrium in Physical & Chemical Processes"],
            ["kc-kp", "Law of Chemical Equilibrium – Kc & Kp"],
            ["le-chatelier", "Factors Affecting Equilibria (Le Chatelier)"],
            ["ionic-equilibrium", "Ionic Equilibrium in Solution"],
            ["acids-bases", "Acids, Bases & Salts"],
            ["ph-buffer", "pH, Buffer Solutions & Solubility Product"],
          ]),
          ch("redox", "Redox Reactions", [
            ["classical-redox", "Classical Idea of Redox"],
            ["oxidation-number", "Oxidation Number"],
            ["balancing-redox", "Balancing of Redox Reactions"],
            ["redox-titrations", "Redox Reactions as Basis for Titrations"],
          ]),
          ch("hydrogen", "Hydrogen", [
            ["position-hydrogen", "Position of Hydrogen in Periodic Table"],
            ["dihydrogen", "Dihydrogen – Preparation & Properties"],
            ["hydrides", "Hydrides"],
            ["water-h2o2", "Water & Hydrogen Peroxide"],
            ["heavy-water", "Heavy Water & Hydrogen Economy"],
          ]),
          ch("s-block", "The s-Block Elements", [
            ["alkali-metals", "Group 1 Elements (Alkali Metals)"],
            ["alkaline-earth", "Group 2 Elements (Alkaline Earth Metals)"],
            ["anomalous-sblock", "Anomalous Properties of Lithium & Beryllium"],
            ["biological-sblock", "Biological Importance of Na, K, Mg & Ca"],
          ]),
          ch("p-block", "The p-Block Elements", [
            ["group13", "Group 13 Elements"],
            ["group14", "Group 14 Elements"],
            ["anomalous-pblock", "Anomalous Behaviour of First Element"],
          ]),
          ch("organic-basics", "Organic Chemistry – Some Basic Principles and Techniques", [
            ["tetravalence", "Tetravalence of Carbon & Shapes"],
            ["nomenclature-organic", "Structural Representations & IUPAC Nomenclature"],
            ["isomerism-organic", "Isomerism"],
            ["electronic-effects", "Electronic Displacements in Covalent Bonds"],
            ["reaction-types", "Types of Organic Reactions"],
            ["purification", "Methods of Purification of Organic Compounds"],
            ["qualitative-analysis", "Qualitative & Quantitative Analysis"],
          ]),
          ch("hydrocarbons", "Hydrocarbons", [
            ["alkanes", "Alkanes"],
            ["alkenes", "Alkenes"],
            ["alkynes", "Alkynes"],
            ["aromatic", "Aromatic Hydrocarbons"],
            ["carcinogenicity", "Carcinogenicity & Toxicity"],
          ]),
          ch("environmental-chem", "Environmental Chemistry", [
            ["environmental-pollution", "Environmental Pollution"],
            ["atmospheric-pollution", "Atmospheric Pollution"],
            ["water-soil-pollution", "Water & Soil Pollution"],
            ["green-chemistry", "Strategies to Control Environmental Pollution & Green Chemistry"],
          ]),
        ],
      },
      {
        id: "chem-12",
        name: "Class 12",
        chapters: [
          ch("solid-state", "The Solid State", [
            ["general-solids", "General Characteristics of Solid State"],
            ["crystal-lattices", "Crystal Lattices & Unit Cells"],
            ["packing", "Packing Efficiency & Close Packing"],
            ["imperfections", "Imperfections in Solids"],
            ["electrical-magnetic", "Electrical & Magnetic Properties"],
          ]),
          ch("solutions", "Solutions", [
            ["types-solutions", "Types of Solutions"],
            ["concentration-solutions", "Expressing Concentration of Solutions"],
            ["solubility", "Solubility"],
            ["raoult-law", "Vapour Pressure of Liquid Solutions (Raoult's Law)"],
            ["colligative", "Colligative Properties"],
            ["abnormal-molar-mass", "Abnormal Molar Masses"],
          ]),
          ch("electrochemistry", "Electrochemistry", [
            ["electrochemical-cells", "Electrochemical Cells"],
            ["galvanic-cells", "Galvanic Cells"],
            ["nernst-equation", "Nernst Equation"],
            ["conductance", "Conductance of Electrolytic Solutions"],
            ["electrolytic-cells", "Electrolytic Cells & Electrolysis"],
            ["batteries-fuel", "Batteries, Fuel Cells & Corrosion"],
          ]),
          ch("chemical-kinetics", "Chemical Kinetics", [
            ["rate-law", "Rate of a Chemical Reaction"],
            ["order-molecularity", "Order & Molecularity of a Reaction"],
            ["integrated-rate", "Integrated Rate Equations"],
            ["pseudo-order", "Pseudo First Order Reaction"],
            ["arrhenius", "Temperature Dependence & Arrhenius Equation"],
            ["collision-theory", "Collision Theory of Chemical Reactions"],
          ]),
          ch("surface-chemistry", "Surface Chemistry", [
            ["adsorption", "Adsorption"],
            ["catalysis", "Catalysis"],
            ["colloids", "Colloids"],
            ["emulsions", "Emulsions"],
          ]),
          ch("isolation-elements", "General Principles and Processes of Isolation of Elements", [
            ["occurrence", "Occurrence of Metals"],
            ["concentration-ore", "Concentration of Ores"],
            ["extraction", "Extraction of Crude Metal from Concentrated Ore"],
            ["thermodynamic-principles", "Thermodynamic Principles of Metallurgy"],
            ["electrochemical-principles", "Electrochemical Principles of Metallurgy"],
            ["refining", "Oxidation–Reduction & Refining"],
          ]),
          ch("p-block-12", "The p-Block Elements", [
            ["group15", "Group 15 Elements"],
            ["group16", "Group 16 Elements"],
            ["group17", "Group 17 Elements"],
            ["group18", "Group 18 Elements"],
          ]),
          ch("d-f-block", "The d- and f-Block Elements", [
            ["transition-elements", "Position & Electronic Configurations of Transition Elements"],
            ["properties-transition", "General Properties of Transition Elements"],
            ["important-compounds", "Some Important Compounds of Transition Elements"],
            ["lanthanoids", "The Lanthanoids"],
            ["actinoids", "The Actinoids"],
          ]),
          ch("coordination", "Coordination Compounds", [
            ["werner-theory", "Werner's Theory of Coordination Compounds"],
            ["nomenclature", "Nomenclature of Coordination Compounds"],
            ["isomerism", "Isomerism in Coordination Compounds"],
            ["bonding-coordination", "Bonding in Coordination Compounds"],
            ["stability-colour", "Stability & Colour of Coordination Compounds"],
            ["applications-coordination", "Importance & Applications"],
          ]),
          ch("haloalkanes", "Haloalkanes and Haloarenes", [
            ["nomenclature-halo", "Classification & Nomenclature"],
            ["nature-bond-halo", "Nature of C–X Bond"],
            ["preparation-halo", "Methods of Preparation"],
            ["reactions-halo", "Physical & Chemical Properties"],
            ["polyhalogen", "Polyhalogen Compounds"],
          ]),
          ch("alcohols-phenols", "Alcohols, Phenols and Ethers", [
            ["alcohols", "Alcohols – Classification, Preparation & Properties"],
            ["phenols", "Phenols – Preparation & Properties"],
            ["ethers", "Ethers – Preparation & Properties"],
          ]),
          ch("aldehydes-ketones", "Aldehydes, Ketones and Carboxylic Acids", [
            ["aldehydes", "Aldehydes – Nomenclature, Preparation & Properties"],
            ["ketones", "Ketones – Preparation & Properties"],
            ["carboxylic-acids", "Carboxylic Acids – Preparation & Properties"],
          ]),
          ch("amines", "Amines", [
            ["classification-amines", "Structure & Classification of Amines"],
            ["preparation-amines", "Preparation of Amines"],
            ["reactions-amines", "Physical & Chemical Properties of Amines"],
            ["diazonium", "Diazonium Salts"],
          ]),
          ch("biomolecules-chem", "Biomolecules", [
            ["carbs", "Carbohydrates"],
            ["amino-acids", "Proteins"],
            ["enzymes-chem", "Enzymes"],
            ["vitamins-nucleic", "Vitamins & Nucleic Acids"],
            ["hormones-chem", "Hormones"],
          ]),
          ch("polymers", "Polymers", [
            ["classification-polymers", "Classification of Polymers"],
            ["types-polymers", "Types of Polymerisation Reactions"],
            ["molecular-mass-polymers", "Molecular Mass of Polymers"],
            ["commercial-polymers", "Some Commercially Important Polymers"],
            ["biodegradable", "Biodegradable Polymers"],
          ]),
          ch("everyday-chemistry", "Chemistry in Everyday Life", [
            ["drugs", "Drugs & their Classification"],
            ["drug-target", "Drug–Target Interaction"],
            ["therapeutic", "Therapeutic Action of Different Classes of Drugs"],
            ["cleansing", "Cleansing Agents"],
            ["food-preservatives", "Chemicals in Food"],
          ]),
        ],
      },
    ],
  },
  {
    id: "physics",
    name: "Physics",
    color: "physics",
    description: "Complete NCERT Class 11 & 12 Physics for NEET",
    classes: [
      {
        id: "phy-11",
        name: "Class 11",
        chapters: [
          ch("units-measurements", "Units and Measurements", [
            ["si-units", "The International System of Units"],
            ["measurement-length", "Measurement of Length, Mass & Time"],
            ["accuracy-precision", "Accuracy, Precision & Errors"],
            ["errors", "Significant Figures"],
            ["dimensions", "Dimensions of Physical Quantities"],
          ]),
          ch("motion-straight", "Motion in a Straight Line", [
            ["path-length", "Position, Path Length & Displacement"],
            ["kinematics-1d", "Average & Instantaneous Velocity / Acceleration"],
            ["graphs-motion", "Kinematic Graphs"],
            ["equations-motion", "Kinematic Equations for Uniformly Accelerated Motion"],
            ["relative-velocity-1d", "Relative Velocity"],
          ]),
          ch("motion-plane", "Motion in a Plane", [
            ["scalars-vectors", "Scalars & Vectors"],
            ["vectors", "Multiplication of Vectors & Vector Addition"],
            ["motion-plane-2d", "Motion in a Plane"],
            ["projectile", "Projectile Motion"],
            ["circular-motion-intro", "Uniform Circular Motion"],
          ]),
          ch("laws-motion", "Laws of Motion", [
            ["aristotle-galileo", "Aristotle's Fallacy & Galileo's Law of Inertia"],
            ["newton", "Newton's Laws of Motion"],
            ["momentum-impulse", "Conservation of Momentum & Impulse"],
            ["friction", "Equilibrium of a Particle & Friction"],
            ["circular", "Dynamics of Circular Motion"],
          ]),
          ch("work-energy", "Work, Energy and Power", [
            ["work", "Work Done by a Constant / Variable Force"],
            ["energy", "Kinetic & Potential Energy"],
            ["work-energy-theorem", "Work–Energy Theorem"],
            ["conservation-energy", "Conservation of Mechanical Energy"],
            ["power", "Power"],
            ["collisions", "Collisions"],
          ]),
          ch("rotational", "System of Particles and Rotational Motion", [
            ["com", "Centre of Mass"],
            ["motion-com", "Motion of Centre of Mass"],
            ["torque", "Torque & Angular Momentum"],
            ["equilibrium-rigid", "Equilibrium of a Rigid Body"],
            ["moment-inertia", "Moment of Inertia"],
            ["rolling", "Kinematics & Dynamics of Rotational Motion / Rolling"],
          ]),
          ch("gravitation", "Gravitation", [
            ["kepler", "Kepler's Laws"],
            ["universal-gravitation", "Universal Law of Gravitation"],
            ["acceleration-g", "Acceleration due to Gravity"],
            ["gravitational-potential", "Gravitational Potential Energy"],
            ["satellites", "Earth Satellites & Escape Speed"],
          ]),
          ch("mechanical-solids", "Mechanical Properties of Solids", [
            ["elastic-behaviour", "Elastic Behaviour of Solids"],
            ["stress-strain", "Stress & Strain"],
            ["hooke", "Hooke's Law"],
            ["elastic-moduli", "Elastic Moduli"],
            ["applications-elasticity", "Applications of Elastic Behaviour"],
          ]),
          ch("mechanical-fluids", "Mechanical Properties of Fluids", [
            ["pressure", "Pressure"],
            ["streamline", "Streamline Flow"],
            ["bernoulli", "Bernoulli's Principle"],
            ["viscosity-surface", "Viscosity"],
            ["surface-tension", "Surface Tension"],
          ]),
          ch("thermal-properties", "Thermal Properties of Matter", [
            ["temperature-heat", "Temperature & Heat"],
            ["expansion", "Thermal Expansion"],
            ["specific-heat", "Specific Heat Capacity"],
            ["calorimetry", "Calorimetry"],
            ["change-state", "Change of State"],
            ["heat-transfer", "Heat Transfer"],
            ["newton-cooling", "Newton's Law of Cooling"],
          ]),
          ch("thermodynamics-phy", "Thermodynamics", [
            ["thermal-equilibrium", "Thermal Equilibrium & Zeroth Law"],
            ["zeroth-first", "Heat, Work & Internal Energy / First Law"],
            ["specific-heat-gases", "Specific Heat Capacity of Gases"],
            ["second-law", "Second Law of Thermodynamics"],
            ["heat-engines", "Reversible & Irreversible Processes / Carnot Engine"],
          ]),
          ch("kinetic-theory", "Kinetic Theory", [
            ["molecular-nature", "Molecular Nature of Matter"],
            ["gas-laws", "Behaviour of Gases"],
            ["kinetic-interpretation", "Kinetic Theory of an Ideal Gas"],
            ["law-equipartition", "Law of Equipartition of Energy"],
            ["mean-free-path", "Mean Free Path"],
          ]),
          ch("oscillations", "Oscillations", [
            ["periodic-motion", "Periodic & Oscillatory Motion"],
            ["shm", "Simple Harmonic Motion"],
            ["shm-dynamics", "Force Law & Energy in SHM"],
            ["energy-shm", "Energy in Simple Harmonic Motion"],
            ["pendulum", "The Simple Pendulum"],
            ["damped-forced", "Damped & Forced Oscillations / Resonance"],
          ]),
          ch("waves", "Waves", [
            ["wave-motion", "Transverse & Longitudinal Waves"],
            ["displacement-relation", "Displacement Relation in a Progressive Wave"],
            ["speed-waves", "Speed of a Travelling Wave"],
            ["superposition", "Principle of Superposition of Waves"],
            ["reflection-waves", "Reflection of Waves"],
            ["standing-waves", "Standing Waves & Beats"],
            ["doppler", "Doppler Effect"],
          ]),
        ],
      },
      {
        id: "phy-12",
        name: "Class 12",
        chapters: [
          ch("electric-charges", "Electric Charges and Fields", [
            ["electric-charge", "Electric Charge"],
            ["coulomb", "Coulomb's Law"],
            ["electric-field", "Electric Field"],
            ["field-lines", "Electric Field Lines"],
            ["dipole", "Electric Dipole"],
            ["gauss", "Gauss's Law & Applications"],
          ]),
          ch("electrostatics", "Electrostatic Potential and Capacitance", [
            ["potential", "Electrostatic Potential"],
            ["potential-energy", "Potential due to a Point Charge / Dipole / System"],
            ["equipotential", "Equipotential Surfaces"],
            ["capacitors", "Capacitors & Capacitance"],
            ["dielectrics", "Effect of Dielectric on Capacitance"],
            ["energy-capacitor", "Energy Stored in a Capacitor"],
          ]),
          ch("current-electricity", "Current Electricity", [
            ["electric-current", "Electric Current"],
            ["ohms-law", "Ohm's Law"],
            ["resistivity", "Drift of Electrons & Resistivity"],
            ["temperature-resistance", "Temperature Dependence of Resistivity"],
            ["electrical-energy", "Electrical Energy & Power"],
            ["cells-emf", "Cells, Emf & Internal Resistance"],
            ["kirchhoff", "Kirchhoff's Laws"],
            ["wheatstone", "Wheatstone Bridge & Meter Bridge"],
          ]),
          ch("moving-charges", "Moving Charges and Magnetism", [
            ["magnetic-force", "Magnetic Force"],
            ["motion-b-field", "Motion in a Magnetic Field"],
            ["cyclotron", "Motion in Combined Electric & Magnetic Fields / Cyclotron"],
            ["biot-savart", "Biot–Savart Law"],
            ["amperes-law", "Ampere's Circuital Law"],
            ["force-current", "Force Between Two Parallel Currents"],
            ["torque-loop", "Torque on Current Loop / Magnetic Dipole"],
          ]),
          ch("magnetism-matter", "Magnetism and Matter", [
            ["bar-magnet", "The Bar Magnet"],
            ["magnetism-earth", "Magnetism & Gauss's Law"],
            ["earth-magnetism", "The Earth's Magnetism"],
            ["magnetic-materials", "Magnetisation & Magnetic Materials"],
            ["permanent-magnets", "Permanent Magnets & Electromagnets"],
          ]),
          ch("emi", "Electromagnetic Induction", [
            ["experiments-emi", "The Experiments of Faraday & Henry"],
            ["magnetic-flux", "Magnetic Flux"],
            ["faraday-law", "Faraday's Law of Induction"],
            ["lenz-law", "Lenz's Law & Conservation of Energy"],
            ["motional-emf", "Motional Electromotive Force"],
            ["eddy-currents", "Eddy Currents"],
            ["inductance", "Inductance"],
            ["ac-generator", "AC Generator"],
          ]),
          ch("ac", "Alternating Current", [
            ["ac-voltage", "AC Voltage Applied to a Resistor"],
            ["ac-inductor", "AC Voltage Applied to an Inductor"],
            ["ac-capacitor", "AC Voltage Applied to a Capacitor"],
            ["lcr", "LCR Series Circuit"],
            ["power-ac", "Power in AC Circuit"],
            ["lc-oscillations", "LC Oscillations"],
            ["transformer", "Transformers"],
          ]),
          ch("em-waves", "Electromagnetic Waves", [
            ["displacement-current", "Displacement Current"],
            ["em-waves-nature", "Electromagnetic Waves"],
            ["em-spectrum", "Electromagnetic Spectrum"],
          ]),
          ch("optics", "Ray Optics and Optical Instruments", [
            ["reflection", "Reflection of Light by Spherical Mirrors"],
            ["mirrors", "Refraction"],
            ["refraction", "Total Internal Reflection"],
            ["refraction-spherical", "Refraction at Spherical Surfaces & Lenses"],
            ["lenses", "Refraction through a Prism"],
            ["prism", "Dispersion by a Prism"],
            ["optical-instruments", "Optical Instruments"],
          ]),
          ch("wave-optics", "Wave Optics", [
            ["huygens", "Huygens Principle"],
            ["refraction-reflection-wave", "Refraction & Reflection of Plane Waves"],
            ["interference", "Interference of Light Waves & Young's Experiment"],
            ["diffraction", "Diffraction"],
            ["polarisation", "Polarisation"],
          ]),
          ch("dual-nature", "Dual Nature of Radiation and Matter", [
            ["electron-emission", "Electron Emission"],
            ["photoelectric", "Photoelectric Effect"],
            ["einstein-photo", "Einstein's Photoelectric Equation"],
            ["particle-nature", "Particle Nature of Light"],
            ["de-broglie", "Wave Nature of Matter / de Broglie"],
          ]),
          ch("atoms", "Atoms", [
            ["rutherford", "Alpha-particle Scattering & Rutherford Model"],
            ["bohr-model", "Bohr Model of the Hydrogen Atom"],
            ["hydrogen-spectrum", "The Line Spectra of the Hydrogen Atom"],
            ["de-broglie-bohr", "de Broglie's Explanation of Bohr's Quantisation"],
          ]),
          ch("nuclei", "Nuclei", [
            ["composition-nucleus", "Atomic Masses & Composition of Nucleus"],
            ["size-nucleus", "Size of the Nucleus"],
            ["mass-energy", "Mass–Energy & Nuclear Binding Energy"],
            ["nuclear-force", "Nuclear Force"],
            ["radioactivity", "Radioactivity"],
            ["nuclear-energy", "Nuclear Energy"],
          ]),
          ch("semiconductors", "Semiconductor Electronics: Materials, Devices and Simple Circuits", [
            ["classification-solids", "Classification of Metals, Conductors & Semiconductors"],
            ["intrinsic-extrinsic", "Intrinsic Semiconductor"],
            ["extrinsic", "Extrinsic Semiconductor"],
            ["p-n-junction", "p-n Junction"],
            ["diodes", "Semiconductor Diode"],
            ["special-diodes", "Special Purpose p-n Junction Diodes"],
            ["transistors-logic", "Junction Transistor & Logic Gates"],
          ]),
        ],
      },
    ],
  },
];

export function getSubject(subjectId) {
  return subjects.find((s) => s.id === subjectId);
}

export function getClass(subjectId, classId) {
  const subject = getSubject(subjectId);
  return subject?.classes.find((c) => c.id === classId);
}

export function getChapter(subjectId, classId, chapterId) {
  const cls = getClass(subjectId, classId);
  return cls?.chapters.find((c) => c.id === chapterId);
}

export function getTopic(subjectId, classId, chapterId, topicId) {
  const chapter = getChapter(subjectId, classId, chapterId);
  return chapter?.topics.find((t) => t.id === topicId);
}

/** Walk entire syllabus */
export function forEachTopic(callback) {
  for (const subject of subjects) {
    for (const cls of subject.classes) {
      for (const chapter of cls.chapters) {
        for (const topic of chapter.topics) {
          callback({
            subjectId: subject.id,
            subjectName: subject.name,
            classId: cls.id,
            className: cls.name,
            chapterId: chapter.id,
            chapterName: chapter.name,
            topicId: topic.id,
            topicName: topic.name,
          });
        }
      }
    }
  }
}

/** Count chapters/topics for dashboard stats */
export function getSyllabusStats() {
  let chapters = 0;
  let topics = 0;
  for (const s of subjects) {
    for (const cls of s.classes) {
      chapters += cls.chapters.length;
      for (const chapter of cls.chapters) topics += chapter.topics.length;
    }
  }
  return { subjects: subjects.length, chapters, topics };
}

/** Map legacy chemistry section ids → Class 11 / 12 */
export function normalizeClassId(subjectId, classId, chapterId) {
  if (subjectId !== "chemistry") return classId;
  if (classId === "chem-11" || classId === "chem-12") return classId;

  const class12Chapters = new Set([
    "solid-state",
    "solutions",
    "electrochemistry",
    "chemical-kinetics",
    "surface-chemistry",
    "isolation-elements",
    "p-block-12",
    "d-f-block",
    "coordination",
    "haloalkanes",
    "alcohols-phenols",
    "aldehydes-ketones",
    "amines",
    "biomolecules-chem",
    "polymers",
    "everyday-chemistry",
  ]);

  if (chapterId && class12Chapters.has(chapterId)) return "chem-12";
  if (chapterId === "p-block" && (classId === "chem-inorganic" || !classId)) {
    // old single p-block chapter spanned both; keep questions findable under chem-11
    return "chem-11";
  }
  if (classId === "chem-organic") {
    return chapterId === "organic-basics" || chapterId === "hydrocarbons" ? "chem-11" : "chem-12";
  }
  if (classId === "chem-physical") {
    return class12Chapters.has(chapterId) ? "chem-12" : "chem-11";
  }
  if (classId === "chem-inorganic") {
    return class12Chapters.has(chapterId) ? "chem-12" : "chem-11";
  }
  return classId || "chem-11";
}
