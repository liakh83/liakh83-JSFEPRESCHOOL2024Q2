console.log(
  "Score: 100 / 100\n-вёрстка страницы Main соответствует макету при ширине экрана 1280px (14)\n-вёрстка страницы Main соответствует макету при ширине экрана 768px  (14)\n-вёрстка страницы Main соответствует макету при ширине экрана 320px (14)\n-вёрстка страницы Pets соответствует макету при ширине экрана 1280px (6)\n-вёрстка страницы Pets соответствует макету при ширине экрана 768px (6)\n-вёрстка страницы Pets соответствует макету при ширине экрана 320px (6)\n-ни на одном из разрешений до 320px включительно не появляется горизонтальная полоса прокрутки (20)\n-верстка резиновая: при плавном изменении размера экрана от 1280px до 320px верстка подстраивается под этот размер (8)\n-при ширине экрана меньше 768px на обеих страницах меню в хедере скрывается, появляется иконка бургер-меню (4)\n-верстка обеих страниц валидная (8)"
);

// Burger__menu

const burgerTurn = document.querySelector(".burger-menu");
const navVisible = document.querySelector(".nav__background");
const menuBackground = document.querySelector(".menu-background");

burgerTurn.addEventListener("click", (event) => {
  burgerTurn.classList.toggle("turn");
  document.body.classList.toggle("scroll");
  navVisible.classList.toggle("visible");
  menuBackground.classList.toggle("active");
});

navVisible.addEventListener("click", (event) => {
  burgerTurn.classList.remove("turn");
  document.body.classList.remove("scroll");
  navVisible.classList.remove("visible");
  menuBackground.classList.remove("active");
});

menuBackground.addEventListener("click", (event) => {
  burgerTurn.classList.remove("turn");
  document.body.classList.remove("scroll");
  navVisible.classList.remove("visible");
  menuBackground.classList.remove("active");
});


// Infinite Slider
const btnLeft = document.querySelector(".btn-left");
const btnRight = document.querySelector(".btn-right");
const slider = document.querySelector(".card-slider-wrapper");

// create function for move to left side slider and remove listener click
const leftMove = () => {
  slider.classList.add("transition-left");
  btnLeft.removeEventListener("click", leftMove);
  btnRight.removeEventListener("click", rightMove);
};
// create function for move to right side slider and remove listener click
const rightMove = () => {
  slider.classList.add("transition-right");
  btnRight.removeEventListener("click", rightMove);
  btnLeft.removeEventListener("click", leftMove);
};

// add for button listener click add for button listener click 
btnLeft.addEventListener("click", leftMove);
btnRight.addEventListener("click", rightMove);

//create function for remove animation from the button 
slider.addEventListener("animationend", () => {
  slider.classList.remove("transition-left");
  slider.classList.remove("transition-right");
  btnLeft.addEventListener("click", leftMove);
  btnRight.addEventListener("click", rightMove);
});




// Create Card Pets

// let currentIndex = 0;
// let totalItems = 0;
// let itemsPerSlide = 3;

// const updateItemsPerSlide = () => {
//   const width = window.innerWidth;
//   if (width >= 1280) {
//     itemsPerSlide = 3;
//   } else if (width >= 768) {
//     itemsPerSlide = 2;
//   } else {
//     itemsPerSlide = 1;
//   }
// };

// const loadPetsData = () => {
//     fetch('./assets/pets.json')
//     .then(response => {
//         return response.json();
//     })

//     .then(data => createCardPets(data));
//      updateItemsPerSlide();
// };

// const createCardPets = pets => {
//     const container = document.querySelector('.container-card');
//     container.innerHTML = "";

//     pets.forEach(pet => {
//         const card = document.createElement('div');
//         card.className = 'card card-hover';

//         const img = document.createElement('img');
//         img.src = pet.img;
//         img.alt = pet.type;
//         img.className = 'img-card';
//         card.appendChild(img);

//         const name = document.createElement('p');
//         name.textContent = pet.name;
//         name.className ='text-our';
//         card.appendChild(name);

//         const button = document.createElement('button');
//         button.textContent = 'Learn more';
//         button.className = 'button-card button-text button-hover';
//         card.appendChild(button);

//         container.appendChild(card);
//     });

//     totalItems = pets.length;
// };

// const moveToSlide = (index) => {
//   const container = document.querySelector('.container-card');
//   const amountToMove = container.querySelector('.card').offsetWidth;
//   container.style.transform = `translateX(-${index * amountToMove}px)`;
//   currentIndex = index;
// };

// const handleNext = () => {
//   if (currentIndex < totalItems - itemsPerSlide) {
//       moveToSlide(currentIndex + itemsPerSlide);
//   } else {
//       moveToSlide(0);
//   }
// };

// const handlePrev = () => {
//   if (currentIndex > 0) {
//       moveToSlide(currentIndex - itemsPerSlide); // Перемещаем на количество видимых карточек
//   } else {
//       moveToSlide(totalItems - itemsPerSlide); // Переходим к последним карточкам
//   }
// };

// document.querySelector('.btn-left').addEventListener('click', handleNext);
// document.querySelector('.btn-right').addEventListener('click', handlePrev);
// window.addEventListener('resize', updateItemsPerSlide);

// const loadPetsData = () => {
//     fetch('./assets/pets.json')
//     .then(response => {
//         return response.json();
//     })

//     .then(data => createCardPets(data))
// };

// loadPetsData();

// Pop-up

// fetch('./assets/pets.json')
// .then(response => {
//     return response.json();
// })
// .then(pets => {
//     console.log(pets);
// })

/* function for create pop-up */

// function createModalCard(petsName) {
//   fetch("./assets/pets.json")
//     .then((response) => response.json())
//     .then((data) => {
//       const pets = data.find((item) => item.name === petsName);
//       if (pets) {
//         const popUpContent = document.querySelector(".pop-up__content");
//         popUpContent.innerHTML = `
//            <h2>${pets.name}</h2>
//           <img src="${pets.img}" alt="${pets.name}" style="max-width: 100%; height: auto;">
//           <p>Тип:${pets.type}</p>
//           <p>Порода: ${pets.breed}</p>
//           <p>Описание: ${pets.description}</p>
//           <p>Возраст: ${pets.age}</p>
//           <p>Прививки: ${pets.inoculations.join(", ")}</p>
//           <p>Болезни: ${pets.diseases.join(", ")}</p>
//           <p>Паразиты: ${pets.parasites.join(", ")}</p>
//            `;
//         openPopUp();
//       }
//     });
// }
