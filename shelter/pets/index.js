console.log(
  "Score: 100 / 100\n-вёрстка страницы Main соответствует макету при ширине экрана 1280px (14)\n-вёрстка страницы Main соответствует макету при ширине экрана 768px  (14)\n-вёрстка страницы Main соответствует макету при ширине экрана 320px (14)\n-вёрстка страницы Pets соответствует макету при ширине экрана 1280px (6)\n-вёрстка страницы Pets соответствует макету при ширине экрана 768px (6)\n-вёрстка страницы Pets соответствует макету при ширине экрана 320px (6)\n-ни на одном из разрешений до 320px включительно не появляется горизонтальная полоса прокрутки (20)\n-верстка резиновая: при плавном изменении размера экрана от 1280px до 320px верстка подстраивается под этот размер (8)\n-при ширине экрана меньше 768px на обеих страницах меню в хедере скрывается, появляется иконка бургер-меню (4)\n-верстка обеих страниц валидная (8)"
);

const pets = [
  {
    name: "Jennifer",
    img: "../main/assets/img/pets-jennifer.png",
    type: "Dog",
    breed: "Labrador",
    description:
      "Jennifer is a sweet 2 months old Labrador that is patiently waiting to find a new forever home. This girl really enjoys being able to go outside to run and play, but won't hesitate to play up a storm in the house if she has all of her favorite toys.",
    age: "2 months",
    inoculations: ["none"],
    diseases: ["none"],
    parasites: ["none"],
  },
  {
    name: "Sophia",
    img: "../pets/image/pets-sophia.png",
    type: "Dog",
    breed: "Shih tzu",
    description:
      "Sophia here and I'm looking for my forever home to live out the best years of my life. I am full of energy. Everyday I'm learning new things, like how to walk on a leash, go potty outside, bark and play with toys and I still need some practice.",
    age: "1 month",
    inoculations: ["parvovirus"],
    diseases: ["none"],
    parasites: ["none"],
  },
  {
    name: "Woody",
    img: "../main/assets/img/pets-woody.png",
    type: "Dog",
    breed: "Golden Retriever",
    description:
      "Woody is a handsome 3 1/2 year old boy. Woody does know basic commands and is a smart pup. Since he is on the stronger side, he will learn a lot from your training. Woody will be happier when he finds a new family that can spend a lot of time with him.",
    age: "3 years 6 months",
    inoculations: ["adenovirus", "distemper"],
    diseases: ["right back leg mobility reduced"],
    parasites: ["none"],
  },
  {
    name: "Scarlett",
    img: "../pets/image/pets-scarlet.png",
    type: "Dog",
    breed: "Jack Russell Terrier",
    description:
      "Scarlett is a happy, playful girl who will make you laugh and smile. She forms a bond quickly and will make a loyal companion and a wonderful family dog or a good companion for a single individual too since she likes to hang out and be with her human.",
    age: "3 months",
    inoculations: ["parainfluenza"],
    diseases: ["none"],
    parasites: ["none"],
  },
  {
    name: "Katrine",
    img: "../main/assets/img/pets-katrine.png",
    type: "Cat",
    breed: "British Shorthair",
    description:
      "Katrine is a beautiful girl. She is as soft as the finest velvet with a thick lush fur. Will love you until the last breath she takes as long as you are the one. She is picky about her affection. She loves cuddles and to stretch into your hands for a deeper relaxations.",
    age: "6 months",
    inoculations: ["panleukopenia"],
    diseases: ["none"],
    parasites: ["none"],
  },
  {
    name: "Timmy",
    img: "../pets/image/pets-timmy.png",
    type: "Cat",
    breed: "British Shorthair",
    description:
      "Timmy is an adorable grey british shorthair male. He loves to play and snuggle. He is neutered and up to date on age appropriate vaccinations. He can be chatty and enjoys being held. Timmy has a lot to say and wants a person to share his thoughts with.",
    age: "2 years 3 months",
    inoculations: ["calicivirus", "viral rhinotracheitis"],
    diseases: ["kidney stones"],
    parasites: ["none"],
  },
  {
    name: "Freddie",
    img: "../pets/image/pets-fredie.png",
    type: "Cat",
    breed: "British Shorthair",
    description:
      "Freddie is a little shy at first, but very sweet when he warms up. He likes playing with shoe strings and bottle caps. He is quick to learn the rhythms of his human’s daily life. Freddie has bounced around a lot in his life, and is looking to find his forever home.",
    age: "2 months",
    inoculations: ["rabies"],
    diseases: ["none"],
    parasites: ["none"],
  },
  {
    name: "Charly",
    img: "../pets/image/pets-charly.png",
    type: "Dog",
    breed: "Jack Russell Terrier",
    description:
      "This cute boy, Charly, is three years old and he likes adults and kids. He isn’t fond of many other dogs, so he might do best in a single dog home. Charly has lots of energy, and loves to run and play. We think a fenced yard would make him very happy.",
    age: "8 years",
    inoculations: ["bordetella bronchiseptica", "leptospirosis"],
    diseases: ["deafness", "blindness"],
    parasites: ["lice", "fleas"],
  },
];

// Burger__menu

const burgerTurn = document.querySelector(".burger-menu");
const navVisible = document.querySelector(".nav__background");
const menuBackground = document.querySelector(".menu-background");
const menuList = document.querySelector(".menu-list")

burgerTurn.addEventListener("click", (event) => {
  burgerTurn.classList.toggle("turn");
  document.body.classList.toggle("scroll");
  navVisible.classList.toggle("visible");
  menuBackground.classList.toggle("active");
});

menuBackground.addEventListener("click", (event) => {
  burgerTurn.classList.remove("turn");
  document.body.classList.remove("scroll");
  navVisible.classList.remove("visible");
  menuBackground.classList.remove("active");
});

menuList.addEventListener("click", (event) => {
  if (event.target.classList.contains("nav-link")) {
    navVisible.classList.remove("visible");
    menuBackground.classList.remove("active");
    document.body.classList.remove("scroll");
    burgerTurn.classList.remove("turn");
  }
})



const slider = document.querySelector(".slider");

const modalWrapper = document.querySelector(".pop-up__wrapper");

// function create card and pop-up

const cardPets = (i) => {
  const cardPet = document.createElement("div");
  cardPet.id = `number-${i}`;
  cardPet.classList.add("card", "card-hover");
  slider.prepend(cardPet);

  const imgPet = document.createElement("img");
  imgPet.src = pets[i].img;
  imgPet.alt = pets[i].type;
  imgPet.classList.add("img-card");
  cardPet.appendChild(imgPet);

  const namePet = document.createElement("p");
  namePet.textContent = pets[i].name;
  namePet.classList.add("text-our");
  cardPet.appendChild(namePet);

  const buttonPet = document.createElement("button");
  buttonPet.textContent = "Learn more";
  buttonPet.classList.add("button-card", "button-text", "button-hover");
  cardPet.appendChild(buttonPet);

  //   Popup

  const background = document.createElement("div");
  background.classList.add("pop-up__background", "display-none");
  background.id = `number-${i}`;
  modalWrapper.append(background);

  const card = document.createElement("div");
  card.classList.add("pop-up__container");
  background.append(card);

  const img = document.createElement("img");
  img.src = pets[i].img;
  img.alt = pets[i].type;
  img.classList.add("img-popup");
  card.append(img);

  const content = document.createElement("div");
  content.classList.add("pop-up__content");
  card.append(content);

  const name = document.createElement("h3");
  name.textContent = pets[i].name;
  name.classList.add("title3-popup");
  content.append(name);

  const type = document.createElement("h4");
  type.textContent = ` ${pets[i].type} - ${pets[i].breed}`;
  type.classList.add("title4-popup");
  content.append(type);

  const description = document.createElement("p");
  description.textContent = pets[i].description;
  description.classList.add("text-popup", "gap-popup");
  content.append(description);

  const list = document.createElement("ul");
  list.classList.add("list-popup");
  content.append(list);

  const age = document.createElement("li");
  age.innerHTML = `<strong>Age: </strong>${pets[i].age}`;
  age.classList.add("text-popup");
  list.append(age);

  const inoculations = document.createElement("li");
  inoculations.innerHTML = `<strong>Inoculations: </strong>${pets[i].inoculations}`;
  inoculations.classList.add("text-popup");
  list.append(inoculations);

  const diseases = document.createElement("li");
  diseases.innerHTML = `<strong>Diseases: </strong>${pets[i].diseases}`;
  diseases.classList.add("text-popup");
  list.append(diseases);

  const parasites = document.createElement("li");
  parasites.innerHTML = `<strong>Parasites: </strong>${pets[i].parasites}`;
  parasites.classList.add("text-popup");
  list.append(parasites);

  const button = document.createElement("button");
  button.innerHTML = `&times;`;
  button.classList.add("button-popup");
  card.append(button);

  // add listener for popup and card pets

  cardPet.addEventListener("click", (event) => {
    background.classList.remove("display-none");
    document.body.classList.add("scroll");
  });

  background.addEventListener("click", (event) => {
    background.classList.add("display-none");
    document.body.classList.remove("scroll");
  });

  button.addEventListener("click", (event) => {
    background.classList.add("display-none");
    document.body.classList.remove("scroll");
  });

  card.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  return cardPet;
};

const startArr = pets.map((_, index) => index);
const endArr = Array.from({ length: 6 }, () => [...startArr]);

// Function for mixing array (Fisher-Yates algorithm)

function shuffleArr(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}
endArr.forEach((subArr) => shuffleArr(subArr));
// function for create cards
const createCards = () => {
  for (let a = 0; a < 6; a++) {
    let firstPage = endArr[a];
    firstPage.forEach((i) => cardPets(i));
  }
};

createCards();

//pagination

const btnDoubleLeft = document.querySelector(".btn-double-left");
const btnLeft = document.querySelector(".btn-left");
const btnActive = document.querySelector(".btn-active");
const btnRight = document.querySelector(".btn-right");
const btnDoubleRight = document.querySelector(".btn-double-right");

let countCards;
let visibleHight;
const allCards = 48;
let currentPage = 1;

function countTotalPages() {
  const width = window.innerWidth;

  if (width >= 1177) {
    countCards = 8;
    visibleHight = 930;
  }

  if (width < 1177 && width >= 887) {
    countCards = 6;
    visibleHight = 930;
  }
  if (width < 887 && width >= 605) {
    countCards = 6;
    visibleHight = 1395;
  }
  if (width < 605 && width >= 320) {
    countCards = 3;
    visibleHight = 1395;
  }

  heightPage();
}

function heightPage() {
  let allPages = allCards / countCards;
  let height = -(currentPage - 1) * visibleHight;
  slider.style.transform = `translateY(${height}px)`;
  btnActive.textContent = currentPage;

  if (currentPage === allPages) {
    btnRight.classList.add("no-active");
    btnRight.classList.remove("button-hover", "cursor");
    btnDoubleRight.classList.remove("button-hover", "cursor");
    btnDoubleRight.classList.add("no-active");
  } else {
    btnRight.classList.remove("no-active");
    btnRight.classList.add("button-hover", "cursor");
    btnDoubleRight.classList.add("button-hover", "cursor");
    btnDoubleRight.classList.remove("no-active");
  }

  if (currentPage === 1) {
    btnLeft.classList.add("no-active");
    btnLeft.classList.remove("button-hover", "cursor");
    btnDoubleLeft.classList.add("no-active");
    btnDoubleLeft.classList.remove("button-hover", "cursor");
  } else {
    btnLeft.classList.remove("no-active");
    btnLeft.classList.add("button-hover", "cursor");
    btnDoubleLeft.classList.remove("no-active");
    btnDoubleLeft.classList.add("button-hover", "cursor");
  }
}

btnRight.addEventListener("click", (event) => {
  let allPages = allCards / countCards;
  if (currentPage < allPages) {
    currentPage++;
    heightPage();
  }
});

btnDoubleRight.addEventListener("click", (event) => {
  let allPages = allCards / countCards;
  currentPage = allPages;
  heightPage();
});

btnLeft.addEventListener("click", (event) => {
  if (currentPage > 1) {
    currentPage--;
  }
  heightPage();
});

btnDoubleLeft.addEventListener("click", (event) => {
currentPage = 1;
heightPage();
});

window.addEventListener("resize", countTotalPages);

countTotalPages();
