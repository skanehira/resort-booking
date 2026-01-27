import { useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { FilterSection, type FilterOption } from "./FilterSection";
import { useSearch } from "../../../../contexts/SearchContext";
import type {
  MealFilterType,
  AmenityType,
  FacilityType,
  RoomType,
  BedType,
  ViewType,
} from "../../../../types";

export interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const mealOptions: FilterOption[] = [
  { key: "breakfast-dinner", labelKey: "filter.breakfastDinner" },
  { key: "breakfast-only", labelKey: "filter.breakfastOnly" },
  { key: "no-meal", labelKey: "filter.noMeal" },
];

const roomTypeOptions: FilterOption[] = [
  { key: "japanese", labelKey: "filter.roomJapanese" },
  { key: "western", labelKey: "filter.roomWestern" },
  { key: "japanese-western", labelKey: "filter.roomJapaneseWestern" },
  { key: "suite", labelKey: "filter.roomSuite" },
  { key: "villa", labelKey: "filter.roomVilla" },
];

const bedTypeOptions: FilterOption[] = [
  { key: "single", labelKey: "filter.bedSingle" },
  { key: "semi-double", labelKey: "filter.bedSemiDouble" },
  { key: "double", labelKey: "filter.bedDouble" },
  { key: "twin", labelKey: "filter.bedTwin" },
  { key: "king", labelKey: "filter.bedKing" },
];

const amenityOptions: FilterOption[] = [
  { key: "private-onsen", labelKey: "filter.privateOnsen" },
  { key: "non-smoking", labelKey: "filter.nonSmoking" },
  { key: "barrier-free", labelKey: "filter.barrierFree" },
];

const viewOptions: FilterOption[] = [
  { key: "fuji", labelKey: "filter.viewFuji" },
  { key: "ocean", labelKey: "filter.viewOcean" },
  { key: "garden", labelKey: "filter.viewGarden" },
  { key: "mountain", labelKey: "filter.viewMountain" },
  { key: "river", labelKey: "filter.viewRiver" },
];

const facilityOptions: FilterOption[] = [
  { key: "onsen", labelKey: "filter.onsen" },
  { key: "spa", labelKey: "filter.spa" },
  { key: "private-dining", labelKey: "filter.privateDining" },
];

export function FilterModal({ isOpen, onClose }: FilterModalProps) {
  const { t } = useTranslation();
  const {
    filters,
    toggleMealType,
    toggleRoomType,
    toggleBedType,
    toggleAmenity,
    toggleViewType,
    toggleFacility,
    setIsNonSmoking,
    setAllowsPets,
    setMinSize,
    resetFilters,
  } = useSearch();

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose],
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  const modalContent = (
    <div className="fixed inset-0 z-[var(--z-modal)] flex items-end sm:items-center justify-center sm:p-8">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        className="relative bg-white w-full sm:max-w-lg sm:rounded-[var(--radius-xl)] max-h-[90vh] overflow-hidden flex flex-col animate-slide-up"
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-modal-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
          <h3
            id="filter-modal-title"
            className="text-lg font-medium text-[var(--color-text-primary)]"
          >
            {t("filter.title")}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
            aria-label={t("common.close")}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6">
          <FilterSection
            title={t("filter.sectionMeal")}
            options={mealOptions}
            selectedKeys={filters.mealTypes}
            onToggle={(key) => toggleMealType(key as MealFilterType)}
            getLabel={(labelKey) => t(labelKey)}
          />

          <FilterSection
            title={t("filter.sectionRoomType")}
            options={roomTypeOptions}
            selectedKeys={filters.roomTypes}
            onToggle={(key) => toggleRoomType(key as RoomType)}
            getLabel={(labelKey) => t(labelKey)}
          />

          <FilterSection
            title={t("filter.sectionBedType")}
            options={bedTypeOptions}
            selectedKeys={filters.bedTypes}
            onToggle={(key) => toggleBedType(key as BedType)}
            getLabel={(labelKey) => t(labelKey)}
          />

          <FilterSection
            title={t("filter.sectionAmenity")}
            options={amenityOptions}
            selectedKeys={filters.amenities}
            onToggle={(key) => toggleAmenity(key as AmenityType)}
            getLabel={(labelKey) => t(labelKey)}
          />

          <FilterSection
            title={t("filter.sectionView")}
            options={viewOptions}
            selectedKeys={filters.viewTypes}
            onToggle={(key) => toggleViewType(key as ViewType)}
            getLabel={(labelKey) => t(labelKey)}
          />

          <FilterSection
            title={t("filter.sectionFacility")}
            options={facilityOptions}
            selectedKeys={filters.facilities}
            onToggle={(key) => toggleFacility(key as FacilityType)}
            getLabel={(labelKey) => t(labelKey)}
          />

          {/* その他の条件 */}
          <div className="py-4 border-t border-[var(--color-border)]">
            <h4 className="text-sm font-medium text-[var(--color-text-primary)] mb-3">
              {t("filter.sectionOther")}
            </h4>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setIsNonSmoking(filters.isNonSmoking ? null : true)}
                className={`px-4 py-2 text-sm rounded-full border transition-colors ${
                  filters.isNonSmoking
                    ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                    : "bg-white text-[var(--color-text-secondary)] border-[var(--color-border)] hover:border-[var(--color-primary)]"
                }`}
              >
                {t("filter.nonSmokingRoom")}
              </button>
              <button
                type="button"
                onClick={() => setAllowsPets(filters.allowsPets ? null : true)}
                className={`px-4 py-2 text-sm rounded-full border transition-colors ${
                  filters.allowsPets
                    ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                    : "bg-white text-[var(--color-text-secondary)] border-[var(--color-border)] hover:border-[var(--color-primary)]"
                }`}
              >
                {t("filter.petsAllowed")}
              </button>
              <button
                type="button"
                onClick={() => setMinSize(filters.minSize ? null : 40)}
                className={`px-4 py-2 text-sm rounded-full border transition-colors ${
                  filters.minSize
                    ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                    : "bg-white text-[var(--color-text-secondary)] border-[var(--color-border)] hover:border-[var(--color-primary)]"
                }`}
              >
                {t("filter.minSize40")}
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[var(--color-border)] bg-white">
          <button
            type="button"
            onClick={resetFilters}
            className="px-6 py-2.5 text-sm font-medium text-[var(--color-text-secondary)] border border-[var(--color-border)] rounded-[var(--radius-md)] hover:bg-[var(--color-bg-cream)] transition-colors"
          >
            {t("filter.reset")}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-medium text-white bg-[var(--color-primary)] rounded-[var(--radius-md)] hover:bg-[var(--color-primary-dark)] transition-colors"
          >
            {t("filter.apply")}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
        @media (min-width: 640px) {
          .animate-slide-up {
            animation: none;
          }
        }
      `}</style>
    </div>
  );

  return createPortal(modalContent, document.body);
}
