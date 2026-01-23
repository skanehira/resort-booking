import { useTranslation } from "react-i18next";
import type { ExperienceType } from "../../../../types";

export interface ExperienceFilterProps {
  selectedExperiences: ExperienceType[];
  onToggle: (experience: ExperienceType) => void;
}

interface ExperienceOption {
  type: ExperienceType;
  icon: string;
  labelKey: string;
}

const experienceOptions: ExperienceOption[] = [
  { type: "cuisine", icon: "🍽️", labelKey: "search.cuisine" },
  { type: "view", icon: "🏔️", labelKey: "search.view" },
  { type: "onsen", icon: "♨️", labelKey: "search.onsen" },
  { type: "activity", icon: "🎿", labelKey: "search.activity" },
  { type: "relaxation", icon: "💆", labelKey: "search.relaxation" },
];

export function ExperienceFilter({ selectedExperiences, onToggle }: ExperienceFilterProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-[var(--color-text-primary)]">
        {t("search.experience")}
      </label>
      <div className="flex flex-wrap gap-2">
        {experienceOptions.map((option) => {
          const isSelected = selectedExperiences.includes(option.type);
          return (
            <button
              key={option.type}
              type="button"
              onClick={() => onToggle(option.type)}
              className={`
                inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all
                ${
                  isSelected
                    ? "bg-[var(--color-primary)] text-white"
                    : "bg-[var(--color-bg-white)] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                }
              `}
            >
              <span>{option.icon}</span>
              <span>{t(option.labelKey)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
