import { memo } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Card, CardImage, CardContent } from "../../../ui/Card";
import { Badge } from "../../../ui/Badge";
import { formatPriceNumber, getAssetPath } from "../../../../utils";
import { mockHotels } from "../../../../data/mock";
import type { Room, Plan } from "../../../../types";

export interface RoomCardProps {
  room: Room;
  plans: Plan[];
  checkInDate: string | null;
  checkOutDate: string | null;
}

export const RoomCard = memo(function RoomCard({
  room,
  plans,
  checkInDate,
  checkOutDate,
}: RoomCardProps) {
  const { t } = useTranslation();

  // 最安値を計算
  const lowestPrice =
    plans.length > 0 ? Math.min(...plans.map((p) => p.basePrice)) : room.pricePerNight;

  // プライマリ画像を取得
  const primaryImage = room.images.find((img) => img.isPrimary) || room.images[0];

  // ホテル名を取得
  const hotel = mockHotels.find((h) => h.id === room.hotelId);

  // 眺望の翻訳キー
  const viewTypeKey =
    `rooms.view${room.viewType.charAt(0).toUpperCase() + room.viewType.slice(1)}` as const;

  return (
    <Card hover className="group overflow-hidden">
      <Link
        to={`/rooms/${room.id}/plans${checkInDate && checkOutDate ? `?checkIn=${checkInDate}&checkOut=${checkOutDate}` : ""}`}
        className="block"
      >
        {/* 画像 */}
        <div className="relative overflow-hidden">
          <CardImage
            src={getAssetPath(primaryImage?.url || "/images/rooms/placeholder.jpg")}
            alt={primaryImage?.alt || room.name}
            aspectRatio="wide"
            className="transition-transform duration-500 group-hover:scale-105"
          />
          {/* オーバーレイ情報 */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            {room.hasPrivateOnsen && (
              <Badge variant="primary" size="md">
                {t("rooms.privateOnsen")}
              </Badge>
            )}
          </div>
          {/* 公式限定バッジ */}
          {plans.some((p) => p.isOfficialExclusive) && (
            <div className="absolute top-4 right-4">
              <Badge variant="warning" size="md">
                {t("plan.officialExclusive")}
              </Badge>
            </div>
          )}
        </div>

        {/* コンテンツ */}
        <CardContent className="p-5 flex flex-col h-full">
          {/* ホテル名 */}
          {hotel && <p className="text-xs text-[var(--color-text-muted)] mb-1">{hotel.name}</p>}
          {/* 部屋名 */}
          <h3 className="font-serif text-xl text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-primary)] transition-colors">
            {room.name}
          </h3>

          {/* 特徴タグ */}
          <div className="flex flex-wrap gap-2 mb-3">
            <Badge size="sm">{t(viewTypeKey)}</Badge>
            <Badge size="sm">
              {room.size}
              {t("rooms.sqm")}
            </Badge>
            <Badge size="sm">{t("rooms.capacity", { count: room.capacity })}</Badge>
          </div>

          {/* 説明文（flex-1で可変高さ） */}
          <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2 mb-4 flex-1">
            {room.description}
          </p>

          {/* 価格とCTA（常に下端に固定） */}
          <div className="flex items-center gap-4 mt-auto">
            <div className="flex-1">
              <span className="text-2xl font-semibold text-[var(--color-primary)]">
                ¥{formatPriceNumber(lowestPrice)}
              </span>
              <span className="text-sm text-[var(--color-text-muted)]">
                〜{t("rooms.perNight")}
              </span>
            </div>
            <span className="text-sm font-medium text-[var(--color-primary)] group-hover:underline flex-shrink-0">
              {t("rooms.viewPlans")} →
            </span>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
});
