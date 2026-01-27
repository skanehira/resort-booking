import { useState, useCallback, useMemo, memo } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../ui/Button";
import { BottomSheet } from "../../../ui/BottomSheet";
import { useSearch } from "../../../../contexts/SearchContext";
import { useMediaQuery } from "../../../../hooks/useMediaQuery";
import { useAvailabilityByDate } from "../../../../hooks/useAvailabilityByDate";
import { mockHotels } from "../../../../data/mock";
import { Calendar } from "../../../ui/Calendar";
import { formatDateShort, getDayOfWeek } from "../../../../utils/date";

type ActiveField = "hotel" | "date" | "guest" | null;

export function SearchForm() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { filters, setHotelId, setCheckInDate, setCheckOutDate, setGuests } = useSearch();
  const [activeField, setActiveField] = useState<ActiveField>(null);
  const [dateStep, setDateStep] = useState<"checkIn" | "checkOut">("checkIn");
  const isMobile = useMediaQuery("(max-width: 1023px)");

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      navigate("/rooms");
    },
    [navigate],
  );

  const formatDisplayDate = useCallback(
    (date: string | null) => {
      if (!date) return "-";
      const d = new Date(date);
      if (i18n.language === "ja") {
        return `${formatDateShort(d)}（${getDayOfWeek(d)}）`;
      }
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric", weekday: "short" });
    },
    [i18n.language],
  );

  const handleDateSelect = useCallback(
    (date: string) => {
      if (dateStep === "checkIn") {
        setCheckInDate(date);
        setDateStep("checkOut");
      } else {
        setCheckOutDate(date);
        setActiveField(null);
        setDateStep("checkIn");
      }
    },
    [dateStep, setCheckInDate, setCheckOutDate],
  );

  const minDateForCheckOut = useMemo(() => {
    if (!filters.checkInDate) return undefined;
    const date = new Date(filters.checkInDate);
    date.setDate(date.getDate() + 1);
    return date;
  }, [filters.checkInDate]);

  const selectedHotel = useMemo(
    () => mockHotels.find((h) => h.id === filters.hotelId),
    [filters.hotelId],
  );

  // 施設に基づいた空室情報を取得（施設選択時のみ表示）
  const rawAvailability = useAvailabilityByDate(filters.hotelId);
  const availability = filters.hotelId ? rawAvailability : undefined;

  const guestSummary = useMemo(
    () =>
      `${t("search.adults")}${filters.guests.adults}${t("search.children")}${filters.guests.children}`,
    [t, filters.guests.adults, filters.guests.children],
  );

  const toggleField = useCallback((field: ActiveField) => {
    setActiveField((prev) => {
      if (prev === field) {
        return null;
      }
      if (field === "date") {
        setDateStep("checkIn");
      }
      return field;
    });
  }, []);

  const handleSelectHotel = useCallback(
    (hotelId: string | null) => {
      setHotelId(hotelId);
      setActiveField(null);
    },
    [setHotelId],
  );

  const handleUpdateAdults = useCallback(
    (v: number) => setGuests({ ...filters.guests, adults: v }),
    [filters.guests, setGuests],
  );

  const handleUpdateChildren = useCallback(
    (v: number) => setGuests({ ...filters.guests, children: v }),
    [filters.guests, setGuests],
  );

  const handleUpdateInfants = useCallback(
    (v: number) => setGuests({ ...filters.guests, infants: v }),
    [filters.guests, setGuests],
  );

  const handleCloseGuestPanel = useCallback(() => setActiveField(null), []);

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* 横並び検索バー */}
      <div className="flex flex-col lg:flex-row lg:items-stretch border border-[var(--color-border)] rounded-[var(--radius-lg)] overflow-hidden bg-white">
        {/* 施設選択 */}
        <button
          type="button"
          onClick={() => toggleField("hotel")}
          className={`flex-1 flex items-center gap-3 px-4 py-4 text-left border-b lg:border-b-0 lg:border-r border-[var(--color-border)] hover:bg-[var(--color-bg-cream)] transition-colors ${activeField === "hotel" ? "bg-[var(--color-bg-cream)]" : ""}`}
        >
          <svg
            className="w-5 h-5 text-[var(--color-primary)]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <div className="flex flex-col">
            <span className="text-xs text-[var(--color-text-muted)]">{t("search.hotel")}</span>
            <span className="text-sm font-medium text-[var(--color-text-primary)]">
              {selectedHotel ? selectedHotel.name : t("search.allHotels")}
            </span>
          </div>
        </button>

        {/* 日付選択 */}
        <button
          type="button"
          onClick={() => toggleField("date")}
          className={`flex-1 flex items-center gap-3 px-4 py-4 text-left border-b lg:border-b-0 lg:border-r border-[var(--color-border)] hover:bg-[var(--color-bg-cream)] transition-colors ${activeField === "date" ? "bg-[var(--color-bg-cream)]" : ""}`}
        >
          <svg
            className="w-5 h-5 text-[var(--color-primary)]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <div className="flex flex-col">
            <span className="text-xs text-[var(--color-text-muted)]">
              {t("search.checkIn")} 〜 {t("search.checkOut")}
            </span>
            <span className="text-sm font-medium text-[var(--color-text-primary)]">
              {filters.checkInDate && filters.checkOutDate
                ? `${formatDisplayDate(filters.checkInDate)} 〜 ${formatDisplayDate(filters.checkOutDate)}`
                : t("search.selectDate")}
            </span>
          </div>
        </button>

        {/* 人数選択 */}
        <button
          type="button"
          onClick={() => toggleField("guest")}
          className={`flex-1 flex items-center gap-3 px-4 py-4 text-left border-b lg:border-b-0 lg:border-r border-[var(--color-border)] hover:bg-[var(--color-bg-cream)] transition-colors ${activeField === "guest" ? "bg-[var(--color-bg-cream)]" : ""}`}
        >
          <svg
            className="w-5 h-5 text-[var(--color-primary)]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          <div className="flex flex-col">
            <span className="text-xs text-[var(--color-text-muted)]">{t("search.guests")}</span>
            <span className="text-sm font-medium text-[var(--color-text-primary)]">
              {guestSummary}
            </span>
          </div>
        </button>

        {/* 検索ボタン */}
        <Button
          type="submit"
          className="m-2 lg:m-0 lg:rounded-none lg:rounded-r-[var(--radius-lg)] lg:px-8"
        >
          {t("search.searchButton")}
        </Button>
      </div>

      {/* PC: ドロップダウンパネル（lg以上で表示） */}
      {activeField === "hotel" && !isMobile && (
        <div className="p-4 bg-white border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleSelectHotel(null)}
              className={`p-3 text-left rounded-[var(--radius-md)] transition-colors ${!filters.hotelId ? "bg-[var(--color-primary)] text-white" : "hover:bg-[var(--color-bg-cream)]"}`}
            >
              {t("search.allHotels")}
            </button>
            {mockHotels.map((hotel) => (
              <button
                key={hotel.id}
                type="button"
                onClick={() => handleSelectHotel(hotel.id)}
                className={`p-3 text-left rounded-[var(--radius-md)] transition-colors ${filters.hotelId === hotel.id ? "bg-[var(--color-primary)] text-white" : "hover:bg-[var(--color-bg-cream)]"}`}
              >
                {hotel.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {activeField === "date" && !isMobile && (
        <div className="p-4 bg-white border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-lg">
          <div className="mb-3 text-sm text-[var(--color-text-muted)]">
            {dateStep === "checkIn" ? t("search.checkIn") : t("search.checkOut")}
          </div>
          <Calendar
            selectedDate={dateStep === "checkIn" ? filters.checkInDate : filters.checkOutDate}
            selectedCheckInDate={filters.checkInDate}
            selectedCheckOutDate={filters.checkOutDate}
            onDateSelect={handleDateSelect}
            minDate={dateStep === "checkOut" ? minDateForCheckOut : undefined}
            availability={availability}
          />
        </div>
      )}

      {activeField === "guest" && !isMobile && (
        <div className="p-4 bg-white border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-lg">
          <GuestCounterInline
            label={t("search.adults")}
            value={filters.guests.adults}
            min={1}
            max={6}
            onChange={handleUpdateAdults}
          />
          <div className="border-t border-[var(--color-border-light)] my-2" />
          <GuestCounterInline
            label={t("search.children")}
            value={filters.guests.children}
            min={0}
            max={4}
            onChange={handleUpdateChildren}
          />
          <div className="border-t border-[var(--color-border-light)] my-2" />
          <GuestCounterInline
            label={t("search.infants")}
            value={filters.guests.infants}
            min={0}
            max={2}
            onChange={handleUpdateInfants}
          />
          <button
            type="button"
            onClick={handleCloseGuestPanel}
            className="mt-4 w-full py-2 text-sm font-medium text-white bg-[var(--color-primary)] rounded-[var(--radius-md)] hover:bg-[var(--color-primary-dark)] transition-colors"
          >
            {t("filter.apply")}
          </button>
        </div>
      )}

      {/* スマホ: ボトムシート（lg未満で表示） */}
      <BottomSheet
        isOpen={activeField === "hotel" && isMobile}
        onClose={() => setActiveField(null)}
        title={t("search.hotel")}
      >
        <div className="grid grid-cols-1 gap-2">
          <button
            type="button"
            onClick={() => handleSelectHotel(null)}
            className={`p-4 text-left rounded-[var(--radius-md)] transition-colors ${!filters.hotelId ? "bg-[var(--color-primary)] text-white" : "bg-[var(--color-bg-cream)] hover:bg-[var(--color-border-light)]"}`}
          >
            {t("search.allHotels")}
          </button>
          {mockHotels.map((hotel) => (
            <button
              key={hotel.id}
              type="button"
              onClick={() => handleSelectHotel(hotel.id)}
              className={`p-4 text-left rounded-[var(--radius-md)] transition-colors ${filters.hotelId === hotel.id ? "bg-[var(--color-primary)] text-white" : "bg-[var(--color-bg-cream)] hover:bg-[var(--color-border-light)]"}`}
            >
              {hotel.name}
            </button>
          ))}
        </div>
      </BottomSheet>

      <BottomSheet
        isOpen={activeField === "date" && isMobile}
        onClose={() => setActiveField(null)}
        title={dateStep === "checkIn" ? t("search.checkIn") : t("search.checkOut")}
      >
        <Calendar
          selectedDate={dateStep === "checkIn" ? filters.checkInDate : filters.checkOutDate}
          selectedCheckInDate={filters.checkInDate}
          selectedCheckOutDate={filters.checkOutDate}
          onDateSelect={handleDateSelect}
          minDate={dateStep === "checkOut" ? minDateForCheckOut : undefined}
          availability={availability}
        />
      </BottomSheet>

      <BottomSheet
        isOpen={activeField === "guest" && isMobile}
        onClose={() => setActiveField(null)}
        title={t("search.guests")}
      >
        <GuestCounterInline
          label={t("search.adults")}
          value={filters.guests.adults}
          min={1}
          max={6}
          onChange={handleUpdateAdults}
        />
        <div className="border-t border-[var(--color-border-light)] my-3" />
        <GuestCounterInline
          label={t("search.children")}
          value={filters.guests.children}
          min={0}
          max={4}
          onChange={handleUpdateChildren}
        />
        <div className="border-t border-[var(--color-border-light)] my-3" />
        <GuestCounterInline
          label={t("search.infants")}
          value={filters.guests.infants}
          min={0}
          max={2}
          onChange={handleUpdateInfants}
        />
        <button
          type="button"
          onClick={handleCloseGuestPanel}
          className="mt-6 w-full py-3 text-sm font-medium text-white bg-[var(--color-primary)] rounded-[var(--radius-md)] hover:bg-[var(--color-primary-dark)] transition-colors"
        >
          {t("filter.apply")}
        </button>
      </BottomSheet>
    </form>
  );
}

const GuestCounterInline = memo(function GuestCounterInline({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-[var(--color-text-primary)]">{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="w-8 h-8 flex items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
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
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="w-8 h-8 flex items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
    </div>
  );
});
