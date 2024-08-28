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


// Create Card Pets

const loadPetsData = () => {
    fetch('./assets/pets.json')
    .then(response => {
        return response.json();
    })

    .then(data => createCardPets(data))
};

const createCardPets = pets => {
    const container = document.querySelector('.container-card');
    
    pets.forEach(pet => {
        const card = document.createElement('div');
        card.className = 'card card-hover';

        const img = document.createElement('img');
        img.src = pet.img;
        img.alt = pet.type;
        img.className = 'img-card';
        card.appendChild(img);

        const name = document.createElement('p');
        name.textContent = pet.name;
        name.className ='text-our';
        card.appendChild(name);

        const button = document.createElement('button');
        button.textContent = 'Learn more';
        button.className = 'button-card button-text button-hover';
        card.appendChild(button);
        
        container.appendChild(card);
    });
};

// const loadPetsData = () => {
//     fetch('./assets/pets.json')
//     .then(response => {
//         return response.json();
//     })

//     .then(data => createCardPets(data))
// };

loadPetsData();


// Pop-up

fetch('./assets/pets.json')
.then(response => {
    return response.json();
})
.then(pets => {
    console.log(pets);
})

// .then(pets => {
//     pets.forEach(animal => {
//       console.log(animal.name);
//     });
//   })
/* function for create pop-up */

function createModalCard(petsName) {
  fetch("./assets/pets.json")
    .then((response) => response.json())
    .then((data) => {
      const pets = data.find((item) => item.name === petsName);
      if (pets) {
        const popUpContent = document.querySelector(".pop-up__content");
        popUpContent.innerHTML = `
           <h2>${pets.name}</h2>
          <img src="${pets.img}" alt="${pets.name}" style="max-width: 100%; height: auto;">
          <p>Тип:${pets.type}</p>
          <p>Порода: ${pets.breed}</p>
          <p>Описание: ${pets.description}</p>
          <p>Возраст: ${pets.age}</p>
          <p>Прививки: ${pets.inoculations.join(", ")}</p>
          <p>Болезни: ${pets.diseases.join(", ")}</p>
          <p>Паразиты: ${pets.parasites.join(", ")}</p>
           `;
        openPopUp();
      }
    });
}



