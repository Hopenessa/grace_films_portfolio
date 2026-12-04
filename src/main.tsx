import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const url = new URL(window.location.href);
if (url.search || url.hash) {
  url.search = "";
  url.hash = "";
  window.history.replaceState(window.history.state, "", url);
}
window.history.scrollRestoration = "manual";
const openAtTop = () => window.scrollTo({ top: 0, behavior: "instant" });
openAtTop();
window.addEventListener("pageshow", openAtTop);

const root = document.getElementById("root")!;
const portfolio = <React.StrictMode><App /></React.StrictMode>;

if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, portfolio);
} else {
  ReactDOM.createRoot(root).render(portfolio);
}
