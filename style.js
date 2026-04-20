// ⚠️ REMPLACEZ 'votre_cle_tmdb' par votre clé API personnelle
// Obtenez une clé gratuite sur : https://www.themoviedb.org/signup
const API_KEY = 'votre_cle_tmdb';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

let allMovies = [];

const moviesContainer = document.getElementById('moviesContainer');
const searchInput = document.getElementById('searchInput');
const highRateFilter = document.getElementById('highRateFilter');

async function fetchPopularMovies() {
    try {
        const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=fr-FR&page=1`);
        if (!response.ok) throw new Error('API key invalide ou limite atteinte');
        const data = await response.json();
        allMovies = data.results;
        renderMovies(allMovies);
    } catch (error) {
        moviesContainer.innerHTML = `<div class="loader">❌ Erreur : ${error.message}. Vérifiez votre clé API TMDb.</div>`;
        console.error(error);
    }
}

function renderMovies(movies) {
    if (!movies.length) {
        moviesContainer.innerHTML = '<div class="loader">🎞️ Aucun film trouvé...</div>';
        return;
    }

    const cardsHTML = movies.map(movie => {
        const year = movie.release_date ? movie.release_date.split('-')[0] : 'N/A';
        const rating = movie.vote_average.toFixed(1);
        const posterPath = movie.poster_path 
            ? `${IMG_URL}${movie.poster_path}` 
            : 'https://via.placeholder.com/500x750?text=Pas+d%27affiche';

        return `
            <div class="movie-card">
                <img class="poster" src="${posterPath}" alt="${movie.title}">
                <div class="movie-info">
                    <div class="movie-title">${movie.title}</div>
                    <div class="movie-details">
                        <span>📅 ${year}</span>
                        <span class="rating"><i class="fas fa-star"></i> ${rating}</span>
                    </div>
                    <div class="overview">${movie.overview || "Aucun synopsis disponible."}</div>
                </div>
            </div>
        `;
    }).join('');

    moviesContainer.innerHTML = cardsHTML;
}

function filterMovies() {
    let filtered = [...allMovies];
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (searchTerm) {
        filtered = filtered.filter(movie => movie.title.toLowerCase().includes(searchTerm));
    }
    if (highRateFilter.checked) {
        filtered = filtered.filter(movie => movie.vote_average >= 7);
    }
    renderMovies(filtered);
}

searchInput.addEventListener('input', filterMovies);
highRateFilter.addEventListener('change', filterMovies);

fetchPopularMovies();