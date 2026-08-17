const url = new.URL(location.href);
const movieId = url.searchParams.get("id");
const movieTitle = url.searchParams.get("title");

const APILINK = "http://localhost:8000/api/v1/reviews/";


const main = document.getElementById("section");
const title = document.getElementById("title");

title.innerText = movieTitle;

//const form = document.getElementById("form");
//const search = document.getElementById("query");

returnReviews(APILINK);

function returnReviews(url) {
  fetch(url + "movie/" + movieId).then(res => res.json())
  .then(function(data) {
    console.log(data.results);
    data.results.forEach(review => {
      const div_card = document.createElement('div');
      div_card.innerHTML = ``; // 07:05:36

      main.appendChild(div_card);

    }); 
  }); 
}

// form.addEventListener("submit", (e) => {
//   e.preventDefault();
//   main.innerHTML = "";

//   const searchItem = search.value;

//   if (searchItem) {
//     getMovies(SEARCHAPI + searchItem);
//     search.value = "";
//   }
// });