const searchButton = document.getElementById("search-button");
const overlay = document.getElementById("modal-overlay");
const movieName = document.getElementById("movie-name");
const movieYear = document.getElementById("movie-year");
const movieList = document.getElementById("movie-list");

let movieListContainer = JSON.parse(localStorage.getItem("movieList")) ?? [];

searchButton.addEventListener("click", async function () {
  try {
    let url = `http://www.omdbapi.com/?apikey=${key}&t=${movieNameParament()}${movieYearParament()}`;
    const response = await fetch(url);
    const data = await response.json();
    console.log("Data: ", data);

    if (data.Error) {
      throw new Error("Filme não encontrado");
    }

    if (overlay.classList.contains("overlay")) {
      overlay.classList.add("open");
    }

    creatModal(data);
  } catch (error) {
    notie.alert({ type: "error", text: error.message, stay: false, time: 1 });
  }
});

movieName.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    searchButton.click();
  }
});

function movieNameParament() {
  if (movieName.value === "") {
    throw new Error("O nome do filme deve ser informado");
  }
  return movieName.value.split(" ").join("+");
}

function movieYearParament() {
  if (movieYear.value === "") {
    return "";
  }
  if (movieYear.value.length !== 4 || Number.isNaN(Number(movieYear.value))) {
    throw new Error("O ano do filme inválido");
  }
  return `&y=${movieYear.value}`;
}

function addToList(movieObject) {
  movieListContainer.push(movieObject);
}

function updateUi(movieObject) {
  movieList.innerHTML += ` <article id="movie-card-${movieObject.imdbID}">
          <img id="img-movie-post"
            src="${movieObject.Poster}"
            alt="Poster de ${movieObject.Title}"
          />
          <button class="remove-button" onclick="{removeFilmFromList('${movieObject.imdbID}')}"><i class="bi bi-trash">Remover</i></button>
        </article>`;
}

function isMovieAlreadyOnList(id) {
  function checkId(movieObject) {
    return movieObject.imdbID === id;
  }
  return Boolean(movieListContainer.find(checkId));
}

function removeFilmFromList() {
  notie.confirm({
    text: "Deseja remover o filme da lista?",
    submitText: "Sim",
    cancelText: "Não",
    position: "top",
    submitCallback: function remove(id) {
      movieListContainer = movieListContainer.filter(
        (movie) => movie.imdbID !== id
      );
      document.getElementById(`movie-card-${id}`).remove();
      updateLocalStorage();
    },
    
  });
}

function updateLocalStorage() {
  localStorage.setItem("movieList", JSON.stringify(movieListContainer));
}

for (const movieInfo of movieListContainer) {
  updateUi(movieInfo);
}
