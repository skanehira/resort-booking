import { memo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Card, CardContent } from "../../../ui/Card";
import { Badge } from "../../../ui/Badge";
import { ImageGallery } from "../../../ui/ImageGallery/ImageGallery";
import { formatPriceNumber } from "../../../../utils";
import { mockHotels } from "../../../../data/mock";
import type { Room, Plan } from "../../../../types";

export interface RoomCardProps {
  room: Room;
  plans: Plan[];
  checkInDate: string | null;
  checkOutDate: string | null;
}

const INITIAL_PLAN_COUNT = 2;

interface PlanItemProps {
  plan: Plan;
  room: Room;
  checkInDate: string | null;
  checkOutDate: string | null;
  isLast: boolean;
  mealTypeLabels: Record<string, string>;
}

const PlanItem = memo(function PlanItem({
  plan,
  room,
  checkInDate,
  checkOutDate,
  isLast,
  mealTypeLabels,
}: PlanItemProps) {
  const { t, i18n } = useTranslation();
  const planName = i18n.language === "en" ? plan.nameEn : plan.name;

  return (
    <div className={`py-4 ${!isLast ? "border-b border-dashed border-[var(--color-border)]" : ""}`}>
      <h4 className="font-medium text-[var(--color-text-primary)] mb-2">{planName}</h4>
      <div className="flex flex-col gap-3">
        <div className="space-y-1 text-sm">
          <div className="flex items-center gap-2">
            <Badge size="sm" variant={plan.mealType === "none" ? "default" : "primary"}>
              {mealTypeLabels[plan.mealType]}
            </Badge>
            {plan.isOfficialExclusive && (
              <Badge size="sm" variant="warning">
                {t("plan.officialExclusive")}
              </Badge>
            )}
          </div>
          <p className="text-[var(--color-text-muted)]">
            <span className="font-medium">IN</span> {plan.checkInTime}〜
            <span className="ml-2 font-medium">OUT</span> {plan.checkOutTime}
          </p>
        </div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-xl font-semibold text-[var(--color-text-primary)]">
            ¥{formatPriceNumber(plan.basePrice)}
            <span className="text-sm font-normal text-[var(--color-text-muted)]">〜</span>
          </p>
          <Link
            to={`/rooms/${room.id}/plans/${plan.id}${checkInDate && checkOutDate ? `?checkIn=${checkInDate}&checkOut=${checkOutDate}` : ""}`}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] rounded-[var(--radius-md)] transition-colors whitespace-nowrap"
          >
            {t("rooms.detailAndReserve")}
          </Link>
        </div>
      </div>
    </div>
  );
});

export const RoomCard = memo(function RoomCard({
  room,
  plans,
  checkInDate,
  checkOutDate,
}: RoomCardProps) {
  const { t, i18n } = useTranslation();
  const [isExpanded, setIsExpanded] = useState(false);

  const roomName = i18n.language === "en" ? room.nameEn : room.name;
  const roomDescription = i18n.language === "en" ? room.descriptionEn : room.description;
  const isOfficialExclusive = plans.some((p) => p.isOfficialExclusive);
  const lowestPrice =
    plans.length > 0 ? Math.min(...plans.map((p) => p.basePrice)) : room.pricePerNight;
  const hotel = mockHotels.find((h) => h.id === room.hotelId);
  const viewTypeKey =
    `rooms.view${room.viewType.charAt(0).toUpperCase() + room.viewType.slice(1)}` as const;

  const mealTypeLabels: Record<string, string> = {
    breakfast: t("plan.mealBreakfast"),
    dinner: t("plan.mealDinner"),
    both: t("plan.mealBoth"),
    none: t("plan.mealNone"),
  };

  const visiblePlans = isExpanded ? plans : plans.slice(0, INITIAL_PLAN_COUNT);
  const hasMorePlans = plans.length > INITIAL_PLAN_COUNT;
  const remainingCount = plans.length - INITIAL_PLAN_COUNT;

  // 公式限定バッジコンポーネント
  const OfficialExclusiveBadge = () => (
    <div className="absolute top-4 left-4 z-10">
      <span
        className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-full
                   bg-gradient-to-r from-[#2d2419] to-[#3d3225] text-[#e8d5b5]
                   border border-[#c9a96e]/30 shadow-md"
      >
        <svg className="w-3 h-3 mr-1.5 text-[#c9a96e]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        {t("plan.officialExclusive")}
      </span>
    </div>
  );

  // 部屋情報コンポーネント
  const RoomInfo = ({ className = "" }: { className?: string }) => (
    <CardContent className={`p-5 flex flex-col ${className}`}>
      {hotel && (
        <p className="text-xs text-[var(--color-text-muted)] mb-1">
          {i18n.language === "en" ? hotel.nameEn : hotel.name}
        </p>
      )}
      <h3 className="font-serif text-xl text-[var(--color-text-primary)] mb-2">{roomName}</h3>
      <div className="flex flex-wrap gap-2 mb-3">
        <Badge size="sm">{t(viewTypeKey)}</Badge>
        <Badge size="sm">
          {room.size}
          {t("rooms.sqm")}
        </Badge>
        <Badge size="sm">{t("rooms.capacity", { count: room.capacity })}</Badge>
        {room.hasPrivateOnsen && <Badge size="sm">{t("rooms.privateOnsen")}</Badge>}
      </div>
      <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2 lg:line-clamp-4 mb-4">
        {roomDescription}
      </p>
      <div className="mt-auto">
        <span className="text-2xl font-semibold text-[var(--color-primary)]">
          ¥{formatPriceNumber(lowestPrice)}
        </span>
        <span className="text-sm text-[var(--color-text-muted)]">〜{t("rooms.perNight")}</span>
      </div>
    </CardContent>
  );

  // プラン一覧コンポーネント
  const PlanList = ({ className = "" }: { className?: string }) => (
    <div className={`flex flex-col ${className}`}>
      {visiblePlans.map((plan, index) => (
        <PlanItem
          key={plan.id}
          plan={plan}
          room={room}
          checkInDate={checkInDate}
          checkOutDate={checkOutDate}
          isLast={index === visiblePlans.length - 1 && !hasMorePlans}
          mealTypeLabels={mealTypeLabels}
        />
      ))}
      {hasMorePlans && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-2 py-3 text-[var(--color-primary)] font-medium hover:bg-[var(--color-primary)]/5 transition-colors flex items-center justify-center gap-2 border-t border-[var(--color-border)]"
        >
          {isExpanded ? (
            <>
              {t("rooms.closePlans")}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 15l7-7 7 7"
                />
              </svg>
            </>
          ) : (
            <>
              {t("rooms.showMorePlans", { count: remainingCount })}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </>
          )}
        </button>
      )}
    </div>
  );

  return (
    <Card
      padding="none"
      className={`overflow-hidden ${
        isOfficialExclusive
          ? "ring-2 ring-[#c9a96e]/40 bg-gradient-to-br from-[#faf9f6] to-[#f5f0e8]"
          : ""
      }`}
    >
      {/* ===== PC用レイアウト: 縦構造（全幅画像 → 下部グリッド） ===== */}

      {/* PC用: 全幅画像セクション */}
      <div className="hidden lg:block relative">
        <ImageGallery
          images={room.images}
          className="[&>div:first-child]:aspect-[21/9] [&>div:last-child]:px-4 [&>div:last-child]:py-3"
        />
        {isOfficialExclusive && <OfficialExclusiveBadge />}
      </div>

      {/* PC用: 下部グリッド（部屋情報 | プラン） */}
      <div className="hidden lg:flex lg:flex-row border-t border-[var(--color-border)]">
        <div className="lg:w-1/2 lg:border-r lg:border-[var(--color-border)]">
          <RoomInfo className="flex-1" />
        </div>
        <div className="lg:w-1/2 p-4">
          <PlanList />
        </div>
      </div>

      {/* ===== スマホ用レイアウト: 既存の縦型 ===== */}

      {/* スマホ用: 画像セクション */}
      <div className="lg:hidden relative">
        <ImageGallery
          images={room.images}
          className="[&>div:first-child]:mb-2 [&>div:last-child]:px-4 [&>div:last-child]:pb-2"
        />
        {isOfficialExclusive && <OfficialExclusiveBadge />}
      </div>

      {/* スマホ用: 部屋情報 */}
      <div className="lg:hidden">
        <RoomInfo />
      </div>

      {/* スマホ用: プラン展開ボタンとプラン一覧 */}
      <div className="lg:hidden">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full py-4 px-5 border-t border-[var(--color-border)] text-[var(--color-primary)] font-medium hover:bg-[var(--color-primary)]/5 transition-colors flex items-center justify-center gap-2"
        >
          {isExpanded ? (
            <>
              {t("rooms.closePlans")}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 15l7-7 7 7"
                />
              </svg>
            </>
          ) : (
            <>
              {t("rooms.viewAllPlans", { count: plans.length })}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </>
          )}
        </button>
        {isExpanded && (
          <div className="border-t border-[var(--color-border)] px-5">
            {plans.map((plan, index) => (
              <PlanItem
                key={plan.id}
                plan={plan}
                room={room}
                checkInDate={checkInDate}
                checkOutDate={checkOutDate}
                isLast={index === plans.length - 1}
                mealTypeLabels={mealTypeLabels}
              />
            ))}
          </div>
        )}
      </div>
    </Card>
  );
});
