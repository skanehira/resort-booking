import { type InputHTMLAttributes, forwardRef, useState, useEffect } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  isValid?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, isValid, className = "", id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
    const [shouldShake, setShouldShake] = useState(false);

    // エラーが新しく発生したときにshakeアニメーションを発火
    useEffect(() => {
      if (error) {
        setShouldShake(true);
        const timer = setTimeout(() => setShouldShake(false), 400);
        return () => clearTimeout(timer);
      }
    }, [error]);

    const baseInputStyles =
      "w-full px-4 py-3 text-base bg-[var(--color-bg-white)] border rounded-[var(--radius-md)] transition-all duration-[var(--transition-fast)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:bg-[var(--color-bg-base)] disabled:cursor-not-allowed";

    const getBorderAndRingStyle = () => {
      if (error) {
        return "border-[var(--color-error)] focus:ring-[var(--color-error)]/30";
      }
      if (isValid) {
        return "border-[var(--color-success)] focus:ring-[var(--color-success)]/30";
      }
      return "border-[var(--color-border)] focus:ring-[var(--color-primary)]";
    };

    const shakeClass = shouldShake ? "animate-shake" : "";

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-[var(--color-text-primary)]">
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            className={`${baseInputStyles} ${getBorderAndRingStyle()} ${shakeClass} ${isValid ? "pr-10" : ""} ${className}`}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={
              error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
            }
            {...props}
          />
          {/* バリデーション成功時の緑チェックマーク */}
          {isValid && !error && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-success)]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          )}
        </div>
        {error && (
          <p id={`${inputId}-error`} className="text-sm text-[var(--color-error)]" role="alert">
            {error}
          </p>
        )}
        {!error && helperText && (
          <p id={`${inputId}-helper`} className="text-sm text-[var(--color-text-muted)]">
            {helperText}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
