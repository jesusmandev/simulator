// ============================================
// Pre-ICFES Simulator - Main Application
// Handles all logic, navigation, and animations
// ============================================

// Application State
let state = {
    questions: [],
    currentQuestionIndex: 0,
    selectedAnswers: [],
    score: 0,
    correctAnswers: 0,
    incorrectAnswers: 0
};

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const questionScreen = document.getElementById('question-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

// Progress Elements
const currentNum = document.getElementById('current-num');
const currentSubject = document.getElementById('current-subject');
const progressBar = document.getElementById('progress-bar');

// Question Elements
const questionNumber = document.getElementById('question-number');
const questionCategory = document.getElementById('question-category');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

// Results Elements
const resultBadge = document.getElementById('result-badge');
const badgeIcon = document.getElementById('badge-icon');
const resultTitle = document.getElementById('result-title');
const resultMessage = document.getElementById('result-message');
const scoreNumber = document.getElementById('score-number');
const scoreRing = document.getElementById('score-ring');
const correctAnswersEl = document.getElementById('correct-answers');
const incorrectAnswersEl = document.getElementById('incorrect-answers');
const percentageEl = document.getElementById('percentage');
const motivationText = document.getElementById('motivation-text');

// ============================================
// Event Listeners
// ============================================

startBtn.addEventListener('click', startSimulator);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartSimulator);

// ============================================
// Core Functions
// ============================================

function startSimulator() {
    // Generate 500 random questions
    state.questions = getRandomQuestions(500);
    state.currentQuestionIndex = 0;
    state.selectedAnswers = [];
    state.score = 0;
    state.correctAnswers = 0;
    state.incorrectAnswers = 0;
    
    // Navigate to question screen
    showScreen(questionScreen);
    displayQuestion();
}

function displayQuestion() {
    const question = state.questions[state.currentQuestionIndex];
    const questionNum = state.currentQuestionIndex + 1;
    
    // Update progress
    currentNum.textContent = questionNum;
    currentSubject.textContent = question.category;
    progressBar.style.width = `${(questionNum / state.questions.length) * 100}%`;
    
    // Update question info
    questionNumber.textContent = `Pregunta ${questionNum}`;
    questionCategory.textContent = question.category;
    questionText.textContent = question.question;
    
    // Clear and create options
    optionsContainer.innerHTML = '';
    nextBtn.disabled = true;
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.innerHTML = `
            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
            <span class="option-text">${option}</span>
        `;
        button.addEventListener('click', () => selectOption(index, button));
        optionsContainer.appendChild(button);
    });
    
    // Animate question card
    const questionCard = document.querySelector('.question-card');
    questionCard.style.animation = 'none';
    setTimeout(() => {
        questionCard.style.animation = 'scaleIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    }, 10);
}

function selectOption(optionIndex, button) {
    // Remove selection from all buttons
    const allButtons = optionsContainer.querySelectorAll('.option-btn');
    allButtons.forEach(btn => btn.classList.remove('selected'));
    
    // Select current button
    button.classList.add('selected');
    
    // Store selection
    state.selectedAnswers[state.currentQuestionIndex] = optionIndex;
    
    // Enable next button
    nextBtn.disabled = false;
}

function nextQuestion() {
    const currentQuestion = state.questions[state.currentQuestionIndex];
    const userAnswer = state.selectedAnswers[state.currentQuestionIndex];
    
    // Check if answer is correct
    if (userAnswer === currentQuestion.correct) {
        state.correctAnswers++;
        state.score++;
    } else {
        state.incorrectAnswers++;
    }
    
    // Move to next question or show results
    state.currentQuestionIndex++;
    
    if (state.currentQuestionIndex < state.questions.length) {
        displayQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    const percentage = (state.score / state.questions.length) * 100;
    const passed = state.score >= 250;
    
    // Show results screen
    showScreen(resultsScreen);
    
    // Update badge
    if (passed) {
        resultBadge.classList.add('passed');
        badgeIcon.textContent = '🎉';
        resultTitle.textContent = '¡Felicitaciones!';
        resultTitle.classList.add('passed');
        resultMessage.textContent = '¡Has aprobado el simulacro Pre-ICFES!';
    } else {
        resultBadge.classList.add('failed');
        badgeIcon.textContent = '📚';
        resultTitle.textContent = 'Sigue Practicando';
        resultTitle.classList.add('failed');
        resultMessage.textContent = 'No alcanzaste el puntaje mínimo, pero puedes intentarlo de nuevo.';
    }
    
    // Animate score
    animateScore(state.score);
    
    // Update stats
    correctAnswersEl.textContent = state.correctAnswers;
    incorrectAnswersEl.textContent = state.incorrectAnswers;
    percentageEl.textContent = percentage.toFixed(1) + '%';
    
    // Show motivation
    showMotivation(passed, state.score);
}

function animateScore(finalScore) {
    const duration = 2000; // 2 seconds
    const start = Date.now();
    const startScore = 0;
    
    function update() {
        const now = Date.now();
        const progress = Math.min((now - start) / duration, 1);
        const currentScore = Math.floor(startScore + (finalScore - startScore) * progress);
        
        scoreNumber.textContent = currentScore;
        
        // Update ring
        const percentage = (currentScore / 500) * 100;
        const circumference = 2 * Math.PI * 90;
        const offset = circumference - (percentage / 100) * circumference;
        scoreRing.style.strokeDashoffset = offset;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    update();
}

function showMotivation(passed, score) {
    let message = '';
    
    if (passed) {
        if (score >= 450) {
            message = '¡Excelente trabajo! Tu desempeño es sobresaliente. Estás completamente preparado para el ICFES. 🌟';
        } else if (score >= 400) {
            message = '¡Muy bien! Tu preparación es sólida. Con un poco más de práctica estarás en el nivel más alto. 💪';
        } else if (score >= 350) {
            message = '¡Buen trabajo! Has demostrado un buen dominio de los temas. Sigue practicando para mejorar aún más. 📚';
        } else if (score >= 300) {
            message = '¡Aprobaste! Tienes una base sólida. Identifica tus áreas débiles y fortalécelas. 🎯';
        } else {
            message = '¡Felicidades por aprobar! Con dedicación y práctica constante alcanzarás puntuaciones más altas. 🚀';
        }
    } else {
        if (score >= 200) {
            message = 'Estás cerca de aprobar. Revisa los temas que más te cuestan y practica con más frecuencia. ¡No te rindas! 💡';
        } else if (score >= 150) {
            message = 'Necesitas fortalecer tus conocimientos. Dedica más tiempo al estudio y vuelve a intentarlo. ¡Tú puedes! 📖';
        } else if (score >= 100) {
            message = 'Hay mucho camino por recorrer, pero cada intento te acerca más a tu meta. Estudia con constancia. 🌱';
        } else {
            message = 'Este es solo el comienzo. No te desanimes. Cada gran logro empieza con el primer paso. ¡Adelante! 🌄';
        }
    }
    
    motivationText.textContent = message;
}

function restartSimulator() {
    // Reset badge classes
    resultBadge.classList.remove('passed', 'failed');
    resultTitle.classList.remove('passed', 'failed');
    
    // Navigate back to welcome screen
    showScreen(welcomeScreen);
    
    // Small delay before allowing restart
    setTimeout(() => {
        startBtn.disabled = false;
    }, 500);
}

function showScreen(screen) {
    // Hide all screens
    [welcomeScreen, questionScreen, resultsScreen].forEach(s => {
        s.classList.remove('active');
        s.style.display = 'none';
    });
    
    // Show target screen with animation
    screen.style.display = 'block';
    setTimeout(() => {
        screen.classList.add('active');
    }, 10);
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// ============================================
// Initialization
// ============================================

// Add smooth scrolling
document.documentElement.style.scrollBehavior = 'smooth';

// Prevent accidental page reload
window.addEventListener('beforeunload', (e) => {
    if (state.currentQuestionIndex > 0 && state.currentQuestionIndex < state.questions.length) {
        e.preventDefault();
        e.returnValue = '';
    }
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (questionScreen.classList.contains('active')) {
        // Number keys 1-4 to select options
        if (e.key >= '1' && e.key <= '4') {
            const optionIndex = parseInt(e.key) - 1;
            const buttons = optionsContainer.querySelectorAll('.option-btn');
            if (buttons[optionIndex]) {
                buttons[optionIndex].click();
            }
        }
        // Enter to go to next question
        if (e.key === 'Enter' && !nextBtn.disabled) {
            nextBtn.click();
        }
    }
});

// Add touch support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0 && !nextBtn.disabled && questionScreen.classList.contains('active')) {
            // Swipe left - next question
            nextBtn.click();
        }
    }
}

// ============================================
// Additional Features
// ============================================

// Add visual feedback for correct/incorrect (optional enhancement)
function showAnswerFeedback(isCorrect) {
    const feedback = document.createElement('div');
    feedback.className = 'answer-feedback';
    feedback.textContent = isCorrect ? '✓ Correcto' : '✗ Incorrecto';
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        padding: 2rem 3rem;
        background: ${isCorrect ? 'var(--color-success)' : 'var(--color-error)'};
        color: white;
        border-radius: 20px;
        font-size: 2rem;
        font-weight: bold;
        z-index: 10000;
        animation: feedbackPop 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    `;
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.remove();
    }, 1000);
}

// Add CSS for feedback animation
const style = document.createElement('style');
style.textContent = `
    @keyframes feedbackPop {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.2);
        }
        100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);


// Analytics (optional - can track progress)
function trackProgress() {
    if (state.currentQuestionIndex > 0) {
        const progress = {
            currentQuestion: state.currentQuestionIndex,
            totalQuestions: state.questions.length,
            score: state.score,
            percentage: (state.currentQuestionIndex / state.questions.length * 100).toFixed(1)
        };
        console.log('Progreso:', progress);
    }
}

// Call trackProgress periodically
setInterval(trackProgress, 30000); // Every 30 seconds

// Performance optimization: Preload next question
function preloadNextQuestion() {
    if (state.currentQuestionIndex + 1 < state.questions.length) {
        // Preload next question data
        const nextQuestion = state.questions[state.currentQuestionIndex + 1];
        // This helps with smooth transitions
    }
}


// Easter egg: Konami code for instant perfect score (just for fun)
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-konamiSequence.length);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        console.log('🎮 Código Konami activado - Modo desarrollador');
    }
});