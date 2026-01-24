import { useTranslation } from "react-i18next";
import type { Amenity } from "../../../../types";

export interface AmenityListProps {
  amenities: Amenity[];
  className?: string;
}

export function AmenityList({ amenities, className = "" }: AmenityListProps) {
  const { i18n } = useTranslation();

  return (
    <ul className={`grid grid-cols-2 sm:grid-cols-3 gap-3 ${className}`}>
      {amenities.map((amenity) => (
        <li
          key={amenity.id}
          className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]"
        >
          <span className="text-[var(--color-primary)]">✓</span>
          {i18n.language === "en" ? amenity.nameEn : amenity.name}
        </li>
      ))}
    </ul>
  );
}
