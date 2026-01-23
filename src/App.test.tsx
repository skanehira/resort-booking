import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import App from "./App";
import "./i18n";

describe("App", () => {
  it("renders welcome message in Japanese by default", () => {
    render(<App />);

    expect(screen.getByText("リゾート予約")).toBeInTheDocument();
    expect(screen.getByText("リゾート予約システムへようこそ")).toBeInTheDocument();
  });
});
