var questions = [
  {
    question: "What is the capital of Nigeria?",
    options: ["Lagos", "Abuja", "Kano", "Ibadan"],
    answer: "Abuja"
  },
  {
    question: "How many continents are there in the world?",
    options: ["5", "6", "7", "8"],
    answer: "7"
  },
  {
    question: "What is 12 multiplied by 12?",
    options: ["124", "144", "132", "148"],
    answer: "144"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Jupiter", "Venus", "Saturn", "Mars"],
    answer: "Mars"
  }
];

var currentQuestion = 0;
var score = 0;
var answered = false;

function loadQuestion() {
  answered = false;

  var q = questions[currentQuestion];

  document.getElementById("question-number").textContent =
    "Question " + (currentQuestion + 1) + " of " + questions.length;

  document.getElementById("question-text").textContent = q.question;

  var container = document.getElementById("options-container");
  container.innerHTML = "";

  for (var i = 0; i < q.options.length; i++) {
    var btn = document.createElement("button");
    btn.textContent = q.options[i];
    btn.className = "option-btn";
    btn.onclick = function () {
      checkAnswer(this);
    };
    container.appendChild(btn);
  }

  document.getElementById("feedback").textContent = "";
  document.getElementById("feedback").className = "";
  document.getElementById("next-btn").style.display = "none";
}

function checkAnswer(selectedBtn) {
  if (answered) return;
  answered = true;

  var correctAnswer = questions[currentQuestion].answer;
  var allButtons = document.querySelectorAll(".option-btn");

  for (var i = 0; i < allButtons.length; i++) {
    allButtons[i].disabled = true;
  }

  if (selectedBtn.textContent === correctAnswer) {
    selectedBtn.classList.add("correct");
    document.getElementById("feedback").textContent = "Correct!";
    document.getElementById("feedback").className = "correct";
    score = score + 1;
  } else {
    selectedBtn.classList.add("wrong");
    document.getElementById("feedback").textContent = "Wrong! The correct answer is: " + correctAnswer;
    document.getElementById("feedback").className = "wrong";

    for (var j = 0; j < allButtons.length; j++) {
      if (allButtons[j].textContent === correctAnswer) {
        allButtons[j].classList.add("correct");
      }
    }
  }

  if (currentQuestion + 1 < questions.length) {
    document.getElementById("next-btn").style.display = "block";
  } else {
    setTimeout(showResult, 1200);
  }
}

function nextQuestion() {
  currentQuestion = currentQuestion + 1;
  loadQuestion();
}

function showResult() {
  document.getElementById("question-section").style.display = "none";
  document.getElementById("result-section").style.display = "block";

  document.getElementById("score-text").textContent =
    "You scored " + score + " out of " + questions.length;

  var grade = "";

  if (score === questions.length) {
    grade = "Excellent! Perfect score!";
  } else if (score >= 3) {
    grade = "Good job! You passed.";
  } else if (score >= 2) {
    grade = "Not bad, but you can do better.";
  } else {
    grade = "You need more practice. Try again!";
  }

  document.getElementById("grade-text").textContent = grade;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  answered = false;

  document.getElementById("result-section").style.display = "none";
  document.getElementById("question-section").style.display = "block";

  loadQuestion();
}

loadQuestion();