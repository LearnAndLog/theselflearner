/* ============================================================
   The Self Learner - Teacher Paper Builder Engine
   File: js/paper-builder.js
   2-click printable Question Paper + separate Answer Key generator.
   Uses CSS @media print for clean PDF / paper output.
   ============================================================ */

window.PaperBuilder = (function () {
    /**
     * Filters questions from the Single Source of Truth bank.
     */
    function filterQuestions({ subject = 'All', chapter = 'All', difficulty = 'All', limit = 10 } = {}) {
        const bank = window.questionBank || [];
        return bank
            .filter(q => {
                const okSub = subject === 'All' || q.subject === subject;
                const okChap = chapter === 'All' || q.chapter === chapter;
                const okDiff = difficulty === 'All' || q.difficulty === difficulty;
                return okSub && okChap && okDiff;
            })
            .slice(0, Number(limit) || 10);
    }

    /**
     * Returns unique subjects and chapters from the bank.
     */
    function getMetaOptions() {
        const bank = window.questionBank || [];
        const subjects = ['All', ...new Set(bank.map(q => q.subject))];
        const chapters = ['All', ...new Set(bank.map(q => q.chapter))];
        return { subjects, chapters };
    }

    /**
     * Triggers the browser's print dialog (Save as PDF or Print).
     */
    function printPaper() {
        window.print();
    }

    return {
        filterQuestions,
        getMetaOptions,
        printPaper
    };
})();