// SOUND FOR GAME
const audio = document.getElementById("song");
let isPlay = false;

// play audio track
function play() {
  audio.play();
  isPlay = true;
}

// stop play audio track
function stopSound() {
  audio.pause();
  isPlay = false;
}
// playing music in a circle
audio.addEventListener("ended", () => {
  audio.currentTime = 0;
  play();
});

const soundButton = document.querySelector(".sound-button");
const volume = document.getElementById("volume");

// on or off sound and volume
soundButton.addEventListener("click", (event) => {
  if (!isPlay) {
    volume.src = "./assets/volume/volume.png";
    play();
  } else {
    volume.src = "./assets/volume/volumeX.png";
    stopSound();
  }
});

const gameScore = document.querySelector(".score");
const cards = document.querySelectorAll(".card-container");
let hasFlippedCard = false;
let firstCard, secondCard;
let lockCards = false;
let score = 0;

// Update score game
function updateScore() {
  score += 1;
  gameScore.textContent = score;
}

// Flip card
function flipCard() {
  if (lockCards) return;
  if (this === firstCard) return;

  this.classList.add("card-flip");
  this.style.pointerEvents = "none";

  updateScore();

  if (!hasFlippedCard) {
    hasFlippedCard = true;
    firstCard = this;
    return;
  } else {
    secondCard = this;
    lockCards = true;
    checkForMatch();
  }
}
//
function checkForMatch() {
  if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
    disableCards();
    return;
  } else {
    unFlipCards();
  }
}
//
function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);

  resetCards();
}

function unFlipCards() {
  lockCards = true;

  setTimeout(() => {
    firstCard.classList.remove("card-flip");
    secondCard.classList.remove("card-flip");

    firstCard.style.pointerEvents = "auto";
    secondCard.style.pointerEvents = "auto";

    resetCards();
  }, 1000);
}

// Reset state of game
function resetCards() {
  [hasFlippedCard, lockCards] = [false, false];
  [firstCard, secondCard] = [null, null];
}

function shuffle() {
  let randomNumbers = Array.from({ length: 16 }, (_, i) => i);
  randomNumbers.sort(() => Math.random() - 0.5);
  cards.forEach((card, index) => {
    card.style.order = randomNumbers[index];
  });
}

cards.forEach((card) => card.addEventListener("click", flipCard));

// Variables for popup
const popupReset = document.getElementById("popup-reset");
const textReset = document.querySelector(".text-reset");
const buttonClose = document.querySelector(".button-close");

// Variables for local storage
const showPopup = document.getElementById("popup-score");
const listResults = document.querySelector(".list-results");
const btnStorageClose = document.querySelector(".btn-storage-close");
const btnShowStorage = document.querySelector(".score-data");

// Save current score in local storage
function saveScoreInLocalStorage(currentScore) {

  let scores = JSON.parse(localStorage.getItem("gameScore")) || [];
  scores.push(currentScore);
  if (scores.length > 10) {
    scores.shift();
  }
  localStorage.setItem("gameScore", JSON.stringify(scores))
}
// Create list and save score in local storage 
btnShowStorage.addEventListener("click", () => {
  let scores = JSON.parse(localStorage.getItem("gameScore")) || [];
  console.log(scores)
  listResults.innerHTML = "";

  scores.forEach((score, index) => {
    let listItem = document.createElement("ol");
    listItem.classList = ("text");
    listItem.textContent = `${index + 1}.Game score: ${score}`;
    listResults.appendChild(listItem);
  });

  showPopup.classList.remove("none");
});

btnStorageClose.addEventListener("click", () => {
  showPopup.classList.add("none");
});

// Update game
const reset = document.querySelector(".reset-button");

reset.addEventListener("click", () => {
  if (score === 0) return;
  // Show pop-up with current score
  popupReset.classList.remove("none");
  textReset.textContent = `Your Score: ${score}`;

  saveScoreInLocalStorage(score);

  cards.forEach((card) => {
    card.classList.remove("card-flip");
    card.style.pointerEvents = "auto";
    card.addEventListener("click", flipCard);
  });

  resetCards();
  shuffle();

  score = 0;
  gameScore.textContent = score;
});

// Close popup
buttonClose.addEventListener("click", () => {
  popupReset.classList.add("none");
});
