/* ============================================================
   The Self Learner - Timed Mock Test Engine
   File: js/quiz-engine.js
   Powers pages/mock-test.html with countdown timer, auto-grading,
   subject-wise score split, and MistakesEngine/MasteryMap sync.
   ============================================================ */

window.QuizEngine = (function () {
    let activeQuestions = [];
    let userAnswers = {};
    let currentIndex = 0;
    let timerInterval = null;
    let secondsLeft = 0;
    let totalDuration = 0;
    let onFinishCallback = null;

    function formatTime(secs) {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function startTest(questions, durationMinutes, onTick, onFinish) {
        activeQuestions = questions || [];
        userAnswers = {};
        currentIndex = 0;
        totalDuration = durationMinutes * 60;
        secondsLeft = totalDuration;
        onFinishCallback = onFinish;

        clearInterval(timerInterval);
        if (onTick) onTick(formatTime(secondsLeft), secondsLeft);

        timerInterval = setInterval(() => {
            secondsLeft--;
            if (onTick) onTick(formatTime(Math.max(0, secondsLeft)), secondsLeft);
            if (secondsLeft <= 0) {
                clearInterval(timerInterval);
                submitTest();
            }
        }, 1000);
    }

    function selectAnswer(questionId, optionIndex) {
        userAnswers[questionId] = optionIndex;
    }

    function getAnswer(questionId) {
        return userAnswers[questionId];
    }

    function setIndex(idx) {
        if (idx >= 0 && idx < activeQuestions.length) {
            currentIndex = idx;
        }
        return currentIndex;
    }

    function submitTest() {
        clearInterval(timerInterval);
        const timeTaken = totalDuration - Math.max(0, secondsLeft);

        let correct = 0;
        let wrong = 0;
        let skipped = 0;
        const subjectSplit = {};

        activeQuestions.forEach(q => {
            if (!subjectSplit[q.subject]) {
                subjectSplit[q.subject] = { correct: 0, wrong: 0, skipped: 0, total: 0 };
            }
            subjectSplit[q.subject].total++;

            const picked = userAnswers[q.id];
            if (picked === undefined || picked === null) {
                skipped++;
                subjectSplit[q.subject].skipped++;
            } else if (picked === q.correctAnswer) {
                correct++;
                subjectSplit[q.subject].correct++;
                if (window.MasteryMap) window.MasteryMap.recordAttempt(q, true);
            } else {
                wrong++;
                subjectSplit[q.subject].wrong++;
                if (window.MasteryMap) window.MasteryMap.recordAttempt(q, false);
            }
        });

        const result = {
            total: activeQuestions.length,
            correct,
            wrong,
            skipped,
            attempted: correct + wrong,
            accuracy: (correct + wrong) > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0,
            score: correct * 4 - wrong, // Standard +4 / -1 JEE/NEET marking
            maxScore: activeQuestions.length * 4,
            timeTaken: formatTime(timeTaken),
            subjectSplit,
            questions: activeQuestions,
            userAnswers
        };

        if (window.location.protocol.startsWith('http')) {
            fetch('/api/mock-results', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    test_name: 'Mock Test',
                    score: result.score,
                    total: result.maxScore,
                    time_taken: result.timeTaken
                })
            }).catch(() => {});
        }

        if (onFinishCallback) onFinishCallback(result);
        return result;
    }

    function stopTimer() {
        clearInterval(timerInterval);
    }

    return {
        startTest,
        selectAnswer,
        getAnswer,
        setIndex,
        getCurrentIndex: () => currentIndex,
        getQuestions: () => activeQuestions,
        submitTest,
        stopTimer,
        formatTime
    };
})();