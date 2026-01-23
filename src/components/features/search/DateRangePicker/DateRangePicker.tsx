import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Calendar } from "../../../ui/Calendar";
import { formatDateJa, formatDateShort, getDayOfWeek } from "../../../../utils/date";
import type { Availability } from "../../../../types";

export interface DateRangePickerProps {
  checkInDate: string | null;
  checkOutDate: string | null;
  onCheckInChange: (date: string | null) => void;
  onCheckOutChange: (date: string | null) => void;
  availability?: Availability[];
}

export function DateRangePicker({
  checkInDate,
  checkOutDate,
  onCheckInChange,
  onCheckOutChange,
  availability = [],
}: DateRangePickerProps) {
  const { t, i18n } = useTranslation();
  const [activeField, setActiveField] = useState<"checkIn" | "checkOut" | null>(null);

  const formatDisplayDate = (date: string | null) => {
    if (!date) return "-";
    const d = new Date(date);
    if (i18n.language === "ja") {
      return `${formatDateShort(d)}（${getDayOfWeek(d)}）`;
    }
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", weekday: "short" });
  };

  const handleDateSelect = (date: string) => {
    if (activeField === "checkIn") {
      onCheckInChange(date);
      setActiveField("checkOut");
    } else if (activeField === "checkOut") {
      onCheckOutChange(date);
      setActiveField(null);
    }
  };

  const minDateForCheckOut = checkInDate ? new Date(checkInDate) : undefined;
  if (minDateForCheckOut) {
    minDateForCheckOut.setDate(minDateForCheckOut.getDate() + 1);
  }

  return (
    <div className="flex flex-col gap-4">
      {/* 日付選択ボタン */}
      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => setActiveField(activeField === "checkIn" ? null : "checkIn")}
          className={`flex flex-col items-start p-4 border rounded-[var(--radius-md)] transition-all ${
            activeField === "checkIn"
              ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/20"
              : "border-[var(--color-border)] hover:border-[var(--color-primary)]"
          }`}
        >
          <span className="text-xs text-[var(--color-text-muted)] mb-1">{t("search.checkIn")}</span>
          <span className="text-lg font-medium text-[var(--color-text-primary)]">
            {formatDisplayDate(checkInDate)}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setActiveField(activeField === "checkOut" ? null : "checkOut")}
          className={`flex flex-col items-start p-4 border rounded-[var(--radius-md)] transition-all ${
            activeField === "checkOut"
              ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/20"
              : "border-[var(--color-border)] hover:border-[var(--color-primary)]"
          }`}
        >
          <span className="text-xs text-[var(--color-text-muted)] mb-1">
            {t("search.checkOut")}
          </span>
          <span className="text-lg font-medium text-[var(--color-text-primary)]">
            {formatDisplayDate(checkOutDate)}
          </span>
        </button>
      </div>

      {/* カレンダー */}
      {activeField && (
        <div className="p-4 bg-[var(--color-bg-white)] border border-[var(--color-border)] rounded-[var(--radius-lg)]">
          <Calendar
            selectedDate={activeField === "checkIn" ? checkInDate : checkOutDate}
            onDateSelect={handleDateSelect}
            availability={availability}
            minDate={activeField === "checkOut" ? minDateForCheckOut : undefined}
          />
        </div>
      )}

      {/* 選択された日程の詳細 */}
      {checkInDate && checkOutDate && !activeField && (
        <div className="p-4 bg-[var(--color-bg-cream)] rounded-[var(--radius-md)]">
          <p className="text-sm text-[var(--color-text-secondary)]">
            {i18n.language === "ja" ? (
              <>
                {formatDateJa(checkInDate)} 〜 {formatDateJa(checkOutDate)}
              </>
            ) : (
              <>
                {new Date(checkInDate).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}{" "}
                -{" "}
                {new Date(checkOutDate).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </>
            )}
          </p>
        </div>
      )}
    </div>
  );
}
