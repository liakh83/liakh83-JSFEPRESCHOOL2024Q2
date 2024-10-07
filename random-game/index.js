const cards = document.querySelectorAll(".card-container");
let hasFlippedCard = false;
let firstCard, secondCard;
let lockCards = false;

// function flip card
function flipCard() {
  if (lockCards) return;
  if (this === firstCard) return;
  if (this.classList.contains("card-flip")) return;
  console.log(this);
  this.classList.add("card-flip");

  if (!hasFlippedCard) {
    hasFlippedCard = true;
    firstCard = this;
    return;
  }

  secondCard = this;
  lockCards = true;
  checkForMatch();
}

function checkForMatch() {
  if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
    disableCards();
    return;
  }
  unFlipCards();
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

    resetCards();
  }, 1200);
}

function resetCards() {
  [hasFlippedCard, lockCards] = [false, false];
  [firstCard, secondCard] = [null, null];
}

(function shuffle() {
  cards.forEach((card) => {
    let randomNum = Math.floor(Math.random() * 16);
    card.style.order = randomNum;
  });
})();
cards.forEach((card) => card.addEventListener("click", flipCard));
