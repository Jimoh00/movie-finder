const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchButton");
const searchResult = document.querySelector(".search-result");

const API_KEY = "5396bd26";

searchBtn.addEventListener("click", () => {
    const searchTerm = searchInput.value;

    if (searchTerm === "") {
        alert("Please enter a movie name");
        return;
    }

    fetch(`https://www.omdbapi.com/?s=${searchTerm}&apikey=${API_KEY}`)
        .then(response => response.json())
        .then(data => {
            console.log(data);

            if (data.Response === "False") {
                searchResult.innerHTML = '<p>No movies found</p>';
                return;
            }

            searchResult.innerHTML = "";

            data.Search.forEach(movie => {
                const movieCard = document.createElement("div");
                movieCard.classList.add("movie-card");

                movieCard.innerHTML = `
                    <img src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}" alt="${movie.Title}" />
                    <div class="movie-info">
                        <h3>${movie.Title}</h3>
                        <p>${movie.Year}</p>
                    </div>
                `;

                movieCard.addEventListener("click", () => {
                    getMovieDetails(movie.imdbID);
                });

                searchResult.appendChild(movieCard);
            });
        })
        .catch(error => {
            console.error("error:", error);
        });
});

// Move these functions OUTSIDE
function getMovieDetails(imdbID) {
    fetch(`https://www.omdbapi.com/?i=${imdbID}&apikey=${API_KEY}`)
        .then(response => response.json())
        .then(movie => {
            displayMovieDetails(movie);
        })
        .catch(error => {
            console.error("error:", error);
        });
}

function displayMovieDetails(movie) {
    const modal = document.createElement("div");
    modal.classList.add("modal");

    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <div class="movie-details">
                <img src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}" alt="${movie.Title}">
                <div class="details-info">
                    <h2>${movie.Title} (${movie.Year})</h2>
                    <p><strong>Rating:</strong> ${movie.imdbRating}/10</p>
                    <p><strong>Runtime:</strong> ${movie.Runtime}</p>
                    <p><strong>Genre:</strong> ${movie.Genre}</p>
                    <p><strong>Director:</strong> ${movie.Director}</p>
                    <p><strong>Cast:</strong> ${movie.Actors}</p>
                    <p><strong>Plot:</strong> ${movie.Plot}</p>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    const closeBtn = modal.querySelector(".close");
    closeBtn.addEventListener("click", () => {
        document.body.removeChild(modal);
    });

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
};