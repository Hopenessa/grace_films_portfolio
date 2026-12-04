import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { films, screenplayExcerptHash } from "./data/portfolio";

const { hash, search } = window.location;
const linkedFilm = new URLSearchParams(search).get("film");
const hasWorkLink = hash === screenplayExcerptHash ||
  ((!hash || hash === "#films") && films.some((film) => film.id === linkedFilm));
window.history.scrollRestoration = "manual";
if (hash && !hasWorkLink) {
  window.history.replaceState(
    window.history.state,
    "",
    window.location.pathname + window.location.search,
  );
}
const openAtTop = () => window.scrollTo({ top: 0, behavior: "instant" });
if (!hasWorkLink) {
  openAtTop();
  window.addEventListener("pageshow", openAtTop);
}

const root = document.getElementById("root")!;
const portfolio = <React.StrictMode><App /></React.StrictMode>;

if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, portfolio);
} else {
  ReactDOM.createRoot(root).render(portfolio);
}
