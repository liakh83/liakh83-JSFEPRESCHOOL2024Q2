let audio = document.querySelector("#music"),
  btnPlayStop = document.querySelector(".play");

let isPlay = false;

function play() {
  btnPlayStop.src = "./assets/images/svg/pause.png";
  audio.play();
  isPlay = true;
}

function pause() {
  btnPlayStop.src = "./assets/images/svg/play.png";
  audio.pause();
  isPlay = false;
}

btnPlayStop.addEventListener("click", (event) => {

  if (!isPlay) {
    btnPlayStop.classList.add("play-color");
    play();
  } else {
    btnPlayStop.classList.remove("play-color");
    pause();
  }
});

let indexList = 0;

const listMusic = [
  {
    name: "Skillet",
    text: "Feel Invincible",
    src: "./assets/songs/Invincible.mp3",
    img: "./assets/images/img-cover/image1.jpeg",
  },
  {
    name: "Egzod, Maestro Chives, Neoni",
    text: "Royalty",
    src: "./assets/songs/Royalty.mp3",
    img: "./assets/images/img-cover/image2.jpeg",
  },
  {
    name: "Evanescence",
    text: "Bring me to life",
    src: "./assets/songs/Evanescence_Bring_Me_To_Life.mp3",
    img: "./assets/images/img-cover/image3.jpeg",
  },
  {
    name: "New Jeans",
    text: "Gods",
    src: "./assets/songs/NewJeans__GODS.mp3",
    img: "./assets/images/img-cover/image4.jpeg",
  },
];

let imgBackground = document.querySelector(".background"),
  imgCover = document.querySelector(".cover"),
  nameAuthor = document.querySelector(".name-author"),
  nameSong = document.querySelector(".name-song");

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
  btnPlayStop.classList.add("play-color");
  changeMusic();
  play();
});

const btnPrev = document.querySelector(".prev");

btnPrev.addEventListener("click", () => {
  indexList--;
  if (indexList < 0) {
    indexList = listMusic.length - 1;
  }
  btnPlayStop.classList.add("play-color");
  changeMusic();
  play();
});

// Time bar

let startTime = document.querySelector(".start-time"),
  lastTime = document.querySelector(".last-time"),
  barTime = document.querySelector("#time-bar");

audio.addEventListener("loadedmetadata", () => {
  const duration = audio.duration;
  const currentTime = audio.currentTime;
  lastTime.innerHTML = countTime(duration);
  startTime.innerHTML = countTime(currentTime);
});

function countTime(e) {
  const minutes = Math.floor(e / 60)
    .toString()
    .padStart(1, 0);
  const seconds = Math.floor(e % 60)
    .toString()
    .padStart(2, 0);
  return `${minutes} : ${seconds}`;
}

function timeUpdate() {
  const currentTime = audio.currentTime;
  const duration = audio.duration;
  const v = ((currentTime / duration) * 100).toFixed(2);
  barTime.value = parseFloat(v);
  barTime.style.background = `linear-gradient(to right, #000 ${v}%, #fff ${v}%)`;
  startTime.innerHTML = countTime(currentTime);
}

audio.addEventListener("ended", (event) => {
  console.log(event.target);
  indexList++;
  if (indexList >= listMusic.length) {
    indexList = 0;
    console.log(indexList);
  }
  changeMusic();
  play();
});

audio.addEventListener("timeupdate", timeUpdate);

function changeTime(e) {
  const width = this.clientWidth;
  let clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
}

barTime.addEventListener("click", changeTime);

const volume = document.querySelector("#volume-bar")
const onOffVolume = document.querySelector(".volume-img");

volume.addEventListener("input", function() {
  audio.volume = volume.value
})

let isMuted = false;

onOffVolume.addEventListener("click", () => {
 if(!isMuted) {
  audio.muted = true;
  onOffVolume.src = "./assets/images/volume/volume1.png";
  onOffVolume.alt = "off";
  volume.value = 0; 
 } else {
  audio.muted = false;
  onOffVolume.src = "./assets/images/volume/volume.png";
  onOffVolume.alt = "on"
  volume.value = 0.4;
 }
  isMuted = !isMuted;
})