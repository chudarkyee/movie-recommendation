const genre = document.querySelector("#genre");
const searchInput = document.querySelector("#movie-search");
const films = document.querySelector("#films");
const count = document.querySelector("#count");
const randomRecommendButton = document.querySelector("#random-recommend");

const historyList = document.querySelector("#search-suggestions");
let searchSuggestionsOpen = false;
const SEARCH_HISTORY_KEY = "today-cinema-search-history";
const MAX_SEARCH_HISTORY = 5;

const genreCategories = ["액션","로맨스","SF","전쟁","공포/스릴러","코미디","애니메이션","역사","다큐멘터리","범죄","미스터리"];

// 모든 장르는 기본 옵션으로 유지하고 한글 → 영문 → 숫자 순으로 정렬합니다.
const genreCollator = new Intl.Collator("ko-KR", { numeric: true, sensitivity: "base" });
function genreSortGroup(name) {
  if (/^[가-힣ㄱ-ㅎㅏ-ㅣ]/u.test(name)) return 0;
  if (/^[A-Za-z]/.test(name)) return 1;
  if (/^[0-9]/.test(name)) return 2;
  return 3;
}
const sortedGenres = [...new Set([...genreCategories, ...movies.flatMap(movie => movie.genres || [movie.genre])])]
  .filter(name => typeof name === "string" && name.trim())
  .sort((a, b) => genreSortGroup(a) - genreSortGroup(b) || genreCollator.compare(a, b));

for (const name of sortedGenres) {
  genre.add(new Option(name, name));
}

function getSearchHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(SEARCH_HISTORY_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(item => typeof item === "string").slice(0, MAX_SEARCH_HISTORY) : [];
  } catch {
    return [];
  }
}

function saveSearchHistory(query) {
  const cleanedQuery = query.trim();
  if (!cleanedQuery) return;
  const history = [cleanedQuery, ...getSearchHistory().filter(item => item !== cleanedQuery)]
    .slice(0, MAX_SEARCH_HISTORY);
  try {
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(history));
  } catch {
    // 브라우저 저장이 차단된 경우에도 검색 자체는 계속 작동합니다.
  }
  renderSearchHistory();
}

function renderSearchHistory() {
  const history = getSearchHistory();
  const query = searchInput.value.trim().toLocaleLowerCase("ko-KR");
  const matches = query
    ? history.filter(item => item.toLocaleLowerCase("ko-KR").includes(query))
    : history;
  historyList.replaceChildren();
  historyList.hidden = !searchSuggestionsOpen;
  searchInput.setAttribute("aria-expanded", String(searchSuggestionsOpen));

  if (history.length === 0) {
    const empty = document.createElement("p");
    empty.className = "suggestion-empty";
    empty.textContent = "검색 기록이 여기에 표시됩니다.";
    historyList.append(empty);
    return;
  }

  if (matches.length === 0) {
    const empty = document.createElement("p");
    empty.className = "suggestion-empty";
    empty.textContent = "일치하는 최근 검색어가 없습니다.";
    historyList.append(empty);
  } else {
    for (const item of matches) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "history-suggestion";
      button.innerHTML = '<span class="suggestion-clock" aria-hidden="true">↻</span>';
      const text = document.createElement("span");
      text.className = "suggestion-text";
      text.textContent = item;
      button.append(text);
      button.addEventListener("mousedown", event => event.preventDefault());
      button.addEventListener("click", () => {
        searchInput.value = item;
        searchSuggestionsOpen = false;
        renderSearchHistory();
        renderFilms();
        searchInput.focus();
      });
      historyList.append(button);
    }
  }

  const footer = document.createElement("div");
  footer.className = "suggestion-footer";
  const clearButton = document.createElement("button");
  clearButton.type = "button";
  clearButton.className = "clear-history-button";
  clearButton.textContent = "검색 기록 지우기";
  clearButton.addEventListener("mousedown", event => event.preventDefault());
  clearButton.addEventListener("click", () => {
    try {
      localStorage.removeItem(SEARCH_HISTORY_KEY);
    } catch {
      // 저장소를 사용할 수 없는 경우에도 UI 기록은 새로 그립니다.
    }
    renderSearchHistory();
  });
  footer.append(clearButton);
  historyList.append(footer);
}

// 영화 포스터를 눌렀을 때 열리는 공통 정보 창
const movieModal = document.querySelector("#movie-modal");
const movieModalTitle = document.querySelector("#movie-modal-title");
const movieModalPoster = document.querySelector("#movie-modal-poster");
const movieModalContent = document.querySelector("#movie-modal-content");
const closeMovieModalButton = document.querySelector("#close-movie-modal");
let lastPosterTrigger = null;

function addModalSection(labelText, headingText, bodyText, className) {
  const section = document.createElement("section");
  section.className = "modal-info-section " + className;
  const label = document.createElement("p");
  label.className = "modal-section-label";
  label.textContent = labelText;
  const heading = document.createElement("h3");
  heading.textContent = headingText;
  const body = document.createElement("p");
  body.className = "modal-section-copy";
  body.textContent = bodyText || "내용을 준비하고 있습니다.";
  section.append(label, heading, body);
  return section;
}

function openMovieModal(movie, trigger) {
  lastPosterTrigger = trigger;
  movieModalTitle.textContent = movie.title;
  movieModalPoster.onerror = () => { movieModalPoster.onerror = null; movieModalPoster.src = pendingPoster; };
  movieModalPoster.src = movie.poster || pendingPoster;
  movieModalPoster.alt = movie.title + " 영화 포스터";
  movieModalPoster.hidden = !movie.poster;
  movieModalContent.replaceChildren();

  const genreNames = Array.isArray(movie.genres) ? movie.genres : (movie.genre ? [movie.genre] : []);
  const meta = document.createElement("div");
  meta.className = "modal-movie-meta";
  for (const genreName of genreNames) {
    const chip = document.createElement("span");
    chip.className = "modal-genre-chip";
    chip.textContent = genreName;
    meta.append(chip);
  }

  const ratingRow = document.createElement("div");
  ratingRow.className = "modal-rating-row";
  const ratingLabel = document.createElement("span");
  ratingLabel.className = "modal-rating-label";
  const hasRating = Number.isFinite(movie.imdbRating) && movie.imdbRating >= 0 && movie.imdbRating <= 10;
  ratingLabel.textContent = hasRating ? "IMDb 평점" : "IMDb 평점 준비 중";
  const stars = document.createElement("span");
  stars.className = "imdb-stars modal-imdb-stars";
  const roundedRating = Math.round((movie.imdbRating / 2) * 2) / 2;
  const fullStars = Math.floor(roundedRating);
  const halfStar = roundedRating % 1 !== 0;
  for (let i = 0; i < 5; i++) {
    const star = document.createElement("span");
    star.textContent = i < fullStars || (i === fullStars && halfStar) ? "★" : "☆";
    if (i === fullStars && halfStar) star.className = "half-star";
    else if (i >= fullStars + (halfStar ? 1 : 0)) star.className = "empty-star";
    star.setAttribute("aria-hidden", "true");
    stars.append(star);
  }
  stars.setAttribute("aria-label", "IMDb 평점 별 " + roundedRating.toFixed(1) + " / 5");
  ratingRow.append(ratingLabel);
  if (hasRating) ratingRow.append(stars);

  const recommendation = addModalSection("WHY THIS FILM", "이 영화를 추천하는 이유", movie.recommendationReason, "modal-recommendation");
  const story = addModalSection("THE STORY", "어떤 이야기인가요?", movie.summary, "modal-story");
  const facts = document.createElement("div");
  facts.className = "modal-film-facts";
  const factItems = [
    ["개봉 연도", movie.releaseYear ? movie.releaseYear + "년" : "정보 없음"],
    [movie.releaseDateLabel || "국내 개봉일", movie.releaseDate || "정보 없음"],
    ["러닝타임", movie.runtime ? movie.runtime + "분" : "정보 없음"],
    ["감독", movie.director || "정보 없음"],
    ["주요 출연진", Array.isArray(movie.cast) ? movie.cast.join(" · ") : "정보 없음"]
  ];
  if (Array.isArray(movie.koreanCast) && movie.koreanCast.length) {
    factItems.push(["한국어 더빙", movie.koreanCast.join(" · ")]);
  }
  for (const [labelText, valueText] of factItems) {
    const row = document.createElement("div");
    row.className = "modal-film-fact";
    const label = document.createElement("span");
    label.className = "modal-film-fact-label";
    label.textContent = labelText;
    const value = document.createElement("span");
    value.className = "modal-film-fact-value";
    value.textContent = valueText;
    row.append(label, value);
    facts.append(row);
  }
  const footer = document.createElement("div");
  footer.className = "modal-editorial-footer";
  footer.textContent = "오늘의 영화관  ·  한 편의 영화, 하나의 기록";

  movieModalContent.append(meta, ratingRow, facts, recommendation, story, footer);
  movieModal.hidden = false;
  document.body.classList.add("movie-modal-open");
  closeMovieModalButton.focus();
}

function closeMovieModal() {
  movieModal.hidden = true;
  document.body.classList.remove("movie-modal-open");
  if (lastPosterTrigger && lastPosterTrigger.isConnected) lastPosterTrigger.focus();
}

closeMovieModalButton.addEventListener("click", closeMovieModal);
movieModal.addEventListener("click", event => {
  if (event.target === movieModal) closeMovieModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !movieModal.hidden) closeMovieModal();
});

const FAVORITES_KEY = "today-cinema-favorites";
const favoritesButton = document.querySelector("#favorites-toggle");
const favoritesPanel = document.querySelector("#favorites-panel");
const favoritesList = document.querySelector("#favorites-list");
const favoritesCount = document.querySelector("#favorites-count");
const closeFavoritesButton = document.querySelector("#close-favorites");

function getFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(title => typeof title === "string") : [];
  } catch {
    return [];
  }
}

function saveFavorites(favorites) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch {
    // 브라우저 저장이 불가능해도 현재 페이지 기능은 계속 작동합니다.
  }
}

function toggleFavorite(movie) {
  const favorites = getFavorites();
  const isSaved = favorites.includes(movie.title);
  const updated = isSaved
    ? favorites.filter(title => title !== movie.title)
    : [movie.title, ...favorites];
  saveFavorites(updated);
  renderFavorites();
  renderFilms();
}

function renderFavorites() {
  const favorites = getFavorites();
  favoritesCount.textContent = String(favorites.length);
  favoritesList.replaceChildren();

  if (favorites.length === 0) {
    const empty = document.createElement("p");
    empty.className = "favorites-empty";
    empty.textContent = "아직 찜한 영화가 없습니다. 영화 카드의 + 버튼을 눌러 담아보세요.";
    favoritesList.append(empty);
    return;
  }

  for (const titleText of favorites) {
    const movie = movies.find(item => item.title === titleText);
    if (!movie) continue;
    const row = document.createElement("div");
    row.className = "favorite-item";
    const title = document.createElement("button");
    title.type = "button";
    title.className = "favorite-title";
    title.textContent = movie.title;
    title.setAttribute("aria-label", movie.title + " 상세정보 보기");
    title.addEventListener("click", () => openMovieModal(movie, title));
    const genreText = document.createElement("small");
    genreText.textContent = (Array.isArray(movie.genres) ? movie.genres : [movie.genre]).filter(Boolean).join(" · ") || "장르 미등록";
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "favorite-remove";
    remove.textContent = "삭제";
    remove.setAttribute("aria-label", movie.title + " 찜 목록에서 삭제");
    remove.addEventListener("click", () => toggleFavorite(movie));
    row.append(title, genreText, remove);
    favoritesList.append(row);
  }
}

function openFavorites() {
  favoritesPanel.hidden = false;
  favoritesButton.setAttribute("aria-expanded", "true");
  renderFavorites();
}

function closeFavorites() {
  favoritesPanel.hidden = true;
  favoritesButton.setAttribute("aria-expanded", "false");
}

favoritesButton.addEventListener("click", () => {
  if (favoritesPanel.hidden) openFavorites();
  else closeFavorites();
});
closeFavoritesButton.addEventListener("click", closeFavorites);

function renderFilms() {
  const selected = searchMovies(searchInput.value, genre.value);
  films.replaceChildren();
  count.textContent = selected.length + "편";

  if (selected.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-message";
    emptyMessage.textContent = genre.value && !movies.some(movie => (movie.genres || [movie.genre]).includes(genre.value))
      ? "아직 " + genre.value + " 장르에 등록된 영화가 없습니다."
      : "검색 결과가 없습니다. 다른 제목이나 키워드를 입력해 보세요.";
    films.append(emptyMessage);
    return;
  }

  for (const movie of selected) {
    const card = document.createElement("article");
    const category = document.createElement("small");
    category.textContent = (Array.isArray(movie.genres) ? movie.genres : [movie.genre]).filter(Boolean).join(" · ");
    const title = document.createElement("h2");
    title.textContent = movie.title;
    const hasRating = Number.isFinite(movie.imdbRating) && movie.imdbRating >= 0 && movie.imdbRating <= 10;
    const rating = document.createElement(hasRating && movie.imdbId ? "a" : "span");
    rating.className = "imdb-rating";
    if (hasRating && movie.imdbId) {
      rating.href = "https://www.imdb.com/title/" + movie.imdbId + "/";
      rating.target = "_blank";
      rating.rel = "noopener noreferrer";
    }
    const stars = document.createElement("span");
    stars.className = "imdb-stars";
    const ratingOutOfFive = Math.round((movie.imdbRating / 2) * 2) / 2;
    const fullStars = Math.floor(ratingOutOfFive);
    const hasHalfStar = ratingOutOfFive % 1 !== 0;
    stars.replaceChildren();
    for (let i = 0; i < 5; i++) {
      const star = document.createElement("span");
      if (i < fullStars) {
        star.textContent = "★";
      } else if (i === fullStars && hasHalfStar) {
        star.textContent = "★";
        star.className = "half-star";
      } else {
        star.textContent = "☆";
        star.className = "empty-star";
      }
      star.setAttribute("aria-hidden", "true");
      stars.append(star);
    }
    stars.setAttribute("aria-label", "IMDb 평점 " + ratingOutOfFive.toFixed(1) + "점, 5점 만점");
    if (hasRating) rating.append(stars);
    else rating.textContent = "평점 준비 중";
    const summary = document.createElement("p");
    summary.textContent = movie.summary;
    const heading = document.createElement("div");
    heading.className = "movie-heading";

    if (movie.poster) {
      const frame = document.createElement("div");
      frame.className = "poster-frame";
      const posterButton = document.createElement("button");
      posterButton.type = "button";
      posterButton.className = "poster-open-button";
      posterButton.setAttribute("aria-label", movie.title + " 영화 정보 열기");
      const poster = document.createElement("img");
      poster.className = "movie-poster";
      poster.src = movie.poster;
      poster.alt = movie.title + " 영화 포스터";
      poster.width = 100;
      poster.height = 150;
      poster.loading = "lazy";
      poster.referrerPolicy = "no-referrer";
      poster.addEventListener("error", () => {
        poster.src = pendingPoster;
      }, { once: true });
      posterButton.append(poster);
      posterButton.addEventListener("click", () => openMovieModal(movie, posterButton));
      frame.append(posterButton);
      heading.append(frame);
    }

    const headingText = document.createElement("div");
    headingText.className = "movie-heading-text";
    headingText.append(category, title, rating);
    heading.append(headingText);
    card.append(heading, summary);

    const actions = document.createElement("div");
    actions.className = "movie-actions";

    if (movie.streaming) {
      const watch = document.createElement("a");
      watch.className = "watch-button";
      watch.style.borderRadius = "12px";
      watch.classList.add(({ "Netflix": "netflix", "Disney+": "disney", "TVING": "tving", "Watcha": "watcha" })[movie.streaming.platform] || "ott");
      watch.href = movie.streaming.url;
      watch.target = "_blank";
      watch.rel = "noopener noreferrer";
      watch.textContent = movie.streaming.platform === "OTT" ? "OTT 확인 ↗" : movie.streaming.platform + "에서 보기 ↗";
      watch.setAttribute("aria-label", movie.title + " — " + (movie.streaming.platform === "OTT" ? "시청 가능 OTT 확인" : movie.streaming.platform + "에서 보기") + " (새 탭)");
      actions.append(watch);
    }

    const favoriteButton = document.createElement("button");
    const isFavorite = getFavorites().includes(movie.title);
    favoriteButton.type = "button";
    favoriteButton.className = "favorite-add" + (isFavorite ? " is-favorite" : "");
    favoriteButton.style.borderRadius = "12px";
    favoriteButton.textContent = isFavorite ? "✓ 찜함" : "+ 찜하기";
    favoriteButton.setAttribute("aria-pressed", String(isFavorite));
    favoriteButton.setAttribute("aria-label", movie.title + (isFavorite ? " 찜 해제" : " 찜하기"));
    favoriteButton.addEventListener("click", () => toggleFavorite(movie));
    actions.append(favoriteButton);
    card.append(actions);

    films.append(card);
  }
}

// 장르를 순서대로 이동하며, 처음과 끝을 연결합니다.
function moveGenre(direction) {
  const choices = Array.from(genre.options).map(option => option.value);
  if (!choices.length) return;
  const current = choices.indexOf(genre.value);
  const next = current < 0
    ? (direction > 0 ? 0 : choices.length - 1)
    : (current + direction + choices.length) % choices.length;
  genre.value = choices[next];
  renderFilms();
}

document.querySelector("#genre-prev")?.addEventListener("click", () => moveGenre(-1));
document.querySelector("#genre-next")?.addEventListener("click", () => moveGenre(1));
genre.addEventListener("change", renderFilms);
// 버튼을 누르면 영화 3편을 별도의 추천 팝업으로 표시합니다.
const recommendationModal = document.querySelector("#recommendation-modal");
const recommendationCards = document.querySelector("#recommendation-cards");
const closeRecommendationButton = document.querySelector("#close-recommendation-modal");
let recommendationTrigger = null;

function closeRecommendationModal() {
  recommendationModal.hidden = true;
  document.body.classList.remove("recommendation-modal-open");
  if (recommendationTrigger && recommendationTrigger.isConnected) recommendationTrigger.focus();
}

function showRandomRecommendations() {
  recommendationTrigger = randomRecommendButton;
  const shuffled = [...movies];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const selected = shuffled.slice(0, Math.min(3, shuffled.length));
  recommendationCards.replaceChildren();

  selected.forEach((movie, index) => {
    const card = document.createElement("article");
    card.className = "random-recommend-card";
    const closeCard = document.createElement("button");
    closeCard.type = "button";
    closeCard.className = "random-recommend-card-close";
    closeCard.textContent = "×";
    closeCard.setAttribute("aria-label", movie.title + " 추천 카드 닫기");
    closeCard.addEventListener("click", () => {
      card.remove();
      if (!recommendationCards.children.length) closeRecommendationModal();
    });

    const number = document.createElement("p");
    number.className = "random-recommend-number";
    number.textContent = "TODAY'S PICK  0" + (index + 1);

    const poster = document.createElement("img");
    poster.className = "random-recommend-poster";
    poster.addEventListener("error", () => { poster.src = pendingPoster; }, { once: true });
    poster.src = movie.poster || pendingPoster;
    poster.alt = movie.title + " 포스터";
    poster.loading = "lazy";
    poster.referrerPolicy = "no-referrer";

    const title = document.createElement("h3");
    title.textContent = movie.title;

    const reason = document.createElement("p");
    reason.className = "random-recommend-reason";
    reason.textContent = movie.recommendationReason || movie.summary;

    const details = document.createElement("button");
    details.type = "button";
    details.className = "random-recommend-details";
    details.textContent = "상세정보";
    details.addEventListener("click", () => openMovieModal(movie, details));

    const favorite = document.createElement("button");
    favorite.type = "button";
    favorite.className = "random-recommend-favorite";
    const updateFavoriteButton = () => {
      const saved = getFavorites().includes(movie.title);
      favorite.textContent = saved ? "✓ 찜함" : "+ 찜하기";
      favorite.classList.toggle("is-favorite", saved);
      favorite.setAttribute("aria-pressed", String(saved));
      favorite.setAttribute("aria-label", movie.title + (saved ? " 찜 해제" : " 찜하기"));
    };
    updateFavoriteButton();
    favorite.addEventListener("click", () => {
      toggleFavorite(movie);
      updateFavoriteButton();
    });

    card.append(closeCard, number, poster, title, reason, details, favorite);
    recommendationCards.append(card);
  });

  recommendationModal.hidden = false;
  document.body.classList.add("recommendation-modal-open");
  closeRecommendationButton.focus();
}

randomRecommendButton.addEventListener("click", showRandomRecommendations);
closeRecommendationButton.addEventListener("click", closeRecommendationModal);
recommendationModal.addEventListener("click", event => {
  if (event.target === recommendationModal) closeRecommendationModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !recommendationModal.hidden) closeRecommendationModal();
});

searchInput.addEventListener("focus", () => {
  searchSuggestionsOpen = true;
  renderSearchHistory();
});
searchInput.addEventListener("input", () => {
  renderFilms();
  renderSearchHistory();
});
searchInput.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    searchSuggestionsOpen = false;
    renderSearchHistory();
  }
});
searchInput.addEventListener("blur", () => {
  searchSuggestionsOpen = false;
  renderSearchHistory();
});
searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    saveSearchHistory(searchInput.value);
    searchSuggestionsOpen = false;
    renderSearchHistory();
  }
});
renderSearchHistory();
renderFavorites();
renderFilms();
