import { useTranslation } from "react-i18next";
import type { BookingState } from "../../../../types";
import { formatDateJa, calculateNights } from "../../../../utils/date";
import { formatPriceNumber } from "../../../../utils/price";

export interface BookingSummaryProps {
  booking: BookingState;
}

export function BookingSummary({ booking }: BookingSummaryProps) {
  const { t, i18n } = useTranslation();

  const { hotel, room, plan, checkInDate, checkOutDate, guests, totalPrice } = booking;

  const nights = checkInDate && checkOutDate ? calculateNights(checkInDate, checkOutDate) : 0;

  if (!hotel || !room || !plan) {
    return null;
  }

  return (
    <div className="bg-[var(--color-bg-white)] rounded-[var(--radius-lg)] p-6">
      <h2 className="font-medium text-lg text-[var(--color-text-primary)] mb-4">
        {t("booking.summary")}
      </h2>

      {/* 施設・部屋・プラン */}
      <div className="space-y-3 pb-4 border-b border-[var(--color-border)]">
        <p className="text-[var(--color-text-primary)] font-medium">
          {i18n.language === "en" ? hotel.nameEn : hotel.name}
        </p>
        <p className="text-sm text-[var(--color-text-secondary)]">
          {i18n.language === "en" ? room.nameEn : room.name}
        </p>
        <p className="text-sm text-[var(--color-text-secondary)]">
          {i18n.language === "en" ? plan.nameEn : plan.name}
        </p>
      </div>

      {/* 日程 */}
      <div className="py-4 border-b border-[var(--color-border)]">
        <p className="text-sm text-[var(--color-text-muted)] mb-1">{t("booking.schedule")}</p>
        {checkInDate && checkOutDate && (
          <>
            <p className="text-[var(--color-text-primary)]">
              {i18n.language === "ja"
                ? `${formatDateJa(checkInDate)} 〜 ${formatDateJa(checkOutDate)}`
                : `${new Date(checkInDate).toLocaleDateString("en-US")} - ${new Date(checkOutDate).toLocaleDateString("en-US")}`}
            </p>
            <p className="text-sm text-[var(--color-text-muted)]">
              {t("booking.nights", { count: nights })}
            </p>
          </>
        )}
      </div>

      {/* 人数 */}
      <div className="py-4 border-b border-[var(--color-border)]">
        <p className="text-sm text-[var(--color-text-muted)] mb-1">{t("search.guests")}</p>
        <p className="text-[var(--color-text-primary)]">
          {t("search.adults")} {guests.adults}
          {t("booking.guestSuffix")}
          {guests.children > 0 &&
            ` / ${t("search.children")} ${guests.children}${t("booking.guestSuffix")}`}
          {guests.infants > 0 &&
            ` / ${t("search.infants")} ${guests.infants}${t("booking.guestSuffix")}`}
        </p>
      </div>

      {/* 合計金額 */}
      <div className="pt-4">
        <div className="flex justify-between items-end">
          <span className="text-[var(--color-text-primary)] font-medium">
            {t("booking.totalPrice")}
          </span>
          <div className="text-right">
            <span className="text-2xl font-semibold text-[var(--color-primary)]">
              ¥{formatPriceNumber(totalPrice)}
            </span>
            <p className="text-xs text-[var(--color-text-muted)]">{t("common.tax")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
