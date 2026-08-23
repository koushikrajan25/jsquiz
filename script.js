const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const resultsSection = document.getElementById("resultsSection");

const scoreValue = document.getElementById("scoreValue");
const correctValue = document.getElementById("correctValue");
const wrongValue = document.getElementById("wrongValue");
const correctNumbersSpan = document.getElementById("correctNumbers");
const wrongNumbersSpan = document.getElementById("wrongNumbers");


const quizQuestions = [
  {
    question: "Q1 (HTML): What tag is used to create a hyperlink in HTML? (e.g. <___>)",
    answer: "a"
  },
  {
    question: "Q2 (HTML): What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Q3 (CSS): Which CSS property is used to change the text color?",
    answer: "color"
  },
  {
    question: "Q4 (CSS): What symbol is used to select a class in CSS? (e.g. ___classname)",
    answer: "."
  },
  {
    question: "Q5 (JavaScript): Which keyword is used to declare a constant variable in JavaScript?",
    answer: "const"
  },
    {
    question: "Q6 (HTML): Which tag is used to display an image? (e.g. <___>)",
    answer: "img"
    },
    {
    question: "Q7 (HTML): Which attribute gives an image its source file path?",
    answer: "src"
    },
    {
    question: "Q8 (HTML): Which tag creates the largest heading? (e.g. <___>)",
    answer: "h1"
    },
    {
    question: "Q9 (HTML): Which tag is used to create a paragraph? (e.g. <___>)",
    answer: "p"
    },
    {
    question: "Q10 (HTML): Which attribute provides alternative text for an image?",
    answer: "alt"
    },
    {
    question: "Q11 (CSS): Which symbol is used to select an ID in CSS? (e.g. ___header)",
    answer: "#"
    },
    {
    question: "Q12 (CSS): Which CSS property changes the background color?",
    answer: "background-color"
    },
    {
    question: "Q13 (CSS): Which CSS property changes the font size?",
    answer: "font-size"
    },
    {
    question: "Q14 (CSS): Which CSS property makes text bold?",
    answer: "font-weight"
    },
    {
    question: "Q15 (CSS): Which CSS property adds space inside an element?",
    answer: "padding"
    },
    {
    question: "Q16 (JavaScript): Which function displays a message box?",
    answer: "alert"
    },
    {
    question: "Q17 (JavaScript): Which function asks the user for text input?",
    answer: "prompt"
    },
    {
    question: "Q18 (JavaScript): Which function shows an OK and Cancel box?",
    answer: "confirm"
    },
    {
    question: "Q19 (JavaScript): Which keyword declares a variable that can be changed?",
    answer: "let"
    },
    {
    question: "Q20 (JavaScript): Which method selects an HTML element by its ID?",
    answer: "getelementbyid"
    }
];


let score = 0;   
let correctCount = 0;  
let wrongCount = 0; 
let correctQuestionNumbers = []; 
let wrongQuestionNumbers = []; 


function resetQuizData() {
  score = 0;
  correctCount = 0;
  wrongCount = 0;
  correctQuestionNumbers = [];
  wrongQuestionNumbers = [];
}


function runQuiz() {

  for (let i = 0; i < quizQuestions.length; i++) {

    const currentQuestion = quizQuestions[i];
    const questionNumber = i + 1; 

    let userAnswer = prompt(currentQuestion.question);

    if (userAnswer === null) {
      userAnswer = "";
    }

    const cleanedUserAnswer = userAnswer.trim().toLowerCase();
    const cleanedCorrectAnswer = currentQuestion.answer.trim().toLowerCase();

    if (cleanedUserAnswer === cleanedCorrectAnswer) {
      score++;          
      correctCount++;    
      correctQuestionNumbers.push(questionNumber);

      alert("✅ Correct! Well done.");
    } else {
      wrongCount++;        
      wrongQuestionNumbers.push(questionNumber); 

      alert("❌ Wrong! The correct answer was: " + currentQuestion.answer);
    }
  }

  showResults();
}


function showResults() {
  scoreValue.textContent = score;
  correctValue.textContent = correctCount;
  wrongValue.textContent = wrongCount;

  correctNumbersSpan.textContent = correctQuestionNumbers.length > 0
    ? correctQuestionNumbers.join(", ")
    : "None";

  wrongNumbersSpan.textContent = wrongQuestionNumbers.length > 0
    ? wrongQuestionNumbers.join(", ")
    : "None";
  resultsSection.classList.remove("hidden");
  startBtn.classList.add("hidden");
}


startBtn.addEventListener("click", function () {

  const wantsToStart = confirm("Do you want to start the quiz?");

  if (wantsToStart) {
    resetQuizData();
    runQuiz();
  } else {
    alert("Quiz cancelled. Come back anytime!");
  }
});


restartBtn.addEventListener("click", function () {


  resultsSection.classList.add("hidden");
  startBtn.classList.remove("hidden");

  resetQuizData();
});