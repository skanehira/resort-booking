import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import type { BookingState } from "../../../../types";
import { formatDateJa, calculateNights } from "../../../../utils/date";
import { formatPriceNumber, calculateTotalPrice } from "../../../../utils/price";

export interface ConfirmationCardProps {
  booking: BookingState;
  bookingId: string;
}

export function ConfirmationCard({ booking, bookingId }: ConfirmationCardProps) {
  const { t, i18n } = useTranslation();

  const { hotel, room, plan, checkInDate, checkOutDate, guests, activities, contact, totalPrice } =
    booking;

  const nights = checkInDate && checkOutDate ? calculateNights(checkInDate, checkOutDate) : 0;

  // 料金の内訳
  const accommodationPrice = useMemo(() => {
    if (!plan) return 0;
    return calculateTotalPrice(plan.basePrice, nights, guests);
  }, [plan, nights, guests]);

  const activityPrice = useMemo(() => {
    return activities.reduce((sum, res) => sum + res.activity.price * res.participants, 0);
  }, [activities]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    if (i18n.language === "ja") {
      return `${date.getMonth() + 1}/${date.getDate()}`;
    }
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  if (!hotel || !room || !plan || !contact) {
    return null;
  }

  return (
    <div className="bg-[var(--color-bg-white)] rounded-[var(--radius-lg)] p-6 sm:p-8">
      {/* 予約番号 */}
      <div className="text-center mb-6 pb-6 border-b border-[var(--color-border)]">
        <p className="text-sm text-[var(--color-text-muted)] mb-1">{t("complete.bookingId")}</p>
        <p className="text-2xl font-semibold text-[var(--color-primary)]">{bookingId}</p>
      </div>

      {/* 施設・部屋・プラン */}
      <div className="space-y-4 pb-6 border-b border-[var(--color-border)]">
        <div>
          <p className="text-sm text-[var(--color-text-muted)] mb-1">{t("booking.facility")}</p>
          <p className="text-[var(--color-text-primary)] font-medium">
            {i18n.language === "en" ? hotel.nameEn : hotel.name}
          </p>
        </div>
        <div>
          <p className="text-sm text-[var(--color-text-muted)] mb-1">{t("booking.room")}</p>
          <p className="text-[var(--color-text-primary)]">
            {i18n.language === "en" ? room.nameEn : room.name}
          </p>
        </div>
        <div>
          <p className="text-sm text-[var(--color-text-muted)] mb-1">{t("booking.plan")}</p>
          <p className="text-[var(--color-text-primary)]">
            {i18n.language === "en" ? plan.nameEn : plan.name}
          </p>
        </div>
      </div>

      {/* 日程 */}
      <div className="py-6 border-b border-[var(--color-border)]">
        <p className="text-sm text-[var(--color-text-muted)] mb-1">{t("booking.stayDates")}</p>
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
      <div className="py-6 border-b border-[var(--color-border)]">
        <p className="text-sm text-[var(--color-text-muted)] mb-1">{t("search.guests")}</p>
        <p className="text-[var(--color-text-primary)]">
          {t("search.adults")} {guests.adults}
          {t("booking.guestSuffix")}
          {guests.children > 0 &&
            ` / ${t("search.children")} ${guests.children}${t("booking.guestSuffix")}`}
        </p>
      </div>

      {/* アクティビティ */}
      {activities.length > 0 && (
        <div className="py-6 border-b border-[var(--color-border)]">
          <p className="text-sm text-[var(--color-text-muted)] mb-2">
            {t("activity.selectedActivities")}
          </p>
          <div className="space-y-2">
            {activities.map((res, index) => (
              <div key={`${res.activity.id}-${res.date}-${res.time}-${index}`}>
                <p className="text-[var(--color-text-primary)]">
                  {i18n.language === "en" ? res.activity.nameEn : res.activity.name}
                </p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {formatDate(res.date)} {res.time} /{" "}
                  {t("activity.participants", { count: res.participants })}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 連絡先 */}
      <div className="py-6 border-b border-[var(--color-border)]">
        <p className="text-sm text-[var(--color-text-muted)] mb-1">{t("booking.contact")}</p>
        <p className="text-[var(--color-text-primary)]">
          {contact.lastName} {contact.firstName} 様
        </p>
        <p className="text-sm text-[var(--color-text-secondary)]">{contact.email}</p>
        <p className="text-sm text-[var(--color-text-secondary)]">{contact.phone}</p>
      </div>

      {/* 料金内訳 */}
      <div className="py-6 space-y-2 border-b border-[var(--color-border)]">
        <div className="flex justify-between text-sm">
          <span className="text-[var(--color-text-secondary)]">
            {t("activity.accommodationPrice")}
          </span>
          <span className="text-[var(--color-text-primary)]">
            ¥{formatPriceNumber(accommodationPrice)}
          </span>
        </div>
        {activityPrice > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-[var(--color-text-secondary)]">
              {t("activity.activityPrice")}
            </span>
            <span className="text-[var(--color-text-primary)]">
              ¥{formatPriceNumber(activityPrice)}
            </span>
          </div>
        )}
      </div>

      {/* 合計金額 */}
      <div className="pt-6">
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
