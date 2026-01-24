import { memo } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Card, CardContent } from "../../../ui/Card";
import { Badge } from "../../../ui/Badge";
import { Button } from "../../../ui/Button";
import { formatPriceNumber, getAssetPath } from "../../../../utils";
import type { Plan, Room } from "../../../../types";

export interface PlanCardProps {
  plan: Plan;
  room: Room;
  checkInDate: string | null;
  checkOutDate: string | null;
}

export const PlanCard = memo(function PlanCard({
  plan,
  room,
  checkInDate,
  checkOutDate,
}: PlanCardProps) {
  const { t } = useTranslation();

  // 食事タイプの翻訳
  const mealTypeLabels: Record<string, string> = {
    breakfast: t("plan.mealBreakfast"),
    dinner: t("plan.mealDinner"),
    both: t("plan.mealBoth"),
    none: t("plan.mealNone"),
  };

  // プライマリ画像を取得
  const primaryImage = plan.images.find((img) => img.isPrimary) || plan.images[0];

  const linkUrl = `/rooms/${room.id}/plans/${plan.id}${checkInDate && checkOutDate ? `?checkIn=${checkInDate}&checkOut=${checkOutDate}` : ""}`;

  return (
    <Card variant="outlined" className="overflow-hidden">
      <div className="flex flex-col md:flex-row">
        {/* 画像 */}
        {primaryImage && (
          <div className="md:w-1/3 aspect-video md:aspect-auto">
            <img
              src={getAssetPath(primaryImage.url)}
              alt={primaryImage.alt}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* コンテンツ */}
        <CardContent className="flex-1 p-5">
          {/* バッジ */}
          <div className="flex flex-wrap gap-2 mb-3">
            {plan.planType === "official-exclusive" && (
              <span
                className="inline-flex items-center px-3 py-1 text-xs font-medium rounded-full
                             bg-gradient-to-r from-[#2d2419] to-[#3d3225] text-[#e8d5b5]
                             border border-[#c9a96e]/30 shadow-sm"
              >
                <svg
                  className="w-3 h-3 mr-1.5 text-[#c9a96e]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {t("plan.officialExclusive")}
              </span>
            )}
            {plan.planType === "official-benefits" && (
              <span
                className="inline-flex items-center px-3 py-1 text-xs font-medium rounded-full
                             bg-gradient-to-r from-[#2d2419] to-[#3d3225] text-[#e8d5b5]
                             border border-[#c9a96e]/30 shadow-sm"
              >
                <svg
                  className="w-3 h-3 mr-1.5 text-[#c9a96e]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {t("plan.officialBenefits")}
              </span>
            )}
            <Badge variant="default" size="sm">
              {mealTypeLabels[plan.mealType]}
            </Badge>
          </div>

          {/* プラン名 */}
          <h4 className="font-medium text-lg text-[var(--color-text-primary)] mb-2">{plan.name}</h4>

          {/* 説明文 */}
          <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2 mb-3">
            {plan.description}
          </p>

          {/* 特典 */}
          {(() => {
            const benefitsToShow =
              plan.planType === "official-exclusive"
                ? plan.benefits.filter((b) => b.isOfficialExclusive)
                : plan.planType === "official-benefits"
                  ? plan.benefits
                  : [];
            return benefitsToShow.length > 0 ? (
              <div className="mb-4">
                <p className="text-xs text-[var(--color-primary)] font-medium mb-1">
                  {t("plan.benefits")}
                </p>
                <ul className="text-xs text-[var(--color-text-secondary)]">
                  {benefitsToShow.slice(0, 2).map((benefit) => (
                    <li key={benefit.id} className="flex items-center gap-1">
                      <svg
                        className="w-4 h-4 text-[var(--color-primary)] flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {benefit.title}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null;
          })()}

          {/* チェックイン・アウト時間 */}
          <div className="flex gap-4 text-xs text-[var(--color-text-muted)] mb-4">
            <span>
              {t("plan.checkIn")} {plan.checkInTime}
            </span>
            <span>
              {t("plan.checkOut")} {plan.checkOutTime}
            </span>
          </div>

          {/* 価格とCTA */}
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <span className="text-2xl font-semibold text-[var(--color-primary)]">
                ¥{formatPriceNumber(plan.basePrice)}
              </span>
              <span className="text-sm text-[var(--color-text-muted)]">
                〜{t("rooms.perNight")}
              </span>
            </div>
            <Link to={linkUrl} className="flex-shrink-0">
              <Button size="md">{t("plan.viewDetails")}</Button>
            </Link>
          </div>
        </CardContent>
      </div>
    </Card>
  );
});
