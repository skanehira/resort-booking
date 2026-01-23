import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Card, CardImage, CardContent, CardTitle, CardDescription } from "./Card";

describe("Card", () => {
  it("renders children", () => {
    render(<Card>カード内容</Card>);
    expect(screen.getByText("カード内容")).toBeInTheDocument();
  });

  it("applies hover styles when hover prop is true", () => {
    render(
      <Card hover data-testid="hover-card">
        ホバーカード
      </Card>,
    );
    const card = screen.getByTestId("hover-card");
    expect(card).toHaveClass("cursor-pointer");
  });

  it("applies custom className", () => {
    render(
      <Card className="custom-class" data-testid="custom-card">
        カスタム
      </Card>,
    );
    expect(screen.getByTestId("custom-card")).toHaveClass("custom-class");
  });
});

describe("CardImage", () => {
  it("renders image with src and alt", () => {
    render(<CardImage src="/test.jpg" alt="テスト画像" />);
    const img = screen.getByAltText("テスト画像");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/test.jpg");
  });
});

describe("CardContent", () => {
  it("renders children", () => {
    render(<CardContent>コンテンツ</CardContent>);
    expect(screen.getByText("コンテンツ")).toBeInTheDocument();
  });
});

describe("CardTitle", () => {
  it("renders as h3 by default", () => {
    render(<CardTitle>タイトル</CardTitle>);
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("タイトル");
  });

  it("renders as h2 when specified", () => {
    render(<CardTitle as="h2">タイトル</CardTitle>);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("タイトル");
  });
});

describe("CardDescription", () => {
  it("renders description text", () => {
    render(<CardDescription>説明文</CardDescription>);
    expect(screen.getByText("説明文")).toBeInTheDocument();
  });
});
