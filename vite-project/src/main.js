const input = document.getElementById("search_term");
const searchButton = document.getElementById("searchButton");
const results = document.getElementById("results");
const resultsZone = document.querySelector(".content");

searchButton.addEventListener("click", (event) => {
  event.preventDefault();
  console.log(input.value);
  resultsZone.style.display = "flex";
  document.getElementById("span").textContent = input.value;

  if (input.value.lenght < 1) {
    return;
  }
  fetch("https://api.tvmaze.com/search/shows?q=" + input.value)
    .then((response) => response.json())
    .then((shows) => {
      console.log(shows);
      resultsZone.innerHTML = "";
      const nb = shows.length >= 6 ? 6 : shows.length;
      for (let i = 0; i < nb; i++) {
        const show = shows[i].show;
        const date =
          show.premiered != null ? show.premiered.split("-")[0] : "N/C";
        const category =
          show.genres.length > 0
            ? show.genres.join(" / ").slice(0, 24) + "..."
            : "N/C";

        resultsZone.innerHTML += `
      <div class="serie">
        <div class="details">
          <h2 class="red-font">${show.name}</h2>
          <p>${date} - <span class="nb_episodes_${i}"></span> épisodes</p>
          <div>
            <a class="white-btn">${category}</a>
          </div>
        </div>
        <div class="ensavoirplus">
          <a class="red-btn2" href="show.html?id=${show.id}">En savoir plus</a>
        </div>
      </div>`;
        fetch(`https://api.tvmaze.com/shows/${show.id}/episodes`)
          .then((response) => response.json())
          .then((episodes) => {
            const nbEpisodes = episodes.length;
            document.querySelector(".nb_episodes_" + i).textContent =
              nbEpisodes;
          });
      }
    });
});

// Permet la verification de notre présence sur show.html
const detailsName = document.querySelector("#details.name");

if (detailsName) {
  // On est bien sur la page details
  const episodesZone = document.querySelector(".episodes"); // Zone d'accueil des épisodes
  const params = new URLSearchParams(document.location.search);
  const id = params.get("id");

  fetch(`https://api.tvmaze.com/shows/${id}/episodes`); // https://api.tvmaze.com/shows/16/episodes
  fetch(`https://api.tvmaze.com/shows/${id}/episodes`) // https://api.tvmaze.com/shows/16/episodes
    .then((response) => response.json())
    .then((episodes) => {
      console.log(episodes); // Tableau de tous les épisodes
      fetch(`https://api.tvmaze.com/shows/${id}`) // https://api.tvmaze.com/shows/1412
        .then((response) => response.json())
        .then((show) => {
          document.querySelector("#details-name").textContent = show.name;
          document.querySelector("#year").textContent =
            show.premiered.split("-")[0]; // split => ["2024","12","12"]
          document.querySelector("#nb-episodes").textContent = episodes.length; // Longueur du tableau d'épisodes
          document.querySelector(".theme > a").textContent =
            show.genres.length > 0 ? show.genres.join(" / ") : "N/C"; // Affichage des genres espacés par un /
        });
      for (let episode of episodes) {
        const image =
          episode.image !== null
            ? episode.image.medium
            : "https://picsum.photos/600/400";
        episodesZone.innerHTML += `
          <div class="episode">
              <div class="thumbnail">
                  <img src="${image}" alt="${episode.name} - Saison ${episode.season} Episode ${episode.number}">
              </div>
              <div class="content">
                  <div class="season_episode">
                      <a href="episode.html?id=${episode.id}">Saison ${episode.season} - Episode ${episode.number}</a>
                  </div>
                  <h2>${episode.name}</h2>
                  <p>${episode.summary}</p>
              </div>
          </div>`;
      }
    });
}
