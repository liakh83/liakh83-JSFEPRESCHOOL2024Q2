console.log(
  "Score: 100 / (88)\n-Реализация burger menu на обеих страницах: +26 / (24)\n-Реализация слайдера-карусели на странице Main: +36 / (16)\n-Реализация пагинации на странице Pets: +36 / (36)\n-Реализация попап на обеих страницах: +12 / (12)");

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
