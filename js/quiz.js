document.addEventListener('DOMContentLoaded', () => {
    const config = Utils.getStorage('qm_active_quiz');
    if (!config) {
        window.location.href = '../index.html';
        return;
    }

    let questions = [...questionBank];
    if (config.category !== 'All' && config.category !== 'Mixed') {
        questions = questions.filter(q => q.category === config.category);
    }
    if (config.difficulty !== 'all') {
        questions = questions.filter(q => q.difficulty === config.difficulty);
    }

    if (questions.length === 0) {
        questions = questionBank.slice(0, config.count);
    } else {
        questions = Utils.shuffleArray(questions).slice(0, config.count);
    }

    let currentIndex = 0;
    let userAnswers = new Array(questions.length).fill(null);
    let markedForReview = new Array(questions.length).fill(false);

    const timer = new QuizTimer(config.time, 
        (timeStr) => {
            document.getElementById('timer-text').textContent = timeStr;
        }, 
        () => {
            alert('Time Up! Auto submitting quiz.');
            submitQuiz();
        }
    );

    // Render Question
    function renderQuestion() {
        const q = questions[currentIndex];
        document.getElementById('question-text').textContent = `${currentIndex + 1}. ${q.question}`;
        document.getElementById('category-badge').textContent = q.category;
        document.getElementById('difficulty-badge').textContent = q.difficulty.toUpperCase();

        const optionsContainer = document.getElementById('options-grid');
        optionsContainer.innerHTML = '';

        q.options.forEach((opt, idx) => {
            const card = document.createElement('div');
            card.className = `option-card ${userAnswers[currentIndex] === idx ? 'selected' : ''}`;
            card.innerHTML = `<strong>${String.fromCharCode(65 + idx)}.</strong> ${opt}`;
            card.onclick = () => {
                userAnswers[currentIndex] = idx;
                renderQuestion();
                renderPalette();
            };
            optionsContainer.appendChild(card);
        });

        // Navigation state
        document.getElementById('prev-btn').disabled = currentIndex === 0;
        document.getElementById('progress-bar').style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
    }

    function renderPalette() {
        const palette = document.getElementById('question-palette');
        palette.innerHTML = '';
        questions.forEach((_, idx) => {
            const btn = document.createElement('button');
            btn.className = 'palette-btn';
            if (idx === currentIndex) btn.classList.add('current');
            if (userAnswers[idx] !== null) btn.classList.add('answered');
            if (markedForReview[idx]) btn.classList.add('marked');

            btn.textContent = idx + 1;
            btn.onclick = () => {
                currentIndex = idx;
                renderQuestion();
                renderPalette();
            };
            palette.appendChild(btn);
        });
    }

    function submitQuiz() {
        timer.stop();
        const results = ScoreCalculator.calculate(questions, userAnswers, timer.getTimeTaken());
        Utils.saveStorage('qm_last_result', results);
        window.location.href = 'result.html';
    }

    // Attach Action Handlers
    document.getElementById('prev-btn').onclick = () => { if (currentIndex > 0) { currentIndex--; renderQuestion(); renderPalette(); } };
    document.getElementById('next-btn').onclick = () => { if (currentIndex < questions.length - 1) { currentIndex++; renderQuestion(); renderPalette(); } };
    document.getElementById('mark-btn').onclick = () => { markedForReview[currentIndex] = !markedForReview[currentIndex]; renderPalette(); };
    document.getElementById('submit-btn').onclick = () => { if(confirm('Are you sure you want to submit?')) submitQuiz(); };

    // Initial Execution
    renderQuestion();
    renderPalette();
    timer.start();
});