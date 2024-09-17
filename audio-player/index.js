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
    song: "./assets/songs/Skillet - Feel Invincible.mp3",
    img: "./assets/images/img-cover/image1.jpeg",
  },
  {
    name: "Egzod, Maestro Chives, Neoni",
    text: "Royalty",
    song: "./assets/songs//Egzod, Maestro Chives, Neoni - Royalty.mp3",
    img:"./assets/images/img-cover/image2.jpeg",
  }
];


