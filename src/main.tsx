import React from "react";
import ReactDOM from "react-dom/client";
// Fira Sans para tudo; a condensada nos rótulos e nos nomes dos certificados (e-CPF, A1, A3).
import "@fontsource/fira-sans/latin-400.css";
import "@fontsource/fira-sans/latin-500.css";
import "@fontsource/fira-sans/latin-600.css";
import "@fontsource/fira-sans-condensed/latin-500.css";
import "@fontsource/fira-sans-condensed/latin-600.css";
import "./styles.css";
import App from "./App";
import { captureAttribution } from "./lib/attribution";

captureAttribution();

const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// O HTML de produção vem pré-renderizado (scripts/prerender.mjs); em dev o root começa vazio.
if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
