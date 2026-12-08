const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which language adds style to a webpage?",
        answer: "css"
    },
    {
        question: "What does CSS stand for?",
        answer: "cascading style sheets"
    },
    {
        question: "Which HTML tag makes the biggest heading?",
        answer: "h1"
    },
    {
        question: "Which language can make a webpage interactive?",
        answer: "javascript"
    }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let answer = prompt(quizQuestions[i].question);

        if (answer === null) {
            answer = "";
        }

        answer = answer.toLowerCase().trim();

        if (answer === quizQuestions[i].answer) {
            score = score + 1;
            alert("Correct!");
        } else {
            alert("Not quite. The correct answer is: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz finished! Your score is " + score + " out of " + quizQuestions.length + ".");
}

runQuiz();
