import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";

import { App } from "./App";
import "./styles/index.css";

// Sin JS el contenido no puede quedarse esperando una entrada que no llegará
document.documentElement.classList.add("js");

hydrateRoot(
  document.getElementById("root") as HTMLElement,
  <StrictMode>
    <App />
  </StrictMode>,
);
