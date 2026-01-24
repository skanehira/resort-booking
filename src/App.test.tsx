import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { SearchProvider } from "./contexts";
import "./i18n";

describe("App", () => {
  it("renders landing page by default", () => {
    render(
      <MemoryRouter>
        <SearchProvider>
          <App />
        </SearchProvider>
      </MemoryRouter>,
    );

    // h1で「ふふ FUFU JAPAN」が表示されること
    expect(screen.getByRole("heading", { level: 1, name: "ふふ FUFU JAPAN" })).toBeInTheDocument();
    // ブランドストーリーのh2が表示されること
    expect(
      screen.getByRole("heading", { level: 2, name: "ときを味わう、日本リゾート「ふふ」。" }),
    ).toBeInTheDocument();
    // 予約ボタンが表示されること
    expect(screen.getByRole("button", { name: "ご予約はこちらから" })).toBeInTheDocument();
  });

  it("renders search page at /search route", () => {
    render(
      <MemoryRouter initialEntries={["/search"]}>
        <SearchProvider>
          <App />
        </SearchProvider>
      </MemoryRouter>,
    );

    // h2で「空室検索」が表示されること
    expect(screen.getByRole("heading", { level: 2, name: "空室検索" })).toBeInTheDocument();
  });
});
