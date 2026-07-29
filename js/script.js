import { countriesList } from "./countries.js";
import { useCountries } from "./gameFunctions.js";
import { getRandomInt } from "./utils.js";

const {
  createCurrentOptions,
  getCurrentOptions,
  updateRemainingCountries,
  resetRemainingCountries,
  setSolutionIndex,
  getCountryCount,
  progressInPercent,
} = useCountries();

const scoreDisplay = document.getElementById("score");
const livesDisplay = document.getElementById("lives");
const flagElement = document.getElementById("flag");
const startButton = document.getElementById("start-btn");
const nextRoundButton = document.getElementById("next-round-btn");
const showResultsButton = document.getElementById("show-results-btn");
const countryChoices = document.getElementById("country-choices");
const optionButtons = [...document.getElementsByClassName("option")];
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");
const scoreSection = document.getElementById("score-section");
const highscoreSection = document.getElementById("highscore-section");
const countriesCounter = document.getElementById("countries-counter");
const progressFill = document.getElementById("progress-fill");

let score = 0;
let lives = 3;
let randomCountry;
let currentContinent;
let countryToGuessIndex;

optionButtons.forEach((btn, index) => {
  btn.addEventListener("click", (event) => {
    handleCountrySelection(event);
  });
});
nextRoundButton.addEventListener("click", () => {
  startNextRound();
});
showResultsButton.addEventListener("click", () => {
  gameOver();
});
startButton.addEventListener("click", () => {
  const highscore = window.localStorage.getItem("guessHighscore");
  if (highscore) {
    highscoreSection.querySelector("small").textContent =
      `Personal Highscore: ${highscore}`;
  }

  resetGameUI();
  initializeRound();
});

function initializeRound() {
  createCurrentOptions();
  let countryOptions = getCurrentOptions();
  if (countryOptions.length === 0) {
    return gameOver();
  }

  countryToGuessIndex = setSolutionIndex(countryOptions);

  optionButtons.forEach((btn, index) => {
    const country = countryOptions[index].country;
    btn.textContent = country.name;
  });

  flagElement.textContent = countryOptions[countryToGuessIndex].country.flag;
}

function revealSolution(solutionIndex) {
  const solutionButton = optionButtons[solutionIndex];

  // disable button interaction for optionButtons
  optionButtons.forEach((opt) => {
    if (opt === solutionButton) return;

    opt.classList.add("disabled");
  });

  // highlight solution
  solutionButton.classList.add("solution");

  flagElement.classList.remove("fade-in");
  lives > 0
    ? (nextRoundButton.hidden = false)
    : (showResultsButton.hidden = false);
}

function startNextRound() {
  optionButtons.forEach((btn) => {
    btn.classList.remove("disabled", "solution", "wrong-answer");
  });
  initializeRound();

  flagElement.classList.add("fade-in");
  nextRoundButton.hidden = true;
}

function increaseScore() {
  score += 1;
  scoreDisplay.textContent = `Score: ${score}`;
}

function decreaseLives() {
  lives--;
  livesDisplay.textContent = `Lives: ${lives}`;

  if (lives === 0) {
    livesDisplay.classList.add("wiggle", "no-lives");
  }
}

function gameOver() {
  const heading = endScreen.querySelector("h1");
  const text = endScreen.querySelector("p");
  const finalScore = score;
  const finalScoreDisplay = endScreen.querySelector("h2");

  if (lives > 0) {
    heading.textContent = "Congratulations";
    text.textContent = `You have completed the game`;
  } else {
    heading.textContent = "Game Over";
    text.textContent = "Try again and you'll eventually become a Flagxpert!";
  }
  finalScoreDisplay.textContent = `Final score: ${finalScore}`;

  gameScreen.classList.add("hidden");
  endScreen.classList.remove("hidden");
  scoreSection.classList.replace("flex-between", "hidden");
  endScreen.append(startButton);
  saveScoreToLocalStorage();

  score = 0;
  lives = 3;
  resetRemainingCountries();
}

function handleCountrySelection(event) {
  let countryOptions = getCurrentOptions();
  const selectedCountry = event.target.textContent;

  if (selectedCountry === countryOptions[countryToGuessIndex].country.name) {
    increaseScore();
  } else {
    event.target.classList.add("wrong-answer");
    decreaseLives();
  }
  revealSolution(countryToGuessIndex);

  // updateRemainingCountries before starting the next round
  const solution = countryOptions[countryToGuessIndex];
  solution && updateRemainingCountries(solution);

  updateProgressBar();
}

function resetGameUI() {
  endScreen.classList.add("hidden");
  nextRoundButton.hidden = true;
  showResultsButton.hidden = true;
  optionButtons.forEach((btn) => {
    btn.classList.remove("disabled", "solution", "wrong-answer");
  });

  startScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  scoreSection.classList.replace("hidden", "flex-between");
  scoreDisplay.classList.add("fade-in");
  scoreDisplay.textContent = `Score: ${score}`;
  livesDisplay.classList.add("fade-in");
  livesDisplay.classList.remove("wiggle", "no-lives");
  livesDisplay.textContent = `Lives: ${lives}`;
  updateProgressBar();
}

function updateProgressBar() {
  const countryCount = getCountryCount();
  countriesCounter.textContent = `Progress: ${countryCount}/196`;
  progressFill.setAttribute(
    "style",
    `width: ${progressInPercent(countryCount)}%`,
  );
}

function saveScoreToLocalStorage() {
  const highscore = window.localStorage.getItem("guessHighscore");
  !highscore && window.localStorage.setItem("guessHighscore", score);

  if (score > highscore) {
    window.localStorage.setItem("guessHighscore", score);
  }
}
