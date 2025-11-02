const authorization = "nzWsZI1GJxM8hfcMKA45zrxj3h05LVQCAbRpwIecZKliBsFjqOo66qQY";
const gallery = document.querySelector(".gallery");
const form =document.querySelector(".search-form");
const searchInput = document.querySelector(".search-input");
const more =document.querySelector(".more")
let fetchLink ="";
let searchValue ="";

let curatedPage=1;
let searchPage =1;

more.addEventListener("click",loadMore)
searchInput.addEventListener("input",updateInput);

function updateInput(e){
    searchValue = e.target.value;

}
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    searchPhotos(searchValue)
})

async function fetchApi(url){
    const dataFetch = await fetch(url ,
    {
        method :"GET",
        headers :{
            Accept : "application/json",
            Authorization : authorization ,
        }
    }
    );
   const data = await dataFetch.json();
   return data ;
}

const generatePictures =(data) =>{
    data.photos.forEach( photo =>{
       const galleryImg = document.createElement("div");
       galleryImg.classList.add("gallery-img")
       galleryImg.innerHTML = `
       <div class="gallery-info">
       <p>${photo.photographer}</p>
       <a target="_black" href="${photo.src.original}">Download</a>
       </div>
       <img src="${photo.src.original}" />
       `
      gallery.appendChild(galleryImg);
    });

}

async function searchPhotos(query){
    clear();
    fetchLink=`https://api.pexels.com/v1/search?query=${query}+query&per_page=15&page=1`
    const data = await fetchApi(fetchLink);
    generatePictures(data);
}

function clear(){
    searchInput.value ="";
    gallery.innerHTML ="";
}

async function loadMore(){
    if(searchValue){
        searchPage++;
        fetchLink =`https://api.pexels.com/v1/search?query=${searchValue}+query&per_page=15&page=${searchPage}`
        // console.log(fetchLink)
    }else{
        curatedPage++;
        fetchLink = `https://api.pexels.com/v1/curated?per_page=15&page=${curatedPage}`;
    }
    const data = await fetchApi(fetchLink);
    generatePictures(data)
}

async function curatedPhotos(){
    fetchLink = "https://api.pexels.com/v1/curated?per_page=15&page=1";
    const data =await fetchApi(fetchLink);
    generatePictures(data);
}
curatedPhotos();