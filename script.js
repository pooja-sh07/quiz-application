const questions = [
{
question: "Which language is used for web styling?",
answers: [
{text: "HTML", correct: false},
{text: "CSS", correct: true},
{text: "Python", correct: false},
{text: "Java", correct: false}
]
},
{
question: "Which tag is used for headings?",
answers: [
{text: "&lt;head&gt;", correct: false},
{text: "&lt;p&gt;", correct: false},
{text: "&lt;h1&gt;", correct: true},
{text: "&lt;div&gt;", correct: false}
]
},
{
question: "Which language makes websites interactive?",
answers: [
{text: "JavaScript", correct: true},
{text: "CSS", correct: false},
{text: "HTML", correct: false},
{text: "SQL", correct: false}
]
},
{
question: "What does HTML stand for?",
answers: [
{text: "Hyper Text Markup Language", correct: true},
{text: "High Text Machine Language", correct: false},
{text: "Hyper Transfer Markup Language", correct: false},
{text: "Home Tool Markup Language", correct: false}
]
}
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
currentQuestionIndex = 0;
score = 0;
showQuestion();
}

function showQuestion(){
resetState();

let currentQuestion = questions[currentQuestionIndex];
questionElement.innerHTML = currentQuestion.question;

currentQuestion.answers.forEach(answer=>{
const button = document.createElement("button");
button.innerHTML = answer.text;
button.classList.add("btn");

if(answer.correct){
button.dataset.correct = answer.correct;
}

button.addEventListener("click",selectAnswer);
answerButtons.appendChild(button);
});
}

function resetState(){
nextButton.style.display = "none";
answerButtons.innerHTML = "";
}

function selectAnswer(e){
const selectedBtn = e.target;
const correct = selectedBtn.dataset.correct === "true";

if(correct){
selectedBtn.classList.add("correct");
score++;
}else{
selectedBtn.classList.add("wrong");
}

Array.from(answerButtons.children).forEach(button=>{
if(button.dataset.correct === "true"){
button.classList.add("correct");
}
button.disabled = true;
});

nextButton.style.display = "block";
}

nextButton.addEventListener("click",()=>{

currentQuestionIndex++;

if(currentQuestionIndex < questions.length){
showQuestion();
}else{
showResult();
}
});

function showResult(){

document.getElementById("question-container").classList.add("hide");
nextButton.style.display = "none";

const resultBox = document.getElementById("result-box");
resultBox.classList.remove("hide");

document.getElementById("score").innerHTML =
`You scored ${score} out of ${questions.length}`;
}

startQuiz();