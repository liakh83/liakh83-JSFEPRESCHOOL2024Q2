const url = "https://api.unsplash.com/search/photos?query=car&per_page=28&orientation=landscape&client_id=WLNjcTJLySXzy3g6t81KmGyhgHQPOPUsgLMNft4EEeE"

async function getData() {
    const result = await fetch (url);
    const data = await result.json();
    const array  = data.results;
   console.log(array);
    array.forEach((url) =>{
        showElement(url.urls.regular)
    })
    
};

 getData();

 const main = document.querySelector(".main")

function showElement(url) {
//    const div = document.createElement("div");
//    div.classList.add("image-item");
//    main.append(div);
   const img = document.createElement("img")
   img.src = url;
   img.alt = "image";
   img.classList.add("image-item")
   main.append(img)
}