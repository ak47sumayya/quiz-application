const quiz = [
  { q: "What does HTML stand for?", choices: ["Hyper Text Markup Language", "High Text Making Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"] },
  { q: "Which tag is used to create a hyperlink in HTML?", choices: ["<a>", "<link>", "<href>", "<url>"] },
  { q: "Which property in CSS is used to change text color?", choices: ["font-color", "color", "text-color", "background-color"] },
  { q: "Which CSS property controls the text size?", choices: ["font-style", "text-size", "font-size", "text-font"] },
  { q: "Which HTML tag is used to insert an image?", choices: ["<img>", "<picture>", "<image>", "<photo>"] },
  { q: "Which keyword is used to declare a variable in JavaScript?", choices: ["var", "int", "string", "variable"] },
  { q: "Which symbol is used for comments in CSS?", choices: ["// comment", "/* comment */", "<!-- comment -->", "# comment"] },
  { q: "Which event occurs when a user clicks on an HTML element?", choices: ["onmouseover", "onchange", "onclick", "onmouseclick"] },
  { q: "Which method is used to write content in the browser in JavaScript?", choices: ["console.log()", "document.write()", "print()", "alert()"] },
  { q: "Which CSS property is used to set the background color?", choices: ["color", "bgcolor", "background-color", "background-style"] }
];

let currentQuestion = 0;
let timer;
let timeLeft = 120; // 2 minutes

const questionContainer = document.getElementById('question-container');
const timerDisplay = document.getElementById('timer');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');

function showQuestion(index) {
  questionContainer.innerHTML = "";
  const item = quiz[index];
  const div = document.createElement('div');
  div.classList.add('question');
  div.innerHTML = `<p>${index + 1}. ${item.q}</p>`;
  item.choices.forEach(choice => {
    div.innerHTML += `
      <label>
        <input type="radio" name="q${index}" value="${choice}">
        ${choice}
      </label>`;
  });
  questionContainer.appendChild(div);
  startTimer();
}

function startTimer() {
  clearInterval(timer);
  timeLeft = 120;
  updateTimer();
  timer = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent = `Time Left: ${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

function nextQuestion() {
  clearInterval(timer);
  currentQuestion++;
  if (currentQuestion < quiz.length) {
    showQuestion(currentQuestion);
    if (currentQuestion === quiz.length - 1) {
      nextBtn.style.display = "none";
      submitBtn.style.display = "block";
    }
  }
}

nextBtn.addEventListener('click', nextQuestion);

submitBtn.addEventListener('click', () => {
  clearInterval(timer);
  alert("Your answers have been submitted!");
});

showQuestion(currentQuestion);