console.log("script.js connected!");

const selections = {};
const questionBlocks = document.querySelectorAll(".question-block");

questionBlocks.forEach((questionBlock) => {
  const questionId = questionBlock.dataset.question;
  const answerButtons = questionBlock.querySelectorAll(".answer-btn");

  answerButtons.forEach((button) => {
    button.addEventListener("click", () => {
      answerButtons.forEach((btn) => btn.classList.remove("selected"));
      button.classList.add("selected");
      selections[questionId] = button.dataset.answer;
    });
  });
});

function displayResult() {
  const resultContainer = document.getElementById("result-container");

  if (Object.keys(selections).length < questionBlocks.length) {
    resultContainer.innerHTML =
      "<p class='mb-0'>Please answer every question before viewing your result.</p>";
    return;
  }

  const scores = {
    explorer: 0,
    creator: 0,
    chill: 0
  };

  Object.values(selections).forEach((category) => {
    scores[category] += 1;
  });

  const topCategory = Object.keys(scores).reduce((currentTop, category) => {
    return scores[category] > scores[currentTop] ? category : currentTop;
  }, "explorer");

  const outcomes = {
    explorer: {
      title: "You are The Explorer",
      description:
        "You recharge through movement, novelty, and adventure. Your weekend is best spent outside, trying something new.",
      emoji: "🧭"
    },
    creator: {
      title: "You are The Creator",
      description:
        "You thrive on expression and inspiration. Your perfect weekend includes art, music, and meaningful experiences.",
      emoji: "🎨"
    },
    chill: {
      title: "You are The Chill Planner",
      description:
        "You value comfort and calm. Your ideal weekend is low-stress, cozy, and full of small joys.",
      emoji: "☕"
    }
  };

  const result = outcomes[topCategory];
  resultContainer.innerHTML = `
    <h3 class="mb-2">${result.emoji} ${result.title}</h3>
    <p class="mb-0">${result.description}</p>
  `;
}

const resultButton = document.getElementById("result-btn");
resultButton.addEventListener("click", displayResult);
