/* ============================================================
   CINEVAULT — script.js
   Shared state, data, UI interactions
   ============================================================ */

/* ── Movie Database (Placeholder Data) ─────────────────────── */

function trackEvent(name, props = {}) {
  const tracker = window.trackEvent;
  if (typeof tracker === 'function' && tracker !== trackEvent) {
    tracker(name, props);
  }
}

const MOVIES = [
  { id: 1,  title: "The Shawshank Redemption", year: 1994, rating: 9.3, genres: ["Drama"],             type: "Classic",  badge: "top-rated", poster: "https://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNlLThiMGUtY2UxYWVkNGY2ZjljXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { id: 2,  title: "The Godfather",            year: 1972, rating: 9.2, genres: ["Crime","Drama"],      type: "Classic",  badge: "top-rated", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg8ZBBUbkiDl8y-uQAt8OyUKjcUXnhMvEnMqGL7F_ebw&s=10" },
  { id: 3,  title: "Your Name.",               year: 2016, rating: 8.4, genres: ["Animation","Drama"],  type: "Movie",    badge: "",          poster: "https://upload.wikimedia.org/wikipedia/en/0/0b/Your_Name_poster.png" },
  { id: 4,  title: "Pulp Fiction",             year: 1994, rating: 8.9, genres: ["Crime","Thriller"],   type: "Classic",  badge: "top-rated", poster: "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/130/2024/06/07163559/Pulp-Fiction-601x901-1-e1731026598191.jpg" },
  { id: 5,  title: "Fight Club",               year: 1999, rating: 8.8, genres: ["Drama","Thriller"],   type: "Classic",  badge: "",          poster: "https://m.media-amazon.com/images/M/MV5BOTgyOGQ1NDItNGU3Ny00MjU3LTg2YWEtNmEyYjBiMjI1Y2M5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { id: 6,  title: "Whiplash",                 year: 2014, rating: 8.7, genres: ["Drama","Music"],      type: "Movie",    badge: "",          poster: "https://i.ebayimg.com/images/g/g4EAAOSwnh1i7J7g/s-l1200.jpg" },
  { id: 7,  title: "Inception",                year: 2010, rating: 8.8, genres: ["Sci-Fi","Thriller"],  type: "Movie",    badge: "popular",   poster: "https://www.originalfilmart.com/cdn/shop/products/inception_2010_original_film_art_b7dd1f8a-242f-44ac-917f-220972bfe6f7_5000x.jpg?v=1618884901" },
  { id: 8,  title: "Interstellar",             year: 2014, rating: 9.3, genres: ["Sci-Fi","Drama"],     type: "Movie",    badge: "top-rated", poster: "https://i.ebayimg.com/images/g/A3MAAOSwF1dUTnK2/s-l1200.jpg" },
  { id: 9,  title: "Parasite",                 year: 2019, rating: 8.5, genres: ["Thriller","Drama"],   type: "Movie",    badge: "popular",   poster: "https://m.media-amazon.com/images/I/91KArYP03YL._AC_UF894,1000_QL80_.jpg" },
  { id: 10, title: "Spirited Away",            year: 2001, rating: 8.6, genres: ["Animation","Fantasy"],"type": "Classic",badge: "",          poster: "https://i.ebayimg.com/images/g/Ck8AAOSwdFNihkNW/s-l1200.jpg" },
  { id: 11, title: "The Grand Budapest Hotel", year: 2014, rating: 8.1, genres: ["Comedy","Drama"],     type: "Movie",    badge: "",          poster: "https://www.originalfilmart.com/cdn/shop/files/grand_budapest_hotel_2014_fr_original_film_art_5000x.webp?v=1689358570" },
  { id: 12, title: "La La Land",               year: 2016, rating: 8.0, genres: ["Drama","Music","Romance"],"type":"Movie",badge:"",          poster: "https://upload.wikimedia.org/wikipedia/en/thumb/a/ab/La_La_Land_%28film%29.png/250px-La_La_Land_%28film%29.png" },
  { id: 13, title: "Everything Everywhere",    year: 2022, rating: 7.8, genres: ["Sci-Fi","Comedy"],    type: "Movie",    badge: "new",       poster: "https://m.media-amazon.com/images/M/MV5BOWNmMzAzZmQtNDQ1NC00Nzk5LTkyMmUtNGI2N2NkOWM4MzEyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { id: 14, title: "Dune: Part Two",           year: 2024, rating: 8.5, genres: ["Sci-Fi","Adventure"], type: "Movie",    badge: "new",       poster: "https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGJhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { id: 15, title: "Oppenheimer",              year: 2023, rating: 8.9, genres: ["Drama","History"],    type: "Movie",    badge: "popular",   poster: "https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg" },
  { id: 16, title: "Past Lives",               year: 2023, rating: 7.9, genres: ["Drama","Romance"],    type: "Movie",    badge: "",          poster: "https://upload.wikimedia.org/wikipedia/en/d/da/Past_Lives_film_poster.png" },
  { id: 17, title: "The Batman",               year: 2022, rating: 7.8, genres: ["Action","Crime"],     type: "Movie",    badge: "",          poster: "https://upload.wikimedia.org/wikipedia/en/f/ff/The_Batman_%28film%29_poster.jpg" },
  { id: 18, title: "Arcane S2",                year: 2024, rating: 9.1, genres: ["Animation","Action"], type: "Show",     badge: "new",       poster: "https://resizing.flixster.com/dIDB54V_MjguvAiEPfYlB3_cYfg=/ems.cHJkLWVtcy1hc3NldHMvdHZzZWFzb24vYjExOWI4M2UtZjhiMS00MWUxLWJhN2QtNjMzNjk1ZjFlYjc0LmpwZw==" },
  { id: 19, title: "Arrival",                  year: 2016, rating: 7.9, genres: ["Sci-Fi","Drama"],     type: "Movie",    badge: "",          poster: "https://i.ebayimg.com/images/g/ovQAAOSwn7JYCTQx/s-l400.jpg" },
  { id: 20, title: "The Dark Knight",          year: 2008, rating: 9.0, genres: ["Action","Crime"],     type: "Classic",  badge: "top-rated", poster: "https://i.ebayimg.com/images/g/TvwAAOSwmoxfQ2ku/s-l1200.jpg" },
];

const UPCOMING = [
  { id: 101, title: "Inside Out 2",      year: 2024, rating: null, genres: ["Animation"], poster: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f7/Inside_Out_2_poster.jpg/250px-Inside_Out_2_poster.jpg", releaseDate: "JUN 20" },
  { id: 102, title: "Jurassic World Rebirth", year: 2024, rating: null, genres: ["Action"], poster: "https://preview.redd.it/here-is-the-new-poster-for-the-new-movie-v0-eiescl1akzmd1.jpeg?auto=webp&s=8296fce13823e86dad4c7b6ac616f77169b8f33f", releaseDate: "JUL 2" },
  { id: 103, title: "Superman",           year: 2025, rating: null, genres: ["Action"],   poster: "https://m.media-amazon.com/images/I/51kO0GWyCIL._AC_UF894,1000_QL80_.jpg", releaseDate: "JUL 25" },
  { id: 104, title: "The Fantastic 4",   year: 2025, rating: null, genres: ["Action"],   poster: "https://m.media-amazon.com/images/M/MV5BOGM5MzA3MDAtYmEwMi00ZDNiLTg4MDgtMTZjOTc0ZGMyNTIwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", releaseDate: "AUG 2" },
  { id: 105, title: "Dune: Messiah",     year: 2026, rating: null, genres: ["Sci-Fi"],   poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnPNkGcDez4X3ryazn-V-u8VVlBBu01osg84aCZQgTycs9ZXa3UTKgOXh4pm97auMcKusMWiVSbB3jpwnrAOki4vh8ZM0L3KsqskbCpA&s=10", releaseDate: "DEC 18" },
];

const MOVIE_DETAILS = {
  8: {
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival. When they leave Earth, they leave behind the people they love — and may never see again.",
    director: "Christopher Nolan",
    duration: "2h 49m",
    cast: [
      { name: "Matthew McConaughey", role: "Cooper", initials: "MM" },
      { name: "Anne Hathaway",       role: "Brand",  initials: "AH" },
      { name: "Jessica Chastain",    role: "Murph",  initials: "JC" },
      { name: "Michael Caine",       role: "Prof. Brand", initials: "MC" },
      { name: "Matt Damon",          role: "Dr. Mann",    initials: "MD" },
    ],
    backdrop: "https://images3.alphacoders.com/551/thumb-1920-551456.jpg"
  }
};

const FALLBACK_DIRECTORS = {
  "Action": "Chad Stahelski",
  "Adventure": "Denis Villeneuve",
  "Animation": "Hayao Miyazaki",
  "Comedy": "Wes Anderson",
  "Crime": "Martin Scorsese",
  "Drama": "Christopher Nolan",
  "Fantasy": "Guillermo del Toro",
  "History": "Christopher Nolan",
  "Music": "Damien Chazelle",
  "Romance": "Greta Gerwig",
  "Sci-Fi": "Denis Villeneuve",
  "Thriller": "David Fincher"
};

const FALLBACK_CAST = [
  "Florence Pugh",
  "Timothee Chalamet",
  "Zendaya",
  "Oscar Isaac",
  "Amy Adams",
  "Jake Gyllenhaal",
  "Scarlett Johansson",
  "Ryan Gosling",
  "Saoirse Ronan",
  "Mahershala Ali"
];

function getDefaultDuration(movie) {
  if (movie.type === 'Show') return '8 Episodes';
  if (movie.type === 'Classic') return '2h 25m';
  if ((movie.genres || []).includes('Animation')) return '1h 58m';
  return '2h 10m';
}

function buildFallbackCast(movieId, count = 5) {
  return Array.from({ length: count }, (_, idx) => {
    const actorName = FALLBACK_CAST[(movieId + idx) % FALLBACK_CAST.length];
    const initials = actorName
      .split(' ')
      .map(part => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    return {
      name: actorName,
      role: `Character ${idx + 1}`,
      initials
    };
  });
}

function getMovieDetails(movie) {
  const overrides = MOVIE_DETAILS[movie.id] || {};
  const primaryGenre = (movie.genres && movie.genres[0]) || 'Drama';
  const fallbackDescription = `${movie.title} follows a compelling ${primaryGenre.toLowerCase()} journey with emotional stakes and standout performances.`;

  return {
    description: overrides.description || fallbackDescription,
    director: overrides.director || FALLBACK_DIRECTORS[primaryGenre] || 'Various',
    duration: overrides.duration || getDefaultDuration(movie),
    cast: Array.isArray(overrides.cast) && overrides.cast.length ? overrides.cast : buildFallbackCast(movie.id),
    backdrop: overrides.backdrop || movie.poster
  };
}

/* ── State ──────────────────────────────────────────────────── */
const STATE = {
  watchlist: JSON.parse(localStorage.getItem('cv_watchlist') || '[]'),
  watched:   JSON.parse(localStorage.getItem('cv_watched')   || '[]'),
  reviews:   JSON.parse(localStorage.getItem('cv_reviews')   || JSON.stringify([])),
  xp:        parseInt(localStorage.getItem('cv_xp') || '1240'),
};

function saveState() {
  localStorage.setItem('cv_watchlist', JSON.stringify(STATE.watchlist));
  localStorage.setItem('cv_watched',   JSON.stringify(STATE.watched));
  localStorage.setItem('cv_reviews',   JSON.stringify(STATE.reviews));
  localStorage.setItem('cv_xp',        STATE.xp.toString());
}

/* ── Watchlist Helpers ──────────────────────────────────────── */
function isInWatchlist(movieId) { return STATE.watchlist.some(m => m.id === movieId); }
function isWatched(movieId)     { return STATE.watched.some(m => m.id === movieId); }

function addToWatchlist(movieId) {
  const movie = MOVIES.find(m => m.id === movieId) || UPCOMING.find(m => m.id === movieId);
  if (!movie || isInWatchlist(movieId)) return;
  STATE.watchlist.push({ ...movie, addedAt: new Date().toISOString(), status: 'to-watch' });
  trackEvent('watchlist_added', { movie_id: movie.id, movie_title: movie.title });
  STATE.xp += 10;
  saveState();
  toast('Added to Watchlist ✓', 'success');
  refreshWLButtons(movieId);
}

function removeFromWatchlist(movieId) {
  const movie = STATE.watchlist.find(m => m.id === movieId);
  if (movie) trackEvent('watchlist_removed', { movie_id: movie.id, movie_title: movie.title });
  STATE.watchlist = STATE.watchlist.filter(m => m.id !== movieId);
  saveState();
  toast('Removed from Watchlist', 'default');
  refreshWLButtons(movieId);
}

function markWatched(movieId) {
  if (!isWatched(movieId)) {
    const movie = MOVIES.find(m => m.id === movieId);
    if (movie) {
      STATE.watched.push({ ...movie, watchedAt: new Date().toISOString() });
      trackEvent('movie_marked_watched', { movie_id: movie.id, movie_title: movie.title });
      STATE.xp += 20;
    }
  }
  // Update watchlist status
  const wl = STATE.watchlist.find(m => m.id === movieId);
  if (wl) wl.status = 'watched';
  saveState();
  toast('Marked as Watched ✓', 'success');
}

function toggleWatchlist(movieId) {
  if (isInWatchlist(movieId)) removeFromWatchlist(movieId);
  else addToWatchlist(movieId);
}

function refreshWLButtons(movieId) {
  document.querySelectorAll(`[data-wl-id="${movieId}"]`).forEach(btn => {
    const inWL = isInWatchlist(movieId);
    btn.textContent = inWL ? '✓ Watchlist' : '+ Watchlist';
    btn.classList.toggle('btn-secondary', !inWL);
    btn.classList.toggle('btn-ghost', inWL);
  });
  document.querySelectorAll(`[data-wl-icon="${movieId}"]`).forEach(el => {
    el.textContent = isInWatchlist(movieId) ? '🔖' : '＋';
    el.classList.toggle('saved', isInWatchlist(movieId));
  });
}

/* ── Toast ──────────────────────────────────────────────────── */
function toast(msg, type = 'default') {
  const container = document.getElementById('toast-container') || (() => {
    const el = document.createElement('div');
    el.id = 'toast-container';
    document.body.appendChild(el);
    return el;
  })();

  const icons = { success: '✅', error: '❌', default: '🎬' };
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<span class="toast-icon">${icons[type] || icons.default}</span><span>${msg}</span>`;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

/* ── Movie Card Builder ─────────────────────────────────────── */
function buildMovieCard(movie, opts = {}) {
  const inWL = isInWatchlist(movie.id);
  const watched = isWatched(movie.id);
  const badgeHtml = movie.badge
    ? `<span class="card-badge ${movie.badge}">${movie.badge === 'top-rated' ? 'Top Rated' : movie.badge === 'new' ? 'New' : 'Popular'}</span>`
    : '';
  const ratingHtml = movie.rating
    ? `<span class="card-rating"><span class="star">★</span>${movie.rating}</span>`
    : `<span class="muted" style="font-size:.72rem">Upcoming</span>`;
  const releaseDateHtml = movie.releaseDate
    ? `<div class="release-ribbon">${movie.releaseDate}</div>` : '';

  const card = document.createElement('div');
  card.className = 'movie-card';
  card.dataset.movieId = movie.id;
  card.innerHTML = `
    <div class="card-poster">
      <img src="${movie.poster}" alt="${movie.title}" loading="lazy" onerror="this.style.background='var(--bg-hover)';this.style.display='none'">
      ${badgeHtml}
      <div class="wl-indicator ${inWL ? 'saved' : ''}" data-wl-icon="${movie.id}" title="${inWL ? 'In Watchlist' : 'Add to Watchlist'}">${inWL ? '🔖' : '＋'}</div>
      <div class="card-overlay">
        <div class="card-overlay-btn">
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); toggleWatchlist(${movie.id})" data-wl-id="${movie.id}">${inWL ? '✓ Watchlist' : '+ Watchlist'}</button>
          ${movie.rating ? `<button class="btn btn-secondary btn-sm" onclick="event.stopPropagation(); window.location='movie-details.html?id=${movie.id}'">Details</button>` : ''}
        </div>
      </div>
      ${releaseDateHtml}
    </div>
    <div class="card-info">
      <div class="card-title" title="${movie.title}">${movie.title}</div>
      <div class="card-meta">
        <span>${movie.year}</span>
        ${ratingHtml}
      </div>
      ${watched ? '<span class="status-badge watched">✓ Watched</span>' : ''}
    </div>
  `;

  // wl-icon click
  card.querySelector('.wl-indicator').addEventListener('click', e => {
    e.stopPropagation();
    toggleWatchlist(movie.id);
  });

  // card click → details
  card.addEventListener('click', () => {
    window.location.href = `movie-details.html?id=${movie.id}`;
  });

  return card;
}

/* ── Sidebar Active State ───────────────────────────────────── */
function highlightSidebarLink() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.sidebar-nav a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === page);
  });
}

/* ── Filter Logic ───────────────────────────────────────────── */
function filterMovies(movies, { genre, year, search, sortBy } = {}) {
  let list = [...movies];
  if (genre && genre !== 'all')   list = list.filter(m => m.genres.includes(genre));
  if (year  && year  !== 'all')   list = list.filter(m => m.year === parseInt(year));
  if (search) {
    const q = search.toLowerCase();
    list = list.filter(m => m.title.toLowerCase().includes(q));
  }
  if (sortBy === 'rating')  list.sort((a,b) => b.rating - a.rating);
  if (sortBy === 'year')    list.sort((a,b) => b.year - a.year);
  if (sortBy === 'title')   list.sort((a,b) => a.title.localeCompare(b.title));
  return list;
}

/* ── Star Rating Component ──────────────────────────────────── */
function buildStarRating(container, { onRate } = {}) {
  let selected = 0;
  container.innerHTML = '';
  for (let i = 1; i <= 5; i++) {
    const s = document.createElement('span');
    s.className = 'star';
    s.textContent = '★';
    s.dataset.v = i;
    s.addEventListener('mouseenter', () => {
      container.querySelectorAll('.star').forEach((st, idx) => {
        st.classList.toggle('hover', idx < i);
      });
    });
    s.addEventListener('mouseleave', () => {
      container.querySelectorAll('.star').forEach((st, idx) => {
        st.classList.remove('hover');
        st.classList.toggle('filled', idx < selected);
      });
    });
    s.addEventListener('click', () => {
      selected = i;
      container.querySelectorAll('.star').forEach((st, idx) => {
        st.classList.toggle('filled', idx < i);
      });
      if (onRate) onRate(i);
    });
    container.appendChild(s);
  }
  return { getValue: () => selected };
}

/* ── Page-specific init functions ───────────────────────────── */

// HOME PAGE
function initHome() {
  const topRatedGrid = document.getElementById('top-rated-grid');
  const upcomingRow  = document.getElementById('upcoming-row');
  const trendingGrid = document.getElementById('trending-grid');

  if (topRatedGrid) {
    const top = filterMovies(MOVIES, { sortBy: 'rating' }).slice(0, 6);
    top.forEach(m => topRatedGrid.appendChild(buildMovieCard(m)));
  }

  if (trendingGrid) {
    const trending = MOVIES.filter(m => m.badge === 'popular' || m.badge === 'new').slice(0, 6);
    trending.forEach(m => trendingGrid.appendChild(buildMovieCard(m)));
  }

  if (upcomingRow) {
    UPCOMING.forEach(m => upcomingRow.appendChild(buildMovieCard(m)));
  }
}

// DISCOVER PAGE
function initDiscover() {
  const grid        = document.getElementById('discover-grid');
  const searchInput = document.getElementById('discover-search');
  const genreFilter = document.getElementById('genre-filter');
  const yearFilter  = document.getElementById('year-filter');
  const sortFilter  = document.getElementById('sort-filter');
  const chips       = document.querySelectorAll('.filter-chip');

  let filters = { genre: 'all', year: 'all', search: '', sortBy: 'rating' };

  function renderGrid() {
    grid.innerHTML = '';
    const results = filterMovies(MOVIES, filters);
    if (results.length === 0) {
      grid.innerHTML = '<div class="empty-state"><div class="empty-icon">🎬</div><h3>No movies found</h3><p>Try adjusting your filters.</p></div>';
      return;
    }
    results.forEach(m => grid.appendChild(buildMovieCard(m)));
  }

  if (searchInput) {
    searchInput.addEventListener('input', e => { filters.search = e.target.value; trackEvent('movie_search', { query: e.target.value }); renderGrid(); });
  }
  if (genreFilter) {
    genreFilter.addEventListener('change', e => { filters.genre = e.target.value; trackEvent('genre_filter_used', { genre: e.target.value }); renderGrid(); });
  }
  if (yearFilter) {
    yearFilter.addEventListener('change', e => { filters.year = e.target.value; renderGrid(); });
  }
  if (sortFilter) {
    sortFilter.addEventListener('change', e => { filters.sortBy = e.target.value; renderGrid(); });
  }
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      filters.genre = chip.dataset.genre;
      if (genreFilter) genreFilter.value = filters.genre;
      renderGrid();
    });
  });

  renderGrid();
}

// MOVIE DETAILS PAGE
function initMovieDetail() {
  const params  = new URLSearchParams(window.location.search);
  const movieId = parseInt(params.get('id')) || 8;
  const movie   = MOVIES.find(m => m.id === movieId) || UPCOMING.find(m => m.id === movieId) || MOVIES[7];
  trackEvent('movie_viewed', { movie_id: movie.id, movie_title: movie.title, year: movie.year });
  const details = getMovieDetails(movie);

  // Hero backdrop
  const backdrop = document.getElementById('detail-backdrop');
  if (backdrop) backdrop.style.backgroundImage = `url(${details.backdrop || movie.poster})`;

  // Fill details
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt('detail-title',    movie.title);
  setTxt('detail-year',     movie.year);
  setTxt('detail-duration', details.duration || '2h 0m');
  setTxt('detail-director', details.director || 'Unknown');
  setTxt('detail-desc',     details.description || 'No description available.');

  const ratingEl = document.getElementById('detail-rating');
  if (ratingEl) {
    ratingEl.textContent = movie.rating ? `★ ${movie.rating}` : '★ Coming Soon';
  }

  const genresEl = document.getElementById('detail-genres');
  if (genresEl) genresEl.innerHTML = movie.genres.map(g => `<span class="genre-tag">${g}</span>`).join('');

  const posterEl = document.getElementById('detail-poster');
  if (posterEl) { const img = posterEl.querySelector('img'); if (img) img.src = movie.poster; }

  // WL button
  const wlBtn = document.getElementById('wl-btn');
  if (wlBtn) {
    wlBtn.dataset.wlId = movie.id;
    wlBtn.textContent = isInWatchlist(movie.id) ? '✓ Watchlist' : '+ Watchlist';
    wlBtn.addEventListener('click', () => {
      toggleWatchlist(movie.id);
      wlBtn.textContent = isInWatchlist(movie.id) ? '✓ Watchlist' : '+ Watchlist';
    });
  }

  // Watch button
  const watchBtn = document.getElementById('watch-btn');
  if (watchBtn) {
    watchBtn.addEventListener('click', () => {
      markWatched(movie.id);
      watchBtn.textContent = '✓ Watched';
      watchBtn.classList.add('btn-ghost');
    });
  }

  // Cast
  const castGrid = document.getElementById('cast-grid');
  if (castGrid && details.cast) {
    castGrid.innerHTML = '';
    details.cast.forEach(c => {
      const card = document.createElement('div');
      card.className = 'cast-card';
      card.innerHTML = `
        <div class="cast-avatar"><div style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-weight:700;font-size:.9rem;background:linear-gradient(135deg,var(--purple),var(--blue))">${c.initials}</div></div>
        <div class="cast-name">${c.name}</div>
        <div class="cast-role">${c.role}</div>
      `;
      castGrid.appendChild(card);
    });
  }

  // Similar movies
  const similarGrid = document.getElementById('similar-grid');
  if (similarGrid) {
    similarGrid.innerHTML = '';
    const similar = MOVIES.filter(m => m.id !== movie.id && m.genres.some(g => movie.genres.includes(g))).slice(0,4);
    similar.forEach(m => similarGrid.appendChild(buildMovieCard(m)));
  }

  // Reviews on this page
  loadReviewsForMovie(movie.id, movie.title);

  // Review form
  const reviewForm = document.getElementById('review-form');
  if (reviewForm) initReviewForm(movie.id, movie.title);
}

// WATCHLIST PAGE
function initWatchlist() {
  const grid    = document.getElementById('watchlist-grid');
  const emptyEl = document.getElementById('watchlist-empty');
  const countEl = document.getElementById('wl-count');
  const filterBtns = document.querySelectorAll('[data-wl-filter]');
  let activeFilter = 'all';

  function renderWatchlist() {
    if (!grid) return;
    grid.innerHTML = '';
    let list = [...STATE.watchlist];
    if (activeFilter !== 'all') list = list.filter(m => m.status === activeFilter);

    if (countEl) countEl.textContent = STATE.watchlist.length;
    if (list.length === 0) {
      grid.style.display = 'none';
      if (emptyEl) emptyEl.classList.remove('hidden');
    } else {
      grid.style.display = '';
      if (emptyEl) emptyEl.classList.add('hidden');
      list.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.style.cssText = 'display:flex;flex-direction:row;height:auto;min-height:110px;margin-bottom:12px;';
        card.innerHTML = `
          <div class="card-poster" style="width:80px;flex-shrink:0;aspect-ratio:unset;height:auto;min-height:120px;">
            <img src="${movie.poster}" alt="${movie.title}" style="width:100%;height:100%;object-fit:cover;">
          </div>
          <div class="card-info" style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:4px;">
            <div class="card-title" style="white-space:normal;">${movie.title}</div>
            <div class="card-meta"><span>${movie.year}</span><span class="card-rating"><span class="star">★</span>${movie.rating || 'N/A'}</span></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center;">
              <span class="status-badge ${movie.status === 'watched' ? 'watched' : movie.status === 'watching' ? 'watching' : 'to-watch'}">${movie.status === 'watched' ? '✓ Watched' : movie.status === 'watching' ? '▶ Watching' : '○ To Watch'}</span>
              <button class="btn btn-sm btn-danger" onclick="removeFromWatchlist(${movie.id});initWatchlist();" style="margin-left:auto;">Remove</button>
              ${movie.status !== 'watched' ? `<button class="btn btn-sm btn-secondary" onclick="markWatched(${movie.id});initWatchlist();">Mark Watched</button>` : ''}
            </div>
          </div>
        `;
        card.addEventListener('click', e => {
          if (!e.target.closest('button')) window.location.href = `movie-details.html?id=${movie.id}`;
        });
        grid.appendChild(card);
      });
    }
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.wlFilter;
      renderWatchlist();
    });
  });

  renderWatchlist();
}

// WATCHED PAGE
function initWatched() {
  const grid = document.getElementById('watched-grid');
  const empty = document.getElementById('watched-empty');
  if (!grid) return;
  if (STATE.watched.length === 0) {
    if (empty) empty.classList.remove('hidden');
    return;
  }
  STATE.watched.forEach(m => grid.appendChild(buildMovieCard(m)));
}

// REVIEWS PAGE
function initReviewsPage() {
  renderAllReviews();
  initReviewForm(null, null);
}

function loadReviewsForMovie(movieId, movieTitle) {
  const container = document.getElementById('reviews-container');
  if (!container) return;
  const reviews = STATE.reviews.filter(r => r.movieId === movieId);
  container.innerHTML = '';
  if (reviews.length === 0) {
    container.innerHTML = '<p class="muted" style="font-size:.85rem;">No reviews yet. Be the first!</p>';
    return;
  }
  reviews.forEach(r => container.appendChild(buildReviewCard(r)));
}

function renderAllReviews() {
  const container = document.getElementById('all-reviews');
  if (!container) return;
  // Seed with some default reviews if empty
  const reviews = STATE.reviews.length > 0 ? STATE.reviews : DEFAULT_REVIEWS;
  container.innerHTML = '';
  reviews.forEach(r => container.appendChild(buildReviewCard(r)));
}

const DEFAULT_REVIEWS = [
  { id: 1, username: "CinemaFan42", initials: "CF", movieId: 8, movieTitle: "Interstellar", rating: 5, text: "A masterpiece of science fiction. The score, the visuals, the performances — all combine to create something truly special. Hans Zimmer's music hits different when you're watching Cooper say goodbye.", tags: ["Sci-Fi", "Epic", "Must-Watch"], date: "2024-11-14" },
  { id: 2, username: "FilmNerd",    initials: "FN", movieId: 10, movieTitle: "Spirited Away", rating: 5, text: "The animation is timeless, the storytelling is music — pure Miyazaki magic. One of those films that reminds you why you fell in love with cinema in the first place.", tags: ["Animation", "Fantasy", "Classic"], date: "2024-10-22" },
  { id: 3, username: "MovieBuff",   initials: "MB", movieId: 9, movieTitle: "Parasite", rating: 4, text: "Bong Joon-ho delivers a razor-sharp class commentary wrapped in a thriller package. The tonal shifts are audacious and the screenplay is immaculate.", tags: ["Thriller", "Drama"], date: "2024-09-05" },
  { id: 4, username: "NightOwl",    initials: "NO", movieId: 7, movieTitle: "Inception", rating: 4, text: "Visually stunning with a genuinely mind-bending plot. The practical effects still hold up and the ensemble cast is pitch-perfect.", tags: ["Sci-Fi", "Thriller", "Mind-Bending"], date: "2024-08-30" },
];

function buildReviewCard(r) {
  const card = document.createElement('div');
  card.className = 'review-card';
  const stars = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
  const tagsHtml = (r.tags || []).map(t => `<span class="review-tag">${t}</span>`).join('');
  card.innerHTML = `
    <div class="review-header">
      <div class="reviewer-info">
        <div class="reviewer-avatar">${r.initials || r.username[0].toUpperCase()}</div>
        <div>
          <div class="reviewer-name">${r.username}</div>
          <div class="reviewer-date">${r.date || 'Recently'} • ${r.movieTitle || ''}</div>
        </div>
      </div>
      <div class="review-stars">${stars.split('').map((s,i) => `<span class="star" style="color:${i < r.rating ? 'var(--gold)' : 'var(--border)'}">${s}</span>`).join('')}</div>
    </div>
    <p class="review-text">${r.text}</p>
    ${tagsHtml ? `<div class="review-tags">${tagsHtml}</div>` : ''}
  `;
  return card;
}

function initReviewForm(movieId, movieTitle) {
  const form    = document.getElementById('review-form');
  const starCon = document.getElementById('star-input');
  const submit  = document.getElementById('submit-review');
  if (!form || !starCon) return;

  let selectedRating = 0;
  const starRater = buildStarRating(starCon, { onRate: v => selectedRating = v });

  // Movie selector on reviews page
  const movieSelect = document.getElementById('review-movie-select');
  let targetMovieId    = movieId;
  let targetMovieTitle = movieTitle;
  if (movieSelect) {
    MOVIES.forEach(m => {
      const opt = document.createElement('option');
      opt.value = m.id; opt.textContent = m.title;
      movieSelect.appendChild(opt);
    });
    movieSelect.addEventListener('change', () => {
      const m = MOVIES.find(m => m.id === parseInt(movieSelect.value));
      if (m) { targetMovieId = m.id; targetMovieTitle = m.title; }
    });
  }

  if (submit) {
    submit.addEventListener('click', () => {
      const textEl = document.getElementById('review-text');
      const nameEl = document.getElementById('reviewer-name');
      const tagsEl = document.getElementById('review-tags-input');
      if (!textEl || textEl.value.trim().length < 10) { toast('Write at least 10 characters', 'error'); return; }
      if (selectedRating === 0) { toast('Please select a star rating', 'error'); return; }

      const review = {
        id:          Date.now(),
        username:    nameEl?.value.trim() || 'Anonymous',
        initials:    (nameEl?.value.trim() || 'A')[0].toUpperCase(),
        movieId:     targetMovieId,
        movieTitle:  targetMovieTitle,
        rating:      selectedRating,
        text:        textEl.value.trim(),
        tags:        tagsEl ? tagsEl.value.split(',').map(t => t.trim()).filter(Boolean) : [],
        date:        new Date().toLocaleDateString('en-US', { year:'numeric', month:'short', day:'numeric' }),
      };

      STATE.reviews.unshift(review);
      trackEvent('review_submitted', { movie_id: review.movieId, movie_title: review.movieTitle, rating: review.rating });
      STATE.xp += 30;
      saveState();
      toast('Review posted! Thanks 🎬', 'success');

      // Reset form
      textEl.value = '';
      if (nameEl) nameEl.value = '';
      if (tagsEl) tagsEl.value = '';
      selectedRating = 0;
      starCon.querySelectorAll('.star').forEach(s => s.classList.remove('filled'));

      // Re-render
      if (targetMovieId) loadReviewsForMovie(targetMovieId, targetMovieTitle);
      renderAllReviews();
    });
  }
}

// PROFILE PAGE
function initProfile() {
  trackEvent('profile_viewed');
  const el = id => document.getElementById(id);
  if (el('stat-movies'))   el('stat-movies').textContent   = STATE.watched.length || 212;
  if (el('stat-watchlist'))el('stat-watchlist').textContent = STATE.watchlist.length || 34;
  if (el('stat-reviews'))  el('stat-reviews').textContent  = STATE.reviews.length || 8;
  if (el('stat-xp'))       el('stat-xp').textContent       = STATE.xp;

  const xpFill = document.getElementById('xp-fill');
  if (xpFill) xpFill.style.width = `${Math.min((STATE.xp / 2000) * 100, 100)}%`;

  const sidebarXpFill = document.getElementById('sidebar-xp-fill');
  if (sidebarXpFill) sidebarXpFill.style.width = `${Math.min((STATE.xp / 2000) * 100, 100)}%`;
}

/* ── DOMContentLoaded ───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  highlightSidebarLink();

  // XP sidebar fill
  const sxp = document.getElementById('sidebar-xp-fill');
  if (sxp) sxp.style.width = `${Math.min((STATE.xp / 2000) * 100, 100)}%`;

  // Tab buttons (generic)
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.tabGroup || 'default';
      document.querySelectorAll(`[data-tab-group="${group}"]`).forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.tab;
      document.querySelectorAll(`[data-tab-content]`).forEach(panel => {
        panel.classList.toggle('hidden', panel.dataset.tabContent !== target);
      });
    });
  });

  // Page detection
  const page = window.location.pathname.split('/').pop() || 'index.html';
  if (page === 'index.html' || page === '')  initHome();
  if (page === 'discover.html')              initDiscover();
  if (page === 'movie-details.html')         initMovieDetail();
  if (page === 'watchlist.html')             initWatchlist();
  if (page === 'watched.html')               initWatched();
  if (page === 'reviews.html')               initReviewsPage();
  if (page === 'profile.html')               initProfile();
});
