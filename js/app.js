const QuizMasterApp = {
    quickStart(category, difficulty, count, time) {
        const config = { category, difficulty, count: parseInt(count), time: parseInt(time) };
        Utils.saveStorage('qm_active_quiz', config);
        
        // Correct path navigation based on current location
        const inPagesFolder = window.location.pathname.includes('/pages/');
        window.location.href = inPagesFolder ? 'quiz.html' : 'pages/quiz.html';
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const generatorForm = document.getElementById('generator-form');
    if (generatorForm) {
        generatorForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const category = document.getElementById('gen-category').value;
            const difficulty = document.getElementById('gen-difficulty').value;
            const count = document.getElementById('gen-count').value;
            const time = document.getElementById('gen-time').value;

            QuizMasterApp.quickStart(category, difficulty, count, time);
        });
    }

    // Results Loader Integration
    if (window.location.pathname.includes('result.html')) {
        const resultData = Utils.getStorage('qm_last_result');
        if (resultData) {
            document.getElementById('score-percentage').textContent = `${resultData.percentage}%`;
            document.getElementById('score-text').textContent = `${resultData.correct} / ${resultData.total} Correct`;
            document.getElementById('res-correct').textContent = resultData.correct;
            document.getElementById('res-wrong').textContent = resultData.wrong;
            document.getElementById('res-skipped').textContent = resultData.skipped;
            document.getElementById('res-time').textContent = `${resultData.timeTakenSeconds}s`;

            const expContainer = document.getElementById('explanations-container');
            expContainer.innerHTML = '';
            resultData.detailedReview.forEach((item, idx) => {
                const div = document.createElement('div');
                div.className = 'review-item';
                div.innerHTML = `
                    <h4>Q${idx + 1}: ${item.questionText}</h4>
                    <p><strong>Your Answer:</strong> ${item.userAnswer !== null ? item.options[item.userAnswer] : 'Skipped'} 
                       <span style="color: ${item.status === 'correct' ? 'var(--success)' : 'var(--danger)'}">(${item.status.toUpperCase()})</span></p>
                    <p><strong>Correct Answer:</strong> ${item.options[item.correctAnswer]}</p>
                    <p style="color: var(--text-secondary); margin-top: 0.5rem;"><em>Explanation:</em> ${item.explanation}</p>
                `;
                expContainer.appendChild(div);
            });
        }
    }
});