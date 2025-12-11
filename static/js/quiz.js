const questions = [
    {
        question: "¿Qué residuo va al contenedor amarillo?",
        options: ["Papel", "Botella de plástico", "Vidrio", "Restos de comida"],
        correct: 1
    },
    {
        question: "¿Dónde se deben tirar las pilas usadas?",
        options: ["Basura orgánica", "Contenedor amarillo", "Puntos limpios específicos", "Al mar"],
        correct: 2
    },
    {
        question: "¿El cartón de pizza manchado de grasa se puede reciclar cartón?",
        options: ["Sí, siempre", "No, va a orgánico/resto", "Solo si la caja es cuadrada", "Depende de la marca"],
        correct: 1
    },
    {
        question: "¿Cuánto tarda una botella de plástico en degradarse?",
        options: ["1 año", "50 años", "Más de 400 años", "10 años"],
        correct: 2
    }
];

const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('quiz-result');
const startBtn = document.getElementById('start-quiz');

let currentQuestion = 0;
let score = 0;

if (startBtn) {
    startBtn.addEventListener('click', startQuiz);
}

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    resultContainer.style.display = 'none';
    showQuestion();
}

function showQuestion() {
    if (currentQuestion >= questions.length) {
        showResults();
        return;
    }

    const q = questions[currentQuestion];

    let html = `
        <div style="background: rgba(0,0,0,0.2); padding: 1.5rem; border-radius: 10px; margin-bottom: 1rem;">
            <h3 style="margin-bottom: 1rem; color: var(--secondary);">Pregunta ${currentQuestion + 1} de ${questions.length}</h3>
            <p style="font-size: 1.2rem; margin-bottom: 1.5rem;">${q.question}</p>
            <div style="display: grid; gap: 0.5rem;">
    `;

    q.options.forEach((opt, index) => {
        html += `<button onclick="answer(${index})" class="quiz-option" style="
            padding: 1rem; 
            text-align: left; 
            background: var(--surface); 
            border: 1px solid rgba(255,255,255,0.1); 
            color: var(--text); 
            border-radius: 5px; 
            cursor: pointer;
            transition: all 0.2s;
        ">${opt}</button>`;
    });

    html += `</div></div>`;
    quizContainer.innerHTML = html;
}

window.answer = function (index) {
    if (index === questions[currentQuestion].correct) {
        score++;
    }
    currentQuestion++;
    showQuestion();
}

function showResults() {
    const percentage = (score / questions.length) * 100;
    let message = "";
    let color = "";

    if (percentage === 100) {
        message = "¡Excelente! Eres un experto en reciclaje.";
        color = "var(--primary)";
    } else if (percentage >= 70) {
        message = "¡Muy bien! Tienes buenos conocimientos.";
        color = "var(--secondary)";
    } else {
        message = "Sigue aprendiendo. Revisa nuestra Guía de Reciclaje.";
        color = "var(--error)";
    }

    quizContainer.innerHTML = `
        <div style="text-align: center;">
            <h3 style="font-size: 2rem; color: ${color}; margin-bottom: 1rem;">Tu Puntuación: ${score}/${questions.length}</h3>
            <p style="font-size: 1.2rem; margin-bottom: 2rem;">${message}</p>
            <button onclick="startQuiz()" class="btn-highlight">Intentar de nuevo</button>
        </div>
    `;
}
