import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import { SearchProvider, BookingProvider } from "./contexts";
import "./i18n";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HashRouter>
      <SearchProvider>
        <BookingProvider>
          <App />
        </BookingProvider>
      </SearchProvider>
    </HashRouter>
  </StrictMode>,
);
