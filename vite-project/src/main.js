const input = document.getElementById("search_term");
const searchButton = document.getElementById("searchButton");
const results = document.querySelector(".content");

searchButton.addEventListener("click", (event) => {
  event.preventDefault();
  console.log(input.value);
  results.style.display = "flex";
  document.getElementById("span").textContent = input.value;

  if (input.value.lenght < 1) {
    return;
  }
  fetch("https://api.tvmaze.com/search/shows?q=" + input.value)
    .then((response) => response.json())
    .then((shows) => {
      console.log(shows);
      results.innerHTML = "";
      for (let i = 0; i < shows.length; i++) {
        const show = shows[i].show;

        results.innerHTML = `
      <div class="serie">
        <div class="details">
          <h2 class="red-font">$(show.name)</h2>
          <p>2007 - 23 épisodes</p>
          <div>
            <a class="white-btn">Action / Aventure</a>
          </div>
        </div>
        <div class="ensavoirplus">
          <a class="red-btn2" href="show.html">En savoir plus</a>
        </div>
      </div>
      <div class="serie">
        <div class="details">
          <h2 class="red-font">$(show.name)</h2>
          <p>2012 - 57 épisodes</p>
          <div>
            <a class="white-btn">Drame</a>
          </div>
        </div>
        <div class="ensavoirplus">
          <a class="red-btn2" href="show.html">En savoir plus</a>
        </div>
      </div>
      <div class="serie">
        <div class="details">
          <h2 class="red-font">$(show.name)</h2>
          <p>2008 - 143 épisodes</p>
          <div>
            <a class="white-btn">Scientifique</a>
          </div>
        </div>
        <div class="ensavoirplus">
          <a class="red-btn2" href="show.html">En savoir plus</a>
        </div>
      </div>
      <div class="serie">
        <div class="details">
          <h2 class="red-font">La casa de papel</h2>
          <p>2007 - 48 épisodes</p>
          <div>
            <a class="white-btn">Action / Aventure</a>
          </div>
        </div>
        <div class="ensavoirplus">
          <a class="red-btn2" href="show.html">En savoir plus</a>
        </div>
      </div>
      <div class="serie">
        <div class="details">
          <h2 class="red-font">Banshee</h2>
          <p>2014 - 45 épisodes</p>
          <div>
            <a class="white-btn">Action / Aventure</a>
          </div>
        </div>
        <div class="ensavoirplus">
          <a class="red-btn2" href="show.html">En savoir plus</a>
        </div>
      </div>
      <div class="serie">
        <div class="details">
          <h2 class="red-font">Brooklyn Nine Nine</h2>
          <p>2021 - 36 épisodes</p>
          <div>
            <a class="white-btn">Humour</a>
          </div>
        </div>
        <div class="ensavoirplus">
          <a class="red-btn2" href="show.html">En savoir plus</a>
        </div>
      </div>`;
      fetch(`https://api.tvmaze.com/search/shows/$(show.id)/episodes`)
      then.((response) => response.json())
      then.((episodes) => {
        const nbEpisodes = episoodes.length;
        
      }
      }
    });
});
