import { useState, useMemo, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { createPortal } from "react-dom";
import { Calendar } from "../../../ui/Calendar";
import { Button } from "../../../ui/Button";
import { BottomSheet } from "../../../ui/BottomSheet";
import { useMediaQuery } from "../../../../hooks/useMediaQuery";
import { useAvailabilityByDate } from "../../../../hooks/useAvailabilityByDate";
import { addDays, formatDate } from "../../../../utils/date";

interface DateSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (checkInDate: string, checkOutDate: string) => void;
  hotelId?: string | null;
  initialCheckInDate?: string | null;
  initialCheckOutDate?: string | null;
}

export function DateSelectionModal({
  isOpen,
  onClose,
  onConfirm,
  hotelId,
  initialCheckInDate,
  initialCheckOutDate,
}: DateSelectionModalProps) {
  const { t } = useTranslation();
  const isMobile = useMediaQuery("(max-width: 1023px)");

  const [checkInDate, setCheckInDate] = useState<string | null>(initialCheckInDate || null);
  const [checkOutDate, setCheckOutDate] = useState<string | null>(initialCheckOutDate || null);
  const [dateStep, setDateStep] = useState<"checkIn" | "checkOut">(
    initialCheckInDate ? "checkOut" : "checkIn",
  );

  const availability = useAvailabilityByDate(hotelId || null);

  const minDateForCheckOut = useMemo(() => {
    if (!checkInDate) return undefined;
    const date = new Date(checkInDate);
    date.setDate(date.getDate() + 1);
    return date;
  }, [checkInDate]);

  const handleDateSelect = useCallback(
    (date: string) => {
      if (dateStep === "checkIn") {
        setCheckInDate(date);
        // チェックアウト日を自動で翌日に設定
        const nextDay = addDays(new Date(date), 1);
        setCheckOutDate(formatDate(nextDay));
        setDateStep("checkOut");
      } else {
        setCheckOutDate(date);
      }
    },
    [dateStep],
  );

  const handleConfirm = useCallback(() => {
    if (checkInDate && checkOutDate) {
      onConfirm(checkInDate, checkOutDate);
    }
  }, [checkInDate, checkOutDate, onConfirm]);

  const handleReset = useCallback(() => {
    setCheckInDate(null);
    setCheckOutDate(null);
    setDateStep("checkIn");
  }, []);

  const canConfirm = checkInDate && checkOutDate;

  if (!isOpen) return null;

  const calendarContent = (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-sm">
        <button
          type="button"
          onClick={() => setDateStep("checkIn")}
          className={`flex-1 py-2 px-3 rounded-[var(--radius-md)] border transition-colors ${
            dateStep === "checkIn"
              ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5 text-[var(--color-primary)]"
              : "border-[var(--color-border)] text-[var(--color-text-secondary)]"
          }`}
        >
          <span className="block text-xs text-[var(--color-text-muted)]">
            {t("search.checkIn")}
          </span>
          <span className="block font-medium">{checkInDate || "-"}</span>
        </button>
        <span className="text-[var(--color-text-muted)]">→</span>
        <button
          type="button"
          onClick={() => checkInDate && setDateStep("checkOut")}
          disabled={!checkInDate}
          className={`flex-1 py-2 px-3 rounded-[var(--radius-md)] border transition-colors ${
            dateStep === "checkOut"
              ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5 text-[var(--color-primary)]"
              : "border-[var(--color-border)] text-[var(--color-text-secondary)]"
          } disabled:opacity-50`}
        >
          <span className="block text-xs text-[var(--color-text-muted)]">
            {t("search.checkOut")}
          </span>
          <span className="block font-medium">{checkOutDate || "-"}</span>
        </button>
      </div>

      <Calendar
        selectedDate={dateStep === "checkIn" ? checkInDate : checkOutDate}
        selectedCheckInDate={checkInDate}
        selectedCheckOutDate={checkOutDate}
        onDateSelect={handleDateSelect}
        minDate={dateStep === "checkOut" ? minDateForCheckOut : undefined}
        availability={availability}
      />

      <div className="flex gap-2">
        <Button variant="outline" onClick={handleReset} className="flex-1">
          {t("filter.reset")}
        </Button>
        <Button onClick={handleConfirm} disabled={!canConfirm} className="flex-1">
          {t("dateSelection.confirm")}
        </Button>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <BottomSheet isOpen={isOpen} onClose={onClose} title={t("dateSelection.title")}>
        {calendarContent}
      </BottomSheet>
    );
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-md mx-4 bg-white rounded-[var(--radius-lg)] shadow-xl animate-scale-in"
      >
        <div className="flex items-center justify-between p-4 border-b border-[var(--color-border)]">
          <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">
            {t("dateSelection.title")}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 -mr-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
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
        <div className="p-4">{calendarContent}</div>
      </div>
    </div>,
    document.body,
  );
}
