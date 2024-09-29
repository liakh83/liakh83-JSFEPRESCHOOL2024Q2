let query = "summer";
const main = document.querySelector(".main");

async function getData(query) {
  let url = `https://api.unsplash.com/search/photos?query=${query}&per_page=30&orientation=landscape&client_id=WLNjcTJLySXzy3g6t81KmGyhgHQPOPUsgLMNft4EEeE`;
  const result = await fetch(url);
  console.log(url);
  const data = await result.json();
  const array = data.results;
  console.log(array);
  array.forEach((url) => {
    showElement(url.urls.regular);
  });
}

getData(query);

function showElement(url) {
  const img = document.createElement("img");
  img.src = url;
  img.alt = "image";
  img.classList.add("image-item");
  main.append(img);
}

const btnSearch = document.getElementById("loupe");
const textSearch = document.getElementById("search");

function performSearch() {
  let query = textSearch.value;
  if (textSearch.value === "") {
    alert("Please enter a search term to begin your search!");
    return;
  } else {
    main.innerHTML = " ";
    getData(query);
  }
}

btnSearch.addEventListener("click", performSearch);

textSearch.addEventListener("keydown",(event) =>{
    if(event.key === "Enter") {
        performSearch();
    }
})