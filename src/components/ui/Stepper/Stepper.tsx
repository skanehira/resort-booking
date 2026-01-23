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
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors
                ${
                  index < currentStep
                    ? "bg-[var(--color-primary)] text-white"
                    : index === currentStep
                      ? "bg-[var(--color-primary)] text-white ring-4 ring-[var(--color-primary)]/20"
                      : "bg-[var(--color-bg-cream)] text-[var(--color-text-muted)]"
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
              className={`mt-2 text-xs ${
                index <= currentStep
                  ? "text-[var(--color-text-primary)]"
                  : "text-[var(--color-text-muted)]"
              }`}
            >
              {step}
            </span>
          </div>

          {/* コネクター */}
          {index < steps.length - 1 && (
            <div
              className={`w-12 sm:w-20 h-0.5 mx-2 ${
                index < currentStep ? "bg-[var(--color-primary)]" : "bg-[var(--color-border)]"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
