import { useTranslation } from "react-i18next";
import { FilterTag } from "../FilterTag";
import { useSearch } from "../../../../contexts/SearchContext";
import type { MealFilterType, AmenityType, ViewType, FacilityType } from "../../../../types";

interface QuickFilterItem {
  key: string;
  category: "meal" | "amenity" | "view" | "facility";
  labelKey: string;
}

const quickFilterOptions: QuickFilterItem[] = [
  { key: "breakfast-dinner", category: "meal", labelKey: "filter.breakfastDinner" },
  { key: "private-onsen", category: "amenity", labelKey: "filter.privateOnsen" },
  { key: "non-smoking", category: "amenity", labelKey: "filter.nonSmoking" },
  { key: "fuji", category: "view", labelKey: "filter.viewFuji" },
  { key: "onsen", category: "facility", labelKey: "filter.onsen" },
];

export interface QuickFiltersProps {
  onOpenModal: () => void;
}

export function QuickFilters({ onOpenModal }: QuickFiltersProps) {
  const { t } = useTranslation();
  const { filters, toggleMealType, toggleAmenity, toggleViewType, toggleFacility } = useSearch();

  const isSelected = (item: QuickFilterItem): boolean => {
    switch (item.category) {
      case "meal":
        return filters.mealTypes.includes(item.key as MealFilterType);
      case "amenity":
        return filters.amenities.includes(item.key as AmenityType);
      case "view":
        return filters.viewTypes.includes(item.key as ViewType);
      case "facility":
        return filters.facilities.includes(item.key as FacilityType);
      default:
        return false;
    }
  };

  const handleToggle = (item: QuickFilterItem) => {
    switch (item.category) {
      case "meal":
        toggleMealType(item.key as MealFilterType);
        break;
      case "amenity":
        toggleAmenity(item.key as AmenityType);
        break;
      case "view":
        toggleViewType(item.key as ViewType);
        break;
      case "facility":
        toggleFacility(item.key as FacilityType);
        break;
    }
  };

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {quickFilterOptions.map((item) => (
        <FilterTag
          key={item.key}
          label={t(item.labelKey)}
          isSelected={isSelected(item)}
          onToggle={() => handleToggle(item)}
        />
      ))}
      <button
        type="button"
        onClick={onOpenModal}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-white text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-all duration-200 whitespace-nowrap"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
          />
        </svg>
        <span>{t("filter.refine")}</span>
      </button>
    </div>
  );
}
