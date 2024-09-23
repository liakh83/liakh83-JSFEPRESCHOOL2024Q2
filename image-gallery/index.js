const url = "https://api.unsplash.com/search/photos?query=spring&per_page=30&orientation=landscape&client_id=WLNjcTJLySXzy3g6t81KmGyhgHQPOPUsgLMNft4EEeE"

async function getData() {
    const res = await fetch (url);
    const data = await res.json();
    console.log(data)
}
getData();    