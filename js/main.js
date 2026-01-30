const questionElement = document.getElementById("question");
const answerButtonsElement = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const progressText = document.getElementById("progress-text");
const progressBar = document.getElementById("progress-bar");
const progressPercent = document.getElementById("progress-percent");
const body = document.body;

import { preguntas } from "./array.js";

let currentQuestionIndex = 0; // El puntero
let score = 0; // Opcional, si te piden nota final

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Siguiente";
    showQuestion();
}

function showQuestion() {
    resetState(); // Borra las respuestas de la pregunta anterior

    // 1. Cargar datos de la pregunta actual
    let currentQuestion = preguntas[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    
    // 2. Actualizar texto de pregunta
    questionElement.innerText = questionNo + ". " + currentQuestion.pregunta;

    // 3. Actualizar Contador ("Pregunta X de 10")
    progressText.innerText = `Pregunta ${questionNo} de ${preguntas.length}`;
    
    // 4. Actualizar Barra de Progreso
    // Cálculo: (pregunta actual / total) * 100
    let progressPercentValue = ((currentQuestionIndex) / preguntas.length) * 100;
    progressBar.style.width = progressPercentValue + "%";
    progressPercent.innerText = Math.round(progressPercentValue) + "%";

    // 5. Cambiar imagen de fondo del body
    if (currentQuestion.imagen) {
        document.body.style.backgroundImage = `url('${currentQuestion.imagen}')`;
    }

    // 6. Crear los botones de respuesta
    currentQuestion.respuestas.forEach(respuesta => {
        const button = document.createElement("button");
        button.innerText = respuesta.texto;
        button.classList.add("btn");
        
        // Guardamos si es correcta o no en el propio botón (dataset)
        if (respuesta.correcta) {
            button.dataset.correct = "true";
        }
        
        // Al hacer click, ejecutamos selectAnswer
        button.addEventListener("click", selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function resetState() {
    // Oculta el botón siguiente y borra los botones viejos
    nextButton.classList.add("hide");
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}


function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    // 1. Pintar el botón seleccionado
    if (isCorrect) {
        selectedBtn.classList.add("correct"); // Verde
        score++;
    } else {
        selectedBtn.classList.add("wrong"); // Rojo
    }

    // 2. IMPORTANTE: Mostrar cuál era la correcta si fallaste
    // Recorremos todos los botones y pintamos el correcto siempre
    Array.from(answerButtonsElement.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true; // Bloqueamos para que no puedan cambiar
    });

    // 3. Mostrar botón siguiente
    nextButton.classList.remove("hide");
}

function showScore() {
    resetState();

    questionElement.innerText = `Has respondido correctamente ${score} de ${preguntas.length} preguntas.`;

    progressText.innerText = "Quiz Finalizado";
    
    if (score <= 5) {
        questionElement.innerText += " 🍿 ¡Necesitas mejorar! Ve a ver más películas. 📽️";
    } else if (score <= 10) {
        questionElement.innerText += " 🎬 ¡Buen trabajo! Eres un cinéfilo en desarrollo. 🌟";
    } else if (score <= 15) {
        questionElement.innerText += " 🏆 ¡Excelente trabajo! ¡Casi eres Spielberg! 🎥✨";
    } else {
        questionElement.innerText += " 👑 ¡Eres un GENIO del cine! Hollywood te llama. 🎬🚀💫";
    }
    // mostrar porcentage de acierto diciendodo "Has acertado un X%"

    let percent = (score / preguntas.length) * 100;
    progressBar.style.width = "100%";
    progressPercent.innerText = Math.round(percent) + "% de acierto";

    nextButton.innerText = "Reiniciar";
    nextButton.classList.remove("hide");

    nextButton.addEventListener("click", () => {
        startQuiz();
    });
}

// Evento para el botón siguiente
nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < preguntas.length) {
        showQuestion();
    } else {
        // Fin del examen
        showScore();
    }
});

// Arrancar todo
startQuiz();

