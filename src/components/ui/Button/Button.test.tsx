import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  it("renders children correctly", () => {
    render(<Button>予約する</Button>);
    expect(screen.getByRole("button", { name: "予約する" })).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>クリック</Button>);

    await user.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when disabled", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <Button onClick={handleClick} disabled>
        無効
      </Button>,
    );

    await user.click(screen.getByRole("button"));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("shows loading state", () => {
    render(<Button loading>送信</Button>);
    expect(screen.getByText("読み込み中...")).toBeInTheDocument();
  });

  it("is disabled when loading", () => {
    render(<Button loading>送信</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("applies fullWidth class when fullWidth is true", () => {
    render(<Button fullWidth>全幅ボタン</Button>);
    expect(screen.getByRole("button")).toHaveClass("w-full");
  });

  it("applies custom className", () => {
    render(<Button className="custom-class">カスタム</Button>);
    expect(screen.getByRole("button")).toHaveClass("custom-class");
  });
});
