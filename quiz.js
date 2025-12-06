let score = 0;
let currentQuestionIndex = 0;
let highScore = 0;

let questions = [
  {
    question: "Was ist die Hauptstadt von Deutschland?",
    answers: ["Paris", "London", "Berlin", "Madrid"],
    correctAnswer: 2,
  },
  {
    question: "Welche Farbe hat eine Zitrone?",
    answers: ["Gelb", "Blau", "Grün", "Rot"],
    correctAnswer: 0,
  },
  {
    question: "Wie viele Beine hat ein Hund?",
    answers: ["2", "6", "8", "4"],
    correctAnswer: 3,
  },
];
function displayQuestion() {
  if (currentQuestionIndex >= questions.length) {
    document.getElementById("quiz-container").hidden = true;
    document.getElementById("result").hidden = false;
    document.getElementById("score").textContent = score;
    if (score > highScore) {
      highScore = score;
      //Cookies.set("HighScore",highScore);
      document.cookie = "HighScore=" + highScore;
    }
    document.getElementById("highScore").textContent = highScore;

    return;
  }
  let question = questions[currentQuestionIndex];
  document.getElementById("question").textContent = question.question;

  let answerDiv = document.getElementById("answers");
  answerDiv.innerHTML = "";
  question.answers.forEach((answer, index) => {
    let answerButton = document.createElement("button");
    answerButton.textContent = answer;
    answerButton.classList.add("btn", "btn-dark", "me-2");
    answerButton.onclick = () => checkAnswer(index);
    answerDiv.appendChild(answerButton);
  });
}
initPage();
displayQuestion();

function checkAnswer(userAnswer) {
  let correctAnswer = questions[currentQuestionIndex].correctAnswer;
  if (userAnswer == correctAnswer) {
    score++;
  }
  nextQuestion();
}
function nextQuestion() {
  currentQuestionIndex++;
  displayQuestion();
}
function initPage() {
  console.log(questions);
  //let highScoreCookie = Cookies.get("HighScore");
  let highScoreCookie = getCookie("HighScore");
  if (Number.isInteger(highScoreCookie)) {
    highScore = Number(highScoreCookie);
  } else {
    highScore = 0;
  }
}
// returns the cookie with the given name,
// or undefined if not found
function getCookie(name) {
  let matches = document.cookie.match(
    new RegExp(
      "(?:^|; )" +
        name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, "\\$1") +
        "=([^;]*)"
    )
  );
  return matches ? decodeURIComponent(matches[1]) : undefined;
}
