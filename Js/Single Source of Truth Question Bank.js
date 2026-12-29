/* ============================================================
   The Self Learner - Question Bank (Single Source of Truth)
   File: js/data-questions.js

   Every feature (Question Bank, Timed Mock Tests, Fix Mistakes,
   Mastery Map, and Teacher Paper Builder) reads from this SAME
   data array—just like PYQ Vault's architecture!
   ============================================================ */

window.questionBank = [
    // ==================== MATHEMATICS (Class 12 / JEE / NDA) ====================
    {
        id: "math_trig_01",
        exam: "NDA",
        classLevel: "Class 12",
        year: 2026,
        subject: "Mathematics",
        chapter: "Trigonometry",
        subtopic: "Identities",
        difficulty: "Moderate",
        question: "If sin θ + cos θ = √2, what is the value of sin θ cos θ?",
        options: ["1/4", "1/2", "1", "2"],
        correctAnswer: 1, // Index of "1/2"
        solution: "Square both sides: (sin θ + cos θ)² = 2 ⇒ sin²θ + cos²θ + 2sinθcosθ = 2 ⇒ 1 + 2sinθcosθ = 2 ⇒ sinθcosθ = 1/2."
    },
    {
        id: "math_trig_02",
        exam: "NDA",
        classLevel: "Class 11",
        year: 2025,
        subject: "Mathematics",
        chapter: "Trigonometry",
        subtopic: "Compound Angles",
        difficulty: "Easy",
        question: "What is the exact value of tan 15°?",
        options: ["2 − √3", "2 + √3", "√3 − 1", "1/√3"],
        correctAnswer: 0,
        solution: "tan 15° = tan(45° − 30°) = (1 − 1/√3) / (1 + 1/√3) = (√3 − 1)/(√3 + 1) = 2 − √3."
    },
    {
        id: "math_trig_03",
        exam: "JEE Main",
        classLevel: "Class 12",
        year: 2026,
        subject: "Mathematics",
        chapter: "Trigonometry",
        subtopic: "Double Angle",
        difficulty: "Moderate",
        question: "If cos A = 3/5 and A is in the first quadrant, what is sin 2A?",
        options: ["12/25", "24/25", "7/25", "4/5"],
        correctAnswer: 1,
        solution: "Since cos A = 3/5, sin A = 4/5. Therefore, sin 2A = 2 sin A cos A = 2 × (4/5) × (3/5) = 24/25."
    },
    {
        id: "math_calc_01",
        exam: "JEE Main",
        classLevel: "Class 12",
        year: 2026,
        subject: "Mathematics",
        chapter: "Calculus",
        subtopic: "Limits",
        difficulty: "Easy",
        question: "Evaluate: lim (x → 0) [ (sin 5x) / x ]",
        options: ["0", "1", "5", "1/5"],
        correctAnswer: 2,
        solution: "Multiply and divide by 5: 5 × lim (x → 0) [ sin(5x) / 5x ] = 5 × 1 = 5."
    },
    {
        id: "math_calc_02",
        exam: "Class 12",
        classLevel: "Class 12",
        year: 2025,
        subject: "Mathematics",
        chapter: "Calculus",
        subtopic: "Derivatives",
        difficulty: "Moderate",
        question: "What is the derivative of e^(3x) with respect to x?",
        options: ["e^(3x)", "3e^(3x)", "(1/3)e^(3x)", "3e^(2x)"],
        correctAnswer: 1,
        solution: "By the chain rule, d/dx(e^(3x)) = e^(3x) · d/dx(3x) = 3e^(3x)."
    },
    {
        id: "math_alg_01",
        exam: "Class 10",
        classLevel: "Class 10",
        year: 2026,
        subject: "Mathematics",
        chapter: "Quadratic Equations",
        subtopic: "Discriminant",
        difficulty: "Easy",
        question: "If the quadratic equation x² − 6x + k = 0 has equal real roots, find k.",
        options: ["6", "9", "−9", "3"],
        correctAnswer: 1,
        solution: "For equal roots, D = b² − 4ac = 0 ⇒ (−6)² − 4(1)(k) = 0 ⇒ 36 = 4k ⇒ k = 9."
    },
    {
        id: "math_prob_01",
        exam: "NDA",
        classLevel: "Class 12",
        year: 2025,
        subject: "Mathematics",
        chapter: "Probability",
        subtopic: "Classical Probability",
        difficulty: "Easy",
        question: "Two fair coins are tossed simultaneously. What is the probability of getting at least one head?",
        options: ["1/4", "1/2", "3/4", "1"],
        correctAnswer: 2,
        solution: "Sample space = {HH, HT, TH, TT}. Favorable outcomes (at least one head) = {HH, HT, TH}. Probability = 3/4."
    },
    {
        id: "math_mat_01",
        exam: "Class 12",
        classLevel: "Class 12",
        year: 2026,
        subject: "Mathematics",
        chapter: "Matrices",
        subtopic: "Determinants",
        difficulty: "Moderate",
        question: "What is the determinant of the 2×2 matrix [[4, 3], [2, 5]]?",
        options: ["14", "26", "−14", "20"],
        correctAnswer: 0,
        solution: "Determinant = (4 × 5) − (3 × 2) = 20 − 6 = 14."
    },

    // ==================== PHYSICS (Class 10–12 / JEE / NEET) ====================
    {
        id: "phy_elec_01",
        exam: "Class 12",
        classLevel: "Class 12",
        year: 2026,
        subject: "Physics",
        chapter: "Electrostatics",
        subtopic: "Coulomb's Law",
        difficulty: "Easy",
        question: "If the distance between two point charges is doubled, the electrostatic force between them becomes:",
        options: ["Double", "Half", "One-fourth", "Four times"],
        correctAnswer: 2,
        solution: "By Coulomb's Law, F ∝ 1/r². Doubling r makes F' = F / 2² = F/4 (one-fourth)."
    },
    {
        id: "phy_elec_02",
        exam: "JEE Main",
        classLevel: "Class 12",
        year: 2025,
        subject: "Physics",
        chapter: "Electrostatics",
        subtopic: "Electric Flux",
        difficulty: "Moderate",
        question: "What is the SI unit of electric flux?",
        options: ["N·C⁻¹", "N·m²·C⁻¹", "J·C⁻¹", "V·m⁻¹"],
        correctAnswer: 1,
        solution: "Electric flux Φ = E · A. Since E has unit N/C and A has unit m², Φ has SI unit N·m²·C⁻¹ (or V·m)."
    },
    {
        id: "phy_mod_01",
        exam: "NEET",
        classLevel: "Class 12",
        year: 2026,
        subject: "Physics",
        chapter: "Modern Physics",
        subtopic: "Photoelectric Effect",
        difficulty: "Moderate",
        question: "In the photoelectric effect, the maximum kinetic energy of emitted photoelectrons depends on:",
        options: ["Intensity of light", "Frequency of light", "Time of exposure", "Area of metal plate"],
        correctAnswer: 1,
        solution: "By Einstein's photoelectric equation, K_max = hν − φ₀. Thus K_max depends on the frequency (ν) of incident light."
    },
    {
        id: "phy_opt_01",
        exam: "Class 10",
        classLevel: "Class 10",
        year: 2025,
        subject: "Physics",
        chapter: "Light & Optics",
        subtopic: "Mirrors & Lenses",
        difficulty: "Easy",
        question: "The power of a convex lens of focal length 25 cm is:",
        options: ["+2 D", "+4 D", "−4 D", "+0.25 D"],
        correctAnswer: 1,
        solution: "P = 1 / f(m) = 1 / 0.25 = +4 Diopters (positive for convex lens)."
    },
    {
        id: "phy_kin_01",
        exam: "JEE Main",
        classLevel: "Class 11",
        year: 2026,
        subject: "Physics",
        chapter: "Kinematics",
        subtopic: "Projectile Motion",
        difficulty: "Hard",
        question: "For a projectile launched on level ground, at what angle of projection is the horizontal range maximum?",
        options: ["30°", "45°", "60°", "90°"],
        correctAnswer: 1,
        solution: "Range R = (u² sin 2θ)/g is maximum when sin 2θ = 1 ⇒ 2θ = 90° ⇒ θ = 45°."
    },

    // ==================== CHEMISTRY (Class 8–12 / NEET / JEE) ====================
    {
        id: "chem_sol_01",
        exam: "Class 8",
        classLevel: "Class 8",
        year: 2026,
        subject: "Chemistry",
        chapter: "Solutes, Solvents & Solutions",
        subtopic: "Basic Concepts",
        difficulty: "Easy",
        question: "In a saltwater solution, water acts as the:",
        options: ["Solute", "Solvent", "Precipitate", "Catalyst"],
        correctAnswer: 1,
        solution: "The substance that dissolves the solute (usually present in larger quantity) is called the solvent. Here, water is the solvent."
    },
    {
        id: "chem_org_01",
        exam: "NEET",
        classLevel: "Class 12",
        year: 2026,
        subject: "Chemistry",
        chapter: "Organic Chemistry",
        subtopic: "Reaction Mechanisms",
        difficulty: "Moderate",
        question: "Which of the following alkyl halides undergoes SN1 reaction fastest?",
        options: ["Methyl chloride", "Primary alkyl halide", "Secondary alkyl halide", "Tertiary alkyl halide"],
        correctAnswer: 3,
        solution: "SN1 rate depends on carbocation stability. Tertiary (3°) carbocations are most stable due to +I effect and hyperconjugation."
    },
    {
        id: "chem_bond_01",
        exam: "Class 11",
        classLevel: "Class 11",
        year: 2025,
        subject: "Chemistry",
        chapter: "Chemical Bonding",
        subtopic: "Hybridization",
        difficulty: "Moderate",
        question: "What is the hybridization of the central carbon atom in methane (CH₄)?",
        options: ["sp", "sp²", "sp³", "sp³d"],
        correctAnswer: 2,
        solution: "CH₄ has 4 sigma bonds and 0 lone pairs around carbon, giving it a steric number of 4 and tetrahedral sp³ hybridization."
    },
    {
        id: "chem_atom_01",
        exam: "NEET",
        classLevel: "Class 11",
        year: 2025,
        subject: "Chemistry",
        chapter: "Atomic Structure",
        subtopic: "Quantum Numbers",
        difficulty: "Easy",
        question: "What is the maximum number of electrons that can be accommodated in a p-subshell?",
        options: ["2", "6", "10", "14"],
        correctAnswer: 1,
        solution: "A p-subshell has 3 orbitals (px, py, pz). Each orbital holds up to 2 electrons, so total = 3 × 2 = 6 electrons."
    },
    {
        id: "chem_acid_01",
        exam: "Class 10",
        classLevel: "Class 10",
        year: 2026,
        subject: "Chemistry",
        chapter: "Acids, Bases & Salts",
        subtopic: "pH Scale",
        difficulty: "Easy",
        question: "What is the pH value of a neutral aqueous solution at 25°C?",
        options: ["0", "5", "7", "14"],
        correctAnswer: 2,
        solution: "At 25°C, neutral solutions (like pure water) have equal [H⁺] and [OH⁻] concentrations, giving a pH of 7."
    }
];