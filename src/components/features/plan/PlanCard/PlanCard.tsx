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
            {plan.isOfficialExclusive && (
              <Badge variant="warning" size="sm">
                {t("plan.officialExclusive")}
              </Badge>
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

          {/* 特典（公式限定のみ表示） */}
          {plan.benefits.filter((b) => b.isOfficialExclusive).length > 0 && (
            <div className="mb-4">
              <p className="text-xs text-[var(--color-primary)] font-medium mb-1">
                {t("plan.benefits")}
              </p>
              <ul className="text-xs text-[var(--color-text-secondary)]">
                {plan.benefits
                  .filter((b) => b.isOfficialExclusive)
                  .slice(0, 2)
                  .map((benefit) => (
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
          )}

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
          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-semibold text-[var(--color-primary)]">
                ¥{formatPriceNumber(plan.basePrice)}
              </span>
              <span className="text-sm text-[var(--color-text-muted)]">
                〜{t("rooms.perNight")}
              </span>
            </div>
            <Link to={linkUrl}>
              <Button size="md">{t("plan.selectPlan")}</Button>
            </Link>
          </div>
        </CardContent>
      </div>
    </Card>
  );
});
