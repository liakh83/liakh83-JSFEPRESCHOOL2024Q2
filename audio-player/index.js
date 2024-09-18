let audio = document.querySelector("#music"),
  btnPlayStop = document.querySelector(".play");

let num = 0;

function play() {
  btnPlayStop.src = "./assets/images/svg/pause.png";
  audio.play();
}

function pause() {
  btnPlayStop.src = "./assets/images/svg/play.png";
  audio.pause();
}

btnPlayStop.addEventListener("click", (event) => {
  num++;

  if (num % 2 !== 0) {
    play();
  }
  if (num % 2 === 0) {
    pause();
  }
});

const listMusic = [
  {
    name: "Skillet",
    text: "Feel Invincible",
    src: "./assets/songs/Skillet - Feel Invincible.mp3",
    img: "./assets/images/img-cover/image1.jpeg",
  },
  {
    name: "Egzod, Maestro Chives, Neoni",
    text: "Royalty",
    src: "./assets/songs//Egzod, Maestro Chives, Neoni - Royalty.mp3",
    img: "./assets/images/img-cover/image2.jpeg",
  },
];

let imgBackground = document.querySelector(".background"),
  imgCover = document.querySelector(".cover"),
  nameAuthor = document.querySelector(".name-author"),
  nameSong = document.querySelector(".name-song");

let indexList = 0;

function changeMusic() {
  const index = listMusic[indexList];
  imgBackground.src = index.img;
  audio.src = index.src;
  imgCover.src = index.img;
  nameAuthor.innerHTML = index.name;
  nameSong.innerHTML = index.text;
}

const btnNext = document.querySelector(".next");

btnNext.addEventListener("click", () => {
  indexList++;
  if (indexList > listMusic.length - 1) {
    indexList = 0;
  }
  changeMusic();
  play();
});

const btnPrev = document.querySelector(".prev");

btnPrev.addEventListener("click", () => {
  indexList--;
  if (indexList < 0) {
    indexList = listMusic.length - 1;
  }
  changeMusic();
  play();
});


