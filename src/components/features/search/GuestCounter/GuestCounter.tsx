import { useTranslation } from "react-i18next";
import type { GuestCount } from "../../../../types";

export interface GuestCounterProps {
  guests: GuestCount;
  onChange: (guests: GuestCount) => void;
  maxAdults?: number;
  maxChildren?: number;
  maxInfants?: number;
}

export function GuestCounter({
  guests,
  onChange,
  maxAdults = 6,
  maxChildren = 4,
  maxInfants = 2,
}: GuestCounterProps) {
  const { t } = useTranslation();

  const updateGuests = (key: keyof GuestCount, delta: number) => {
    const newValue = guests[key] + delta;
    const maxValues = { adults: maxAdults, children: maxChildren, infants: maxInfants };
    const minValues = { adults: 1, children: 0, infants: 0 };

    if (newValue >= minValues[key] && newValue <= maxValues[key]) {
      onChange({ ...guests, [key]: newValue });
    }
  };

  const CounterRow = ({
    label,
    value,
    field,
    min,
    max,
  }: {
    label: string;
    value: number;
    field: keyof GuestCount;
    min: number;
    max: number;
  }) => (
    <div className="flex items-center justify-between py-3">
      <span className="text-[var(--color-text-primary)]">{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => updateGuests(field, -1)}
          disabled={value <= min}
          className="w-8 h-8 flex items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label={`${label}を減らす`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        </button>
        <span className="w-8 text-center font-medium text-[var(--color-text-primary)]">
          {value}
        </span>
        <button
          type="button"
          onClick={() => updateGuests(field, 1)}
          disabled={value >= max}
          className="w-8 h-8 flex items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label={`${label}を増やす`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-[var(--color-text-primary)]">
        {t("search.guests")}
      </label>
      <div className="p-4 bg-[var(--color-bg-white)] border border-[var(--color-border)] rounded-[var(--radius-md)]">
        <CounterRow
          label={t("search.adults")}
          value={guests.adults}
          field="adults"
          min={1}
          max={maxAdults}
        />
        <div className="border-t border-[var(--color-border-light)]" />
        <CounterRow
          label={t("search.children")}
          value={guests.children}
          field="children"
          min={0}
          max={maxChildren}
        />
        <div className="border-t border-[var(--color-border-light)]" />
        <CounterRow
          label={t("search.infants")}
          value={guests.infants}
          field="infants"
          min={0}
          max={maxInfants}
        />
      </div>
    </div>
  );
}
