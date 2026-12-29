/* ============================================================
   The Self Learner - Mastery Map Engine
   File: js/mastery-map.js
   Tracks every answered question by Chapter & Subtopic:
   - < 50%  : to fix (red)
   - 50-75% : nearly there (amber)
   - > 75%  : mastered (green)
   ============================================================ */

window.MasteryMap = (function () {
    const STORAGE_KEY = 'tsl_mastery_attempts_v1';

    function loadAttempts() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        } catch (e) {
            return [];
        }
    }

    function saveAttempts(attempts) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(attempts));
        } catch (e) {
            console.warn('Could not save mastery attempts:', e);
        }
    }

    /**
     * Records a single question attempt.
     */
    function recordAttempt(question, isCorrect) {
        if (!question) return;
        const attempts = loadAttempts();
        attempts.push({
            questionId: question.id,
            subject: question.subject,
            chapter: question.chapter,
            subtopic: question.subtopic,
            isCorrect: Boolean(isCorrect),
            timestamp: new Date().toISOString()
        });
        saveAttempts(attempts);

        // Automatically sync with MistakesEngine
        if (window.MistakesEngine) {
            if (!isCorrect) {
                window.MistakesEngine.addMistake(question.id, 'wrong');
            } else {
                window.MistakesEngine.markFixed(question.id);
            }
        }

        // Optional Flask backend sync
        if (window.location.protocol.startsWith('http')) {
            fetch('/api/attempts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    question_id: question.id,
                    is_correct: Boolean(isCorrect),
                    chapter: question.chapter,
                    subtopic: question.subtopic
                })
            }).catch(() => {});
        }
    }

    function getStatusBadge(accuracy, total) {
        if (total < 1) {
            return { label: 'not attempted', className: 'bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700', barColor: 'bg-slate-300 dark:bg-slate-700' };
        }
        if (accuracy < 50) {
            return { label: 'to fix', className: 'mastery-fix border', barColor: 'bg-rose-500' };
        }
        if (accuracy <= 75) {
            return { label: 'nearly there', className: 'mastery-nearly border', barColor: 'bg-amber-500' };
        }
        return { label: 'mastered', className: 'mastery-mastered border', barColor: 'bg-emerald-500' };
    }

    /**
     * Groups the entire question bank by Chapter -> Subtopic with accuracy stats.
     */
    function getChapterSummary() {
        const bank = window.questionBank || [];
        const attempts = loadAttempts();
        const chapterMap = {};

        bank.forEach(q => {
            if (!chapterMap[q.chapter]) {
                chapterMap[q.chapter] = {
                    chapter: q.chapter,
                    subject: q.subject,
                    subtopics: {},
                    totalAttempts: 0,
                    correctAttempts: 0
                };
            }
            if (!chapterMap[q.chapter].subtopics[q.subtopic]) {
                chapterMap[q.chapter].subtopics[q.subtopic] = {
                    subtopic: q.subtopic,
                    total: 0,
                    correct: 0
                };
            }
        });

        attempts.forEach(a => {
            const ch = chapterMap[a.chapter];
            if (!ch) return;
            ch.totalAttempts++;
            if (a.isCorrect) ch.correctAttempts++;

            const sub = ch.subtopics[a.subtopic];
            if (sub) {
                sub.total++;
                if (a.isCorrect) sub.correct++;
            }
        });

        return Object.values(chapterMap).map(ch => {
            const accuracy = ch.totalAttempts > 0 ? Math.round((ch.correctAttempts / ch.totalAttempts) * 100) : 0;
            const subtopicList = Object.values(ch.subtopics).map(s => {
                const subAcc = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
                return { ...s, accuracy: subAcc, status: getStatusBadge(subAcc, s.total) };
            });
            return {
                ...ch,
                accuracy,
                status: getStatusBadge(accuracy, ch.totalAttempts),
                subtopics: subtopicList
            };
        });
    }

    function resetProgress() {
        saveAttempts([]);
    }

    return {
        loadAttempts,
        recordAttempt,
        getChapterSummary,
        getStatusBadge,
        resetProgress
    };
})();