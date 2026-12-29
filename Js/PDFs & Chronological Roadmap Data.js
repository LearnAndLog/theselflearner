/* ============================================================
   The Self Learner - PDF & Roadmap Data
   File: js/data-pdfs.js

   Paste your Notion / Google Drive PDF links right here.
   ============================================================ */

window.pdfData = [
    {
        id: 1,
        title: "TSL-Classesnotes-Lesson-9-The-Amazing-World-of-Solutes-Solvents-and-Solutions",
        subject: "Chemistry",
        classLevel: "Class 8",
        size: "443 kB",
        pages: "3 Pages",
        downloads: "34",
        tag: "Most Popular",
        url: "https://plant-pisces-e5f.notion.site/TSL-Classesnotes-Lesson-9-The-Amazing-World-of-Solutes-Solvents-and-Solutions-42a38527e9d080caa846f288a31040a2?pvs=74"
    },
    {
        id: 2,
        title: "Organic Chemistry Reaction Mechanisms",
        subject: "Chemistry",
        classLevel: "Class 12",
        size: "6.8 MB",
        pages: "52 Pages",
        downloads: "2.9k",
        tag: "Handwritten",
        url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    },
    {
        id: 3,
        title: "Calculus Formula Sheet & Shortcuts",
        subject: "Mathematics",
        classLevel: "Class 12",
        size: "2.1 MB",
        pages: "14 Pages",
        downloads: "5.1k",
        tag: "Quick Revision",
        url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    },
    {
        id: 4,
        title: "Full Syllabus Mock Test #01 (With Solutions)",
        subject: "Mock Tests",
        classLevel: "JEE Main",
        size: "3.5 MB",
        pages: "24 Pages",
        downloads: "4.2k",
        tag: "New 2026",
        url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    },
    {
        id: 5,
        title: "Last 10 Years Solved Question Papers (PYQ)",
        subject: "Previous Papers",
        classLevel: "JEE Main",
        size: "12.4 MB",
        pages: "110 Pages",
        downloads: "8.7k",
        tag: "Essential",
        url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    },
    {
        id: 6,
        title: "Modern Physics & Semiconductors DPP",
        subject: "Physics",
        classLevel: "Class 12",
        size: "1.9 MB",
        pages: "16 Pages",
        downloads: "1.8k",
        tag: "Practice Set",
        url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    }
];

window.roadmapData = {
    "Class 12": {
        title: "Class 12 Boards",
        subtitle: "Complete year-long chronological study plan",
        modules: [
            { week: "Week 1 - 3", subject: "Physics", title: "Electrostatics & Capacitance", desc: "NCERT notes, derivations & 40+ board questions.", pdfId: 6 },
            { week: "Week 4 - 6", subject: "Chemistry", title: "Organic Chemistry Basics & Mechanisms", desc: "Named reactions sheet & conversion practice.", pdfId: 2 },
            { week: "Week 7 - 9", subject: "Mathematics", title: "Calculus: Limits, Continuity & Derivatives", desc: "Step-by-step formula sheet & solved examples.", pdfId: 3 },
            { week: "Final Phase", subject: "Mock Tests", title: "Full Syllabus Board Mock Test #01", desc: "3-hour OMR/subjective test with marking scheme.", pdfId: 4 }
        ]
    },
    "Class 11": {
        title: "Class 11 Foundation",
        subtitle: "Build strong concepts for Class 12 & competitive exams",
        modules: [
            { week: "Month 1", subject: "Physics", title: "Units, Dimensions & Kinematics", desc: "Vector algebra, graphs & projectile motion.", pdfId: 6 },
            { week: "Month 2", subject: "Mathematics", title: "Trigonometry & Quadratic Equations", desc: "Identity cheat sheet & practice DPP.", pdfId: 3 },
            { week: "Month 3", subject: "Chemistry", title: "Atomic Structure & Chemical Bonding", desc: "VSEPR theory notes & hybridization tricks.", pdfId: 2 }
        ]
    },
    "JEE Main": {
        title: "JEE Main & Advanced",
        subtitle: "High-weightage chronological crash & revision sequence",
        modules: [
            { week: "Step 1", subject: "Physics", title: "Electrostatics & Modern Physics DPP", desc: "High-scoring chapters with previous year trends.", pdfId: 6 },
            { week: "Step 2", subject: "Mathematics", title: "Calculus Shortcuts & Definite Integration", desc: "Speed tricks for solving MCQs under 60 seconds.", pdfId: 3 },
            { week: "Step 3", subject: "Previous Papers", title: "Last 10 Years Solved JEE Papers", desc: "Chapter-wise & shift-wise PYQ archive.", pdfId: 5 },
            { week: "Step 4", subject: "Mock Tests", title: "All-India CBT Full Mock Test #01", desc: "NTA pattern 90-question test with solutions.", pdfId: 4 }
        ]
    },
    "NEET": {
        title: "NEET UG",
        subtitle: "NCERT-focused chronological revision tracker",
        modules: [
            { week: "Phase 1", subject: "Chemistry", title: "Organic Reaction Mechanisms", desc: "Must-know reactions directly from NCERT.", pdfId: 2 },
            { week: "Phase 2", subject: "Physics", title: "Semiconductors & Modern Physics", desc: "Quick revision notes & formula bank.", pdfId: 6 },
            { week: "Phase 3", subject: "Previous Papers", title: "10 Years Solved NEET Papers", desc: "Analyze repeating question patterns.", pdfId: 5 }
        ]
    },
    "Class 10": {
        title: "Class 10 Boards",
        subtitle: "Structured chapter sequence for top board scores",
        modules: [
            { week: "Term 1", subject: "Physics", title: "Light: Reflection, Refraction & Electricity", desc: "Ray diagrams, numericals & NCERT solutions.", pdfId: 6 },
            { week: "Term 2", subject: "Mathematics", title: "Trigonometry & Quadratic Formulas", desc: "Step-by-step board marking guide.", pdfId: 3 },
            { week: "Revision", subject: "Mock Tests", title: "Full Syllabus Sample Paper #01", desc: "Latest pattern board sample paper.", pdfId: 4 }
        ]
    },
    "Class 8": {
        title: "Class 8 Foundation",
        subtitle: "Concept-first notes for school exams",
        modules: [
            { week: "Lesson 9", subject: "Chemistry", title: "The Amazing World of Solutes, Solvents & Solutions", desc: "Class notes & quick definitions from Notion.", pdfId: 1 }
        ]
    }
};