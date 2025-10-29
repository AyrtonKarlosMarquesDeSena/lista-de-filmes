

const background = document.getElementById("modal-background");
const modalContainer = document.getElementById("modal-container")

let currentMovie = {}

// Ao clicar no fundo escuro → fecha o modal
background.addEventListener("click", function () {
  overlay.classList.remove("open");
});

function addCurentMovieToList() {
  if (isMovieAlreadyOnList(currentMovie.imdbID)){
    notie.alert({ type: "error", text: "Filme já está na lista", });
    return
  }
  addToList(currentMovie)
  updateUi(currentMovie)
  updateLocalStorage()
  overlay.classList.remove("open");

}

function creatModal(data) {
currentMovie = data

  modalContainer.innerHTML = `
          <h2 id="movie-title">${data.Title} - ${data.Year}</h2>
          <section id="modal-body">
            <img id="movie-post"
              src=${data.Poster}
            />
            <div id="movie-info">
              <h3 id="movie-plot">
                ${data.Plot}
              </h3>
              <div id="movie-cast">
                <h4>Elenco:</h4>
                <h5>${data.Actors}</h5>
              </div>
              <div id="movie-genre">
                <h4>Gênero:</h4>
                <h5>${data.Genre}</h5>
              </div>
            </div>
          </section>
          <section id="modal-footer">
            <button id="add-to-list" onClick='addCurentMovieToList()'>Adicionar à Lista</button>
          </section> `
       
}
