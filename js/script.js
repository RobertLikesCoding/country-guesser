import { countriesList } from "./countries.js";
import { useCountries } from "./gameFunctions.js";
import { getRandomInt } from "./utils.js";

const {
  getCountryOptions,
  updateRemainingCountries,
  resetRemainingCountries,
  setSolutionIndex,
  getCountryCount,
} = useCountries();

const scoreDisplay = document.getElementById("score");
const livesDisplay = document.getElementById("lives");
const flagElement = document.getElementById("flag");
const startButton = document.getElementById("start-btn");
const nextRoundButton = document.getElementById("next-round-btn");
const countryChoices = document.getElementById("country-choices");
const optionButtons = [...document.getElementsByClassName("option")];
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");
const scoreSection = document.getElementById("score-section");
const highscoreSection = document.getElementById("highscore-section");
const countriesCounter = document.getElementById("countries-counter");

let score = 0;
let lives = 3;
let randomCountry;
let currentContinent;
let countryToGuessIndex;
let countryOptions = [];

optionButtons.forEach((btn, index) => {
  btn.addEventListener("click", (event) => {
    handleCountrySelection(event, countryOptions);
  });
});
nextRoundButton.addEventListener("click", () => {
  startNextRound();
});
startButton.addEventListener("click", () => {
  const highscore = window.localStorage.getItem("highscore");
  if (highscore) {
    highscoreSection.querySelector("small").textContent =
      `Personal Highscore: ${highscore}`;
  }
  endScreen.classList.add("hidden");
  nextRoundButton.hidden = true;
  optionButtons.forEach((btn) => {
    btn.classList.remove("disabled", "solution", "wrong-answer");
  });

  startScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  scoreSection.classList.replace("hidden", "flex-between");
  scoreDisplay.classList.add("fade-in");
  scoreDisplay.textContent = `Score: ${score}`;
  livesDisplay.classList.add("fade-in");
  livesDisplay.textContent = `Lives: ${lives}`;

  initializeRound();
});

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
  nextRoundButton.hidden = false;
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
  score += 5;
  scoreDisplay.textContent = `Score: ${score}`;
}

function decreaseScore() {
  if (score == 0) return;

  score -= 2;
  if (score < 0) {
    score = 0;
  }

  scoreDisplay.textContent = `Score: ${score}`;
}

function decreaseLives() {
  lives--;
  livesDisplay.textContent = `Lives: ${lives}`;

  if (lives <= 0) {
    gameOver();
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
    text.textContent = "Try again and you'll eventually become a flagxpert!";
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
  countryOptions = [];
}

function initializeRound() {
  // updateRemainingCountries before starting the next round
  const solution = countryOptions[countryToGuessIndex];
  solution && updateRemainingCountries(solution);

  countryOptions = getCountryOptions();
  if (countryOptions.length === 0) {
    return gameOver();
  }

  countryToGuessIndex = setSolutionIndex(countryOptions);

  optionButtons.forEach((btn, index) => {
    const country = countryOptions[index].country;
    btn.textContent = country.name;
  });

  flagElement.textContent = countryOptions[countryToGuessIndex].country.flag;
  countriesCounter.textContent = `Countries left: ${getCountryCount()}`;
}

function handleCountrySelection(event, countryOptions) {
  const selectedCountry = event.target.textContent;

  if (selectedCountry === countryOptions[countryToGuessIndex].country.name) {
    increaseScore();
  } else {
    event.target.classList.add("wrong-answer");
    decreaseScore();
    decreaseLives();
  }
  revealSolution(countryToGuessIndex);
}

function saveScoreToLocalStorage() {
  const highscore = window.localStorage.getItem("highscore");
  !highscore && window.localStorage.setItem("highscore", score);

  if (score > highscore) {
    window.localStorage.setItem("highscore", score);
  }
}
