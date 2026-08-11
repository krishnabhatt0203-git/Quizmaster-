const ScoreCalculator = {
    calculate(questions, userAnswers, timeTakenSeconds) {
        let correct = 0;
        let wrong = 0;
        let skipped = 0;

        const detailedReview = questions.map((q, idx) => {
            const userAns = userAnswers[idx];
            let status = 'skipped';

            if (userAns !== undefined && userAns !== null) {
                if (userAns === q.answer) {
                    correct++;
                    status = 'correct';
                } else {
                    wrong++;
                    status = 'wrong';
                }
            } else {
                skipped++;
            }

            return {
                questionText: q.question,
                options: q.options,
                correctAnswer: q.answer,
                userAnswer: userAns,
                status: status,
                explanation: q.explanation
            };
        });

        const total = questions.length;
        const percentage = Math.round((correct / total) * 100);

        return {
            total,
            correct,
            wrong,
            skipped,
            percentage,
            timeTakenSeconds,
            detailedReview
        };
    }
};