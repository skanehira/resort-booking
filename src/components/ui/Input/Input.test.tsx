import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { Input } from "./Input";

describe("Input", () => {
  it("renders input element", () => {
    render(<Input placeholder="入力してください" />);
    expect(screen.getByPlaceholderText("入力してください")).toBeInTheDocument();
  });

  it("renders label when provided", () => {
    render(<Input label="お名前" />);
    expect(screen.getByLabelText("お名前")).toBeInTheDocument();
  });

  it("shows error message when error is provided", () => {
    render(<Input label="メールアドレス" error="正しいメールアドレスを入力してください" />);
    expect(screen.getByRole("alert")).toHaveTextContent("正しいメールアドレスを入力してください");
  });

  it("shows helper text when provided", () => {
    render(<Input label="電話番号" helperText="ハイフンなしで入力してください" />);
    expect(screen.getByText("ハイフンなしで入力してください")).toBeInTheDocument();
  });

  it("does not show helper text when error is present", () => {
    render(
      <Input label="電話番号" error="必須項目です" helperText="ハイフンなしで入力してください" />,
    );
    expect(screen.queryByText("ハイフンなしで入力してください")).not.toBeInTheDocument();
    expect(screen.getByText("必須項目です")).toBeInTheDocument();
  });

  it("calls onChange when value changes", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Input onChange={handleChange} />);

    await user.type(screen.getByRole("textbox"), "テスト");
    expect(handleChange).toHaveBeenCalled();
  });

  it("sets aria-invalid to true when error is present", () => {
    render(<Input error="エラーです" />);
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
  });

  it("is disabled when disabled prop is true", () => {
    render(<Input disabled />);
    expect(screen.getByRole("textbox")).toBeDisabled();
  });
});
