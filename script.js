const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },

    {
        question: "Which language is used to style web pages?",
        options: [
            "HTML",
            "CSS",
            "Java",
            "Python"
        ],
        answer: 1
    },

    {
        question: "Which language is mainly used to add interactivity to web pages?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        answer: 2
    },

    {
        question: "Which symbol is used for an ID selector in CSS?",
        options: [
            ".",
            "#",
            "*",
            "@"
        ],
        answer: 1
    },

    {
        question: "Which keyword declares a variable in JavaScript?",
        options: [
            "variable",
            "var",
            "define",
            "declare"
        ],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let selected = false;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-btn");
const questionNumber = document.getElementById("question-number");

const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const scoreElement = document.getElementById("score");

function loadQuestion() {

    selected = false;

    const question = questions[currentQuestion];

    questionElement.textContent = question.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    optionsElement.innerHTML = "";

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option");

        button.addEventListener("click", () => checkAnswer(button, index));

        optionsElement.appendChild(button);
    });
}

function checkAnswer(button, selectedAnswer) {

    if (selected) {
        return;
    }

    selected = true;

    const correctAnswer = questions[currentQuestion].answer;

    const allOptions = document.querySelectorAll(".option");

    if (selectedAnswer === correctAnswer) {

        button.classList.add("correct");
        score++;

    } else {

        button.classList.add("wrong");

        allOptions[correctAnswer].classList.add("correct");
    }
}

nextButton.addEventListener("click", () => {

    if (!selected) {
        alert("Please select an answer.");
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResult();
    }
});

function showResult() {

    quizBox.classList.add("hide");
    resultBox.classList.remove("hide");

    scoreElement.textContent =
        `Your Score: ${score} / ${questions.length}`;
}

function restartQuiz() {

    currentQuestion = 0;
    score = 0;

    resultBox.classList.add("hide");
    quizBox.classList.remove("hide");

    loadQuestion();
}

loadQuestion();