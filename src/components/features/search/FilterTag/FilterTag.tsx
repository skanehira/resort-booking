import { memo } from "react";

export interface FilterTagProps {
  label: string;
  isSelected: boolean;
  onToggle: () => void;
}

export const FilterTag = memo(function FilterTag({ label, isSelected, onToggle }: FilterTagProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`
        inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
        transition-all duration-200 whitespace-nowrap
        ${
          isSelected
            ? "bg-[var(--color-primary)] text-white shadow-sm"
            : "bg-white text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
        }
      `}
    >
      <span
        className={`
          w-4 h-4 flex items-center justify-center rounded border transition-all
          ${isSelected ? "bg-white border-white" : "border-[var(--color-border)]"}
        `}
      >
        {isSelected && (
          <svg
            className="w-3 h-3 text-[var(--color-primary)]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </span>
      <span>{label}</span>
    </button>
  );
});
