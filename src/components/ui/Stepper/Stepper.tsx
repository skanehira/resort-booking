export interface StepperProps {
  steps: string[];
  currentStep: number;
  className?: string;
}

export function Stepper({ steps, currentStep, className = "" }: StepperProps) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      {steps.map((step, index) => (
        <div key={step} className="flex items-center">
          {/* ステップ */}
          <div className="flex flex-col items-center">
            <div
              className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300
                ${
                  index < currentStep
                    ? "bg-[var(--color-primary)] text-white scale-100"
                    : index === currentStep
                      ? "bg-[var(--color-primary)] text-white ring-4 ring-[var(--color-primary)]/20 scale-110"
                      : "bg-[var(--color-bg-cream)] text-[var(--color-text-muted)] scale-100"
                }
              `}
            >
              {index < currentStep ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              ) : (
                index + 1
              )}
            </div>
            <span
              className={`mt-2 text-xs transition-colors duration-300 ${
                index <= currentStep
                  ? "text-[var(--color-text-primary)] font-medium"
                  : "text-[var(--color-text-muted)]"
              }`}
            >
              {step}
            </span>
          </div>

          {/* コネクター（進捗バーアニメーション付き） */}
          {index < steps.length - 1 && (
            <div className="relative w-12 sm:w-20 h-0.5 mx-2 bg-[var(--color-border)]">
              <div
                className={`absolute inset-0 bg-[var(--color-primary)] transition-transform duration-300 origin-left ${
                  index < currentStep ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
