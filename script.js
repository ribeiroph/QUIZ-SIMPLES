const questions = [
    {
        question: "Which is the largest animal in the world?",
        answers: [
            { text: "Shark", correct: false },
            { text: "Blue whale", correct: true },
            { text: "Elephant", correct: false },
            { text: "Giraffe", correct: false },
        ]
    },
    {
        question: "Which is the smallest country in the world?",
        answers: [
            { text: "Vatican City", correct: true },
            { text: "Bhutan", correct: false },
            { text: "Nepal", correct: false },
            { text: "Sri Lanka", correct: false },
        ]
    },
    {
        question: "Which is the largest desert in the world?",
        answers: [
            { text: "Kalahari", correct: false },
            { text: "Gobi", correct: false },
            { text: "Sahara", correct: false },
            { text: "Antarctica", correct: true },
        ]
    },
    {
        question: "Which is the smallest continent in the world?",
        answers: [
            { text: "Asia", correct: false },
            { text: "Australia", correct: true },
            { text: "Arctic", correct: false },
            { text: "Africa", correct: false },
        ]
    }
];

const questionElement = document.getElementById("question");
const progressElement = document.getElementById("progress");
const progressBar = document.getElementById("progress-bar");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.textContent = "Next";
    showQuestion();
}

function resetState() {
    nextButton.hidden = true;
    answerButtons.replaceChildren();
}

function updateProgress(completed) {
    progressBar.max = questions.length;
    progressBar.value = completed;
}

function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];

    progressElement.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    updateProgress(currentQuestionIndex);
    questionElement.textContent = currentQuestion.question;

    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = answer.text;
        button.classList.add("btn");
        button.dataset.correct = answer.correct;
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

function selectAnswer(event) {
    const selectedButton = event.currentTarget;

    if (selectedButton.dataset.correct === "true") {
        score++;
    } else {
        selectedButton.classList.add("incorrect");
    }

    // Always reveal the right answer and lock the options
    for (const button of answerButtons.children) {
        if (button.dataset.correct === "true") button.classList.add("correct");
        button.disabled = true;
    }

    updateProgress(currentQuestionIndex + 1);
    nextButton.hidden = false;
    nextButton.focus();
}

function showScore() {
    resetState();
    progressElement.textContent = "Result";
    questionElement.textContent = `You scored ${score} out of ${questions.length}!`;
    nextButton.textContent = "Restart";
    nextButton.hidden = false;
}

// Registered only once: adding it on every answer made the quiz skip questions
nextButton.addEventListener("click", () => {
    if (currentQuestionIndex >= questions.length) {
        startQuiz();
        return;
    }

    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
});

startQuiz();
