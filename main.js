const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchButton");
const searchResult = document.querySelector(".search-result");
const mainText = document.querySelector(".main-text");

const API_KEY = "5396bd26";

searchInput.addEventListener("keydown", (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
        
        mainText.style.display = "none";
    }
});


searchBtn.addEventListener("click", () => {
    searchTerm = searchInput.value;

    if (searchTerm === " ") {
        const resultContainer = document.getElementById("result-container");

        resultContainer.innerHTML =`
            <p> No Result found </p>
        `
    } else {
        searchResult.innerHTML = "<p>Loading...</p>";
        fetch(`https://www.omdbapi.com/?s=${searchTerm}&apikey=${API_KEY}`)
            .then(response => response.json())
            .then(data => {
                console.log(data);
    
                searchResult.innerHTML = "";
                searchResult.style.minHeight = "100vh";

                mainText.style.display = "none";
    
                data.Search.forEach(movie => {
                    const movieCard = document.createElement("div");
                    movieCard.classList.add("movie-card");
    
                    movieCard.innerHTML = `
                        <div class="movie-poster">
                            <img src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}" alt="${movie.Title}">
                            <span>${movie.Year}</span>
                        </div>
                        <div>
                            <h2>${movie.Title}</h2>
                        </div>
                    `
    
                    searchResult.appendChild(movieCard);
    
                    movieCard.addEventListener("click", () => {
                        getMovieDetails(movie.imdbID);
                    })
                });
            })
            .catch(error => {
                console.error("error:", error);
            })

    }

    
});

function getMovieDetails(imdbID) {
    fetch(`https://www.omdbapi.com/?i=${imdbID}&apikey=${API_KEY}`)
        .then(response => response.json())
        .then(movie => {
            displayMovieDetails(movie);
        })
        .catch(error => {
            console.error("error:", error);
        })
};

function displayMovieDetails(movie) {
    const modal = document.createElement("div");
    modal.classList.add("modal");

    modal.innerHTML = `
        <div class="modal-content">
            <div class="close-btn">&times;</div>
            <div class="modal-body">
                <div class="modal-poster">
                    <img src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}" alt="${movie.Title}">
                </div>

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

    const closeBtn = modal.querySelector(".close-btn");

    closeBtn.addEventListener("click", () => {
        document.body.removeChild(modal);
    })
}

const clearBtn = document.getElementById("clear-btn");

clearBtn.addEventListener("click", () => {
    searchInput.value = '';
    
    searchResult.innerHTML = "";
    clearBtn.innerHTML = "";
})

searchInput.addEventListener("input", () => {
    clearBtn.innerHTML = "&times;"

    if (searchInput.value === "") {
        clearBtn.innerHTML = "";
    }
})