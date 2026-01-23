import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { SearchProvider } from "./contexts";
import "./i18n";

describe("App", () => {
  it("renders search page by default", () => {
    render(
      <MemoryRouter>
        <SearchProvider>
          <App />
        </SearchProvider>
      </MemoryRouter>,
    );

    // h1で「ふふ」が表示されること
    expect(screen.getByRole("heading", { level: 1, name: "ふふ" })).toBeInTheDocument();
    // h2で「空室検索」が表示されること
    expect(screen.getByRole("heading", { level: 2, name: "空室検索" })).toBeInTheDocument();
  });
});
