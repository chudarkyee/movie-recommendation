const genre = document.querySelector("#genre");
const films = document.querySelector("#films");
const count = document.querySelector("#count");

for (const name of new Set(movies.map(movie => movie.genre))) {
  genre.add(new Option(name, name));
}

function renderFilms() {
  const selected = movies.filter(movie => !genre.value || movie.genre === genre.value);
  films.replaceChildren();
  count.textContent = selected.length + "편";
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
    card.append(category, title, summary, details);
    films.append(card);
  }
}

genre.addEventListener("change", renderFilms);
renderFilms();
