const quizQuestions = [
    {
        question: "What is the name of the language used to add interactivity to web pages?",
        answer: "javascript"
    },
    {
        question: "What keyword declares a variable that cannot be reassigned?",
        answer: "const"
    },
    {
        question: "What method converts text to lowercase?",
        answer: "tolowercase"
    },
    {
        question: "What data structure stores an ordered collection of values?",
        answer: "array"
    },
    {
        question: "What HTML element is used to run JavaScript?",
        answer: "script"
    }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        const response = prompt((i + 1) + ". " + quizQuestions[i].question);
        const userAnswer = (response || "").toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct!");
        } else {
            alert("Incorrect. The correct answer is: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz complete! Your final score is " + score + " out of " + quizQuestions.length + ".");
}

runQuiz();
