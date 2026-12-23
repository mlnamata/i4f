import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { Trouble } from "./components/Trouble";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Trouble>
      <App />
    </Trouble>
  </StrictMode>,
);
