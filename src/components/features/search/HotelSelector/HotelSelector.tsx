import { useTranslation } from "react-i18next";
import type { Hotel } from "../../../../types";

export interface HotelSelectorProps {
  hotels: Hotel[];
  selectedHotelId: string | null;
  onChange: (hotelId: string | null) => void;
}

export function HotelSelector({ hotels, selectedHotelId, onChange }: HotelSelectorProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-[var(--color-text-primary)]">
        {t("search.hotel")}
      </label>
      <select
        value={selectedHotelId || ""}
        onChange={(e) => onChange(e.target.value || null)}
        className="w-full px-4 py-3 text-base bg-[var(--color-bg-white)] border border-[var(--color-border)] rounded-[var(--radius-md)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent appearance-none cursor-pointer"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%238a8a8a'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 12px center",
          backgroundSize: "20px",
        }}
      >
        <option value="">{t("search.allHotels")}</option>
        {hotels.map((hotel) => (
          <option key={hotel.id} value={hotel.id}>
            {hotel.name}
          </option>
        ))}
      </select>
    </div>
  );
}
