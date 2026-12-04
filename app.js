const genre = document.querySelector("#genre");
const searchInput = document.querySelector("#movie-search");
const films = document.querySelector("#films");
const count = document.querySelector("#count");
const historyList = document.querySelector("#search-history-list");
const clearHistoryButton = document.querySelector("#clear-search-history");
const SEARCH_HISTORY_KEY = "today-cinema-search-history";
const MAX_SEARCH_HISTORY = 5;

const genreCategories = ["액션","로맨스","SF","드라마","전쟁","공포/스릴러","코미디","애니메이션","역사","다큐멘터리","범죄","미스터리"];

for (const name of new Set([...genreCategories, ...movies.map(movie => movie.genre)])) {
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
  historyList.replaceChildren();
  clearHistoryButton.hidden = history.length === 0;

  if (history.length === 0) {
    const empty = document.createElement("span");
    empty.className = "search-history-empty";
    empty.textContent = "아직 검색 기록이 없습니다. 검색어를 입력하고 Enter를 누르면 기록됩니다.";
    historyList.append(empty);
    return;
  }

  for (const query of history) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "history-chip";
    button.textContent = query;
    button.title = query + " 다시 검색";
    button.addEventListener("click", () => {
      searchInput.value = query;
      renderFilms();
      searchInput.focus();
    });
    historyList.append(button);
  }
}

function renderFilms() {
  const selected = searchMovies(searchInput.value, genre.value);
  films.replaceChildren();
  count.textContent = selected.length + "편";

  if (selected.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-message";
    emptyMessage.textContent = genre.value && !movies.some(movie => movie.genre === genre.value)
      ? "아직 " + genre.value + " 장르에 등록된 영화가 없습니다."
      : "검색 결과가 없습니다. 다른 제목이나 키워드를 입력해 보세요.";
    films.append(emptyMessage);
    return;
  }

  for (const movie of selected) {
    const card = document.createElement("article");
    const category = document.createElement("small");
    category.textContent = movie.genre;
    const title = document.createElement("h2");
    title.textContent = movie.title;
    const summary = document.createElement("p");
    summary.textContent = movie.summary;
    const details = document.createElement("details");
    const label = document.createElement("summary");
    label.textContent = "추천 이유";
    const reason = document.createElement("p");
    reason.textContent = movie.reason;
    details.append(label, reason);
    const heading = document.createElement("div");
    heading.className = "movie-heading";

    if (movie.poster) {
      const frame = document.createElement("a");
      frame.className = "poster-frame";
      frame.href = movie.posterSource || movie.poster;
      frame.target = "_blank";
      frame.rel = "noopener noreferrer";
      frame.setAttribute("aria-label", movie.title + " 포스터 출처 (새 탭)");
      const poster = document.createElement("img");
      poster.className = "movie-poster";
      poster.src = movie.poster;
      poster.alt = movie.title + " 영화 포스터";
      poster.width = 100;
      poster.height = 150;
      poster.loading = "lazy";
      poster.referrerPolicy = "no-referrer";
      poster.addEventListener("error", () => {
        frame.classList.add("poster-unavailable");
        frame.textContent = "포스터 보기";
      }, { once: true });
      frame.append(poster);
      heading.append(frame);
    }

    const headingText = document.createElement("div");
    headingText.className = "movie-heading-text";
    headingText.append(category, title);
    heading.append(headingText);
    card.append(heading, summary, details);

    if (movie.streaming) {
      const watch = document.createElement("a");
      watch.className = "watch-button";
      watch.classList.add(movie.streaming.platform === "Netflix" ? "netflix" : "disney");
      watch.href = movie.streaming.url;
      watch.target = "_blank";
      watch.rel = "noopener noreferrer";
      watch.textContent = movie.streaming.platform + "에서 보기 ↗";
      watch.setAttribute("aria-label", movie.title + " — " + movie.streaming.platform + "에서 보기 (새 탭)");
      card.append(watch);
    }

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
searchInput.addEventListener("input", renderFilms);
searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") saveSearchHistory(searchInput.value);
});
clearHistoryButton.addEventListener("click", () => {
  try {
    localStorage.removeItem(SEARCH_HISTORY_KEY);
  } catch {
    // 저장소를 사용할 수 없는 경우에도 UI 기록은 새로 그립니다.
  }
  renderSearchHistory();
});
renderSearchHistory();
renderFilms();
