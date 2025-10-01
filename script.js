const formWrapper=document.querySelector(".form-wrapper");
const form=document.getElementById("form");
const input=document.getElementById("searchInput");
const buttonWrapper=document.querySelector(".button-wrapper");
const searchButton=document.getElementById("searchbtn");
const clearButton=document.getElementById("clearbtn");
const imageListWrapper=document.querySelector(".image-wrapper");

runEventListeners();





//*funcitions
function runEventListeners(){
   form.addEventListener("submit",searchImage);
   clearButton.addEventListener("click",clear);
}

function searchImage(e){
   const value = input.value.trim();
   if (value === "") {
      alert("Lütfen bir arama terimi girin");
      e.preventDefault();
      return;
   }
   imageListWrapper.innerHTML="";
   fetch(`https://api.unsplash.com/search/photos?page=1&query=${value}`, {
      method: "GET",
      headers: {
         authorization: "Client-ID -zTsAsWlExKXoPFhJWWGNyvprD7uEol5KC3fGVmYR2k"
      }
   })
      .then(res => res.json())
      .then(data => {
         Array.from(data.results).forEach(image => {
            addImageToUI(image.urls.small)
         })
      })
      .catch(err => console.log(err));
   e.preventDefault();

}

function addImageToUI(url){ 
   const div=document.createElement("div");
   div.className="card";

   const img=document.createElement("img");
   img.setAttribute("src",url);
   img.height='400';
   img.width='400';

   div.appendChild(img);
   imageListWrapper.appendChild(div);

}

            
function clear(e){
   searchInput.value="";
   imageListWrapper.innerHTML="";
   alert("Arama sonuçları temizlendi");
   e.preventDefault();

}


