const genre = document.querySelector("#genre");
const searchInput = document.querySelector("#movie-search");
const films = document.querySelector("#films");
const count = document.querySelector("#count");

const genreCategories = ["액션","로맨스","SF","드라마","전쟁","공포/스릴러","코미디","애니메이션","역사","다큐멘터리","범죄관련","미스터리"];

for (const name of new Set([...genreCategories, ...movies.map(movie => movie.genre)])) {
  genre.add(new Option(name, name));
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
  const choices = Array.from(genre.options).map(option => option.value).filter(Boolean);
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
renderFilms();
