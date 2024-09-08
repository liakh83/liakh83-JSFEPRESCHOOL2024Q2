console.log(
  "Score: 100 / 100\n-вёрстка страницы Main соответствует макету при ширине экрана 1280px (14)\n-вёрстка страницы Main соответствует макету при ширине экрана 768px  (14)\n-вёрстка страницы Main соответствует макету при ширине экрана 320px (14)\n-вёрстка страницы Pets соответствует макету при ширине экрана 1280px (6)\n-вёрстка страницы Pets соответствует макету при ширине экрана 768px (6)\n-вёрстка страницы Pets соответствует макету при ширине экрана 320px (6)\n-ни на одном из разрешений до 320px включительно не появляется горизонтальная полоса прокрутки (20)\n-верстка резиновая: при плавном изменении размера экрана от 1280px до 320px верстка подстраивается под этот размер (8)\n-при ширине экрана меньше 768px на обеих страницах меню в хедере скрывается, появляется иконка бургер-меню (4)\n-верстка обеих страниц валидная (8)"
);

// Burger__menu

const burgerTurn = document.querySelector(".burger-menu");
const navVisible = document.querySelector(".nav__background");
const menuBackground = document.querySelector(".menu-background");
const menuList = document.querySelector(".menu-list");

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
  if (
    event.target.classList.contains("nav-link") ||
    event.target.classList.contains("nav-link-first")
  ) {
    navVisible.classList.remove("visible");
    document.body.classList.remove("scroll");
    menuBackground.classList.remove("active");
    burgerTurn.classList.remove("turn");
  }
});
