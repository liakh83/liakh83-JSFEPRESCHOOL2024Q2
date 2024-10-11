const cards = document.querySelectorAll(".card-container");
let hasFlippedCard = false;
let firstCard, secondCard;
let lockCards = false;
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

audio.addEventListener("ended", () => {
audio.currentTime = 0;
play();
})

const soundButton = document.querySelector(".sound-button");
const volume = document.getElementById("volume");

soundButton.addEventListener("click", (event) => {
  if (!isPlay) {
  volume.src = "./assets/volume/volume.png";
  play();
  } else {
    volume.src = "./assets/volume/volumeX.png"
    stopSound();
  }
});

// flip card
function flipCard() {
  if (lockCards) return;
  if (this === firstCard) return;

  this.classList.add("card-flip");
  this.style.pointerEvents = "none";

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

function resetCards() {
  [hasFlippedCard, lockCards] = [false, false];
  [firstCard, secondCard] = [null, null];
}

(function shuffle() {
  let randomNumbers = Array.from({ length: 16 }, (_, i) => i);
  randomNumbers.sort(() => Math.random() - 0.5);
  cards.forEach((card, index) => {
    card.style.order = randomNumbers[index];
  });
})();

cards.forEach((card) => card.addEventListener("click", flipCard));
