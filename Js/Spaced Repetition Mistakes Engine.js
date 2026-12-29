/* ============================================================
   The Self Learner - Spaced Repetition Mistakes Engine
   File: js/mistakes-engine.js
   Principle: "Get one right and it goes quiet; miss it and it comes back."
   Works offline via localStorage (GitHub Pages) and syncs with Flask API if running.
   ============================================================ */

window.MistakesEngine = (function () {
    const STORAGE_KEY = 'tsl_mistakes_v1';
    const FIXED_KEY = 'tsl_fixed_count_v1';

    function loadQueue() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        } catch (e) {
            return [];
        }
    }

    function saveQueue(queue) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(queue));
        } catch (e) {
            console.warn('Could not save mistakes queue:', e);
        }
    }

    function getFixedCount() {
        return parseInt(localStorage.getItem(FIXED_KEY) || '0', 10);
    }

    function setFixedCount(count) {
        localStorage.setItem(FIXED_KEY, String(count));
    }

    /**
     * Records a wrong or "review later" question.
     * @param {string} questionId
     * @param {'wrong'|'review_later'} status
     */
    function addMistake(questionId, status = 'wrong') {
        const queue = loadQueue();
        const existing = queue.find(item => item.id === questionId);
        if (existing) {
            existing.status = status;
            existing.missedCount = (existing.missedCount || 1) + 1;
            existing.updatedAt = new Date().toISOString();
        } else {
            queue.push({
                id: questionId,
                status,
                missedCount: 1,
                updatedAt: new Date().toISOString()
            });
        }
        saveQueue(queue);

        // Optional Flask backend sync
        if (window.location.protocol.startsWith('http')) {
            fetch('/api/mistakes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question_id: questionId, status })
            }).catch(() => {});
        }
    }

    /**
     * Marks a question as fixed (removes it from the active mistake queue).
     */
    function markFixed(questionId) {
        const queue = loadQueue();
        const nextQueue = queue.filter(item => item.id !== questionId);
        if (nextQueue.length < queue.length) {
            saveQueue(nextQueue);
            setFixedCount(getFixedCount() + 1);
        }

        if (window.location.protocol.startsWith('http')) {
            fetch('/api/mistakes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question_id: questionId, status: 'fixed' })
            }).catch(() => {});
        }
    }

    /**
     * Returns full question objects for the mistake queue.
     */
    function getMistakeQuestions() {
        const queue = loadQueue();
        const bank = window.questionBank || [];
        return queue
            .map(entry => {
                const q = bank.find(item => item.id === entry.id);
                return q ? { ...q, mistakeStatus: entry.status, missedCount: entry.missedCount } : null;
            })
            .filter(Boolean);
    }

    /**
     * Returns a daily session of up to N mistakes (default 5, like PYQ Vault).
     */
    function getDailyFixBatch(limit = 5) {
        return getMistakeQuestions().slice(0, limit);
    }

    function clearAll() {
        saveQueue([]);
        setFixedCount(0);
    }

    return {
        loadQueue,
        getMistakeQuestions,
        getDailyFixBatch,
        getFixedCount,
        addMistake,
        markFixed,
        clearAll
    };
})();