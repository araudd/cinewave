
const API_URL = "https://cinewave-backend-pk49.onrender.com/api/movies";

const movieGrid = document.getElementById("movieGrid");
const seriesGrid = document.getElementById("seriesGrid");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");

const modal = document.getElementById("playerModal");
const videoPlayer = document.getElementById("videoPlayer");

let movies = [];
let series = [];

async function fetchMovies() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();

        movies = data.filter(movie => movie.type === "movie");
        series = data.filter(movie => movie.type === "series");

        renderAll();

        console.log("Movies loaded successfully:", data);

    } catch (error) {
        console.error("Could not load movies:", error);

        emptyMessage.hidden = false;
        emptyMessage.textContent =
            "Unable to load movies. Please try again later.";
    }
}

function createMovieCard(movie) {
    const card = document.createElement("article");
    card.className = "movie-card";

    const poster = document.createElement("div");
    poster.className = "movie-poster";

    if (movie.poster) {
        const image = document.createElement("img");
        image.src = movie.poster;
        image.alt = movie.title;
        image.loading = "lazy";

        poster.appendChild(image);
    } else {
        poster.textContent = movie.title;
    }

    const info = document.createElement("div");
    info.className = "movie-info";

    const title = document.createElement("h3");
    title.textContent = movie.title;

    const details = document.createElement("p");
    details.textContent = `${movie.year} • ${movie.genre}`;

    const button = document.createElement("button");
    button.className = "watch-btn";
    button.textContent = "▶ Watch Now";

    button.addEventListener("click", () => {
        openPlayer(movie);
    });

    info.append(title, details, button);
    card.append(poster, info);

    return card;
}

function displayMovies(list, container) {
    container.replaceChildren();

    list.forEach(movie => {
        container.appendChild(createMovieCard(movie));
    });
}

function renderAll() {
    displayMovies(movies, movieGrid);
    displayMovies(series, seriesGrid);

    emptyMessage.hidden =
        movies.length + series.length !== 0;
}

function openPlayer(movie) {
    document.getElementById("playerTitle").textContent =
        movie.title;

    document.getElementById("playerDescription").textContent =
        movie.description || "";

    videoPlayer.src = movie.videoUrl;
    modal.hidden = false;

    videoPlayer.play().catch(() => {
        // Viewer can press Play manually.
    });
}

function closePlayer() {
    videoPlayer.pause();
    videoPlayer.removeAttribute("src");
    videoPlayer.load();
    modal.hidden = true;
}

document.getElementById("closePlayer")
    .addEventListener("click", closePlayer);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closePlayer();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) {
        closePlayer();
    }
});

searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();

    const filteredMovies = movies.filter(movie =>
        `${movie.title} ${movie.genre} ${movie.year}`
            .toLowerCase()
            .includes(query)
    );

    const filteredSeries = series.filter(show =>
        `${show.title} ${show.genre} ${show.year}`
            .toLowerCase()
            .includes(query)
    );

    displayMovies(filteredMovies, movieGrid);
    displayMovies(filteredSeries, seriesGrid);

    emptyMessage.hidden =
        filteredMovies.length + filteredSeries.length !== 0;
});

document.getElementById("exploreBtn")
    .addEventListener("click", () => {
        document.getElementById("movies")
            .scrollIntoView({ behavior: "smooth" });
    });

// Load movies from MongoDB when the page opens.
fetchMovies();
