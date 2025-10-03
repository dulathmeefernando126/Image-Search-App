const accesKey = "XXXX";
const formEl = document.querySelector("form");
const searchInputEl = document.getElementById("search-id");
const searchResultsEl = document.querySelector(".search-results");
const showMoreButton = document.getElementById("show-more-button");

let inputData = "";
let page = 1;

async function searchImages() {
    inputData = searchInputEl.value;
    const URL = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accesKey}`;
    console.log(URL);
    const response = await fetch(URL);
    const data = await response.json();
    console.log(data);

    if(page === 1) {
        searchResultsEl.innerHTML = "";
    }

    const results = data.results;
    results.map((result)=>{
    const imageWrapper = document.createElement("div");
    imageWrapper.classList.add("search-card");
    const image = document.createElement("img");
    image.src = result.urls.small
    image.alt = result.alt_description;

    const imageLink = document.createElement("a");
    imageLink.href = result.links.html;
    imageLink.target = "_blank";
    imageLink.textContent = result.alt_description;

    imageWrapper.appendChild(image);
    imageWrapper.appendChild(imageLink);
    searchResultsEl.appendChild(imageWrapper);
    });

    page++;

    if (page > 1){
        showMoreButton.style.display = "block";
    }
    
}

formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    page = 1;
    searchImages();
})