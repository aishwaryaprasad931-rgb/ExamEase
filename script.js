
const questions = [
    {
        question: "Which language is used for web page structure?",
        options: ["Python", "HTML", "Java", "C++"],
        answer: 1
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        answer: 2
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["int", "var", "define", "string"],
        answer: 1
    },
    {
        question: "Which data structure follows FIFO?",
        options: ["Stack", "Tree", "Queue", "Graph"],
        answer: 2
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "#", "<!--", "**"],
        answer: 0
    },
    {
        question: "Which company developed Java?",
        options: ["Microsoft", "Sun Microsystems", "Google", "IBM"],
        answer: 1
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        options: ["<link>", "<href>", "<a>", "<url>"],
        answer: 2
    },
    {
        question: "Which method displays output in the browser console?",
        options: [
            "print()",
            "console.log()",
            "display()",
            "show()"
        ],
        answer: 1
    },
    {
        question: "Which operator checks strict equality in JavaScript?",
        options: ["=", "==", "===", "!="],
        answer: 2
    },
    {
        question: "Which of these is a JavaScript data type?",
        options: ["Boolean", "Browser", "Website", "Keyboard"],
        answer: 0
    }
];

let currentQuestion = 0;
let selectedAnswers = [];
let student = "";
let timeLeft = 600;
let timerInterval = null;
let submitted = false;

const dashboard = document.getElementById("dashboard");
const exam = document.getElementById("exam");
const result = document.getElementById("result");

function startExam() {
    student = document.getElementById("studentName").value.trim();

    if (!student) {
        alert("Please enter your name!");
        return;
    }

    currentQuestion = 0;
    selectedAnswers = new Array(questions.length).fill(null);
    timeLeft = 600;
    submitted = false;

    dashboard.classList.add("hidden");
    result.classList.add("hidden");
    exam.classList.remove("hidden");

    displayQuestion();
    updateTimer();

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimer();

        if (timeLeft <= 0) {
            submitExam();
        }
    }, 1000);
}

function displayQuestion() {
    const q = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("question").textContent = q.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach((option, index) => {
        const label = document.createElement("label");

        label.className = "option";

        if (selectedAnswers[currentQuestion] === index) {
            label.classList.add("selected");
        }

        label.innerHTML = `
            <input type="radio" name="answer"
            value="${index}"
            ${selectedAnswers[currentQuestion] === index ? "checked" : ""}>
            ${option}
        `;

        label.addEventListener("click", () => {
            selectedAnswers[currentQuestion] = index;
            displayQuestion();
        });

        optionsDiv.appendChild(label);
    });

    document.getElementById("progressBar").style.width =
        ((currentQuestion + 1) / questions.length * 100) + "%";

    document.getElementById("prevBtn").disabled =
        currentQuestion === 0;

    document.getElementById("nextBtn").disabled =
        currentQuestion === questions.length - 1;
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        displayQuestion();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
}

function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    document.getElementById("timer").textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function submitExam() {
    if (submitted) return;

    const unanswered = selectedAnswers.filter(
        answer => answer === null
    ).length;

    if (timeLeft > 0 && unanswered > 0) {
        const confirmSubmit = confirm(
            `You have ${unanswered} unanswered questions. Submit anyway?`
        );

        if (!confirmSubmit) return;
    }

    submitted = true;
    clearInterval(timerInterval);

    let score = 0;

    questions.forEach((q, index) => {
        if (selectedAnswers[index] === q.answer) {
            score++;
        }
    });

    const percentage = (score / questions.length) * 100;

    exam.classList.add("hidden");
    result.classList.remove("hidden");

    document.getElementById("greeting").textContent =
        `Well done, ${student}!`;

    document.getElementById("score").textContent =
        `${score} / ${questions.length}`;

    document.getElementById("percentage").textContent =
        `Your Score: ${percentage}%`;

    document.getElementById("feedback").textContent =
        percentage >= 80 ? "Excellent Performance!" :
        percentage >= 50 ? "Good Job! Keep Practising!" :
        "Keep Learning and Try Again!";

    showReview();
}

function showReview() {
    const reviewDiv = document.getElementById("review");
    reviewDiv.innerHTML = "";

    questions.forEach((q, index) => {
        const isCorrect = selectedAnswers[index] === q.answer;

        const item = document.createElement("div");
        item.className = `review-item ${isCorrect ? "correct" : "incorrect"}`;

        const questionTitle = document.createElement("h4");
        questionTitle.textContent =
            `${index + 1}. ${q.question}`;

        const yourAnswer = document.createElement("p");
        yourAnswer.textContent =
            `Your Answer: ${selectedAnswers[index] === null
                ? "Not Answered"
                : q.options[selectedAnswers[index]]}`;

        const correctAnswer = document.createElement("p");
        correctAnswer.textContent =
            `Correct Answer: ${q.options[q.answer]}`;

        const status = document.createElement("strong");
        status.textContent = isCorrect ? "Correct" : "Incorrect";

        item.append(questionTitle, yourAnswer, correctAnswer, status);
        reviewDiv.appendChild(item);
    });
}

function restartExam() {
    clearInterval(timerInterval);

    currentQuestion = 0;
    selectedAnswers = [];
    timeLeft = 600;
    submitted = false;

    result.classList.add("hidden");
    dashboard.classList.remove("hidden");

    document.getElementById("studentName").value = "";
}
