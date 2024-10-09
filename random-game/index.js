const cards = document.querySelectorAll(".card-container");
let hasFlippedCard = false;
let firstCard, secondCard;
let lockCards = false;

// function flip card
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
  console.log(randomNumbers)
  randomNumbers.sort(() => Math.random() - 0.5);
  console.log(randomNumbers)
  cards.forEach((card, index) => {
    card.style.order = randomNumbers[index];
    console.log(randomNumbers[index])
  });
})();

cards.forEach((card) => card.addEventListener("click", flipCard));
