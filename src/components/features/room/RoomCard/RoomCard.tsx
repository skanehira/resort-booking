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
  const { t, i18n } = useTranslation();

  // 言語に応じた部屋名・説明文
  const roomName = i18n.language === "en" ? room.nameEn : room.name;
  const roomDescription = i18n.language === "en" ? room.descriptionEn : room.description;

  // 公式限定プランがあるか
  const isOfficialExclusive = plans.some((p) => p.isOfficialExclusive);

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
    <Card
      hover
      className={`group overflow-hidden ${
        isOfficialExclusive
          ? "ring-2 ring-[#c9a96e]/40 bg-gradient-to-br from-[#faf9f6] to-[#f5f0e8]"
          : ""
      }`}
    >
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
          {/* 公式限定バッジ（高級感デザイン） */}
          {isOfficialExclusive && (
            <div className="absolute top-4 left-4">
              <span
                className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-full
                           bg-gradient-to-r from-[#2d2419] to-[#3d3225] text-[#e8d5b5]
                           border border-[#c9a96e]/30 shadow-md"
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
            </div>
          )}
        </div>

        {/* コンテンツ */}
        <CardContent className="p-5 flex flex-col h-full">
          {/* ホテル名 */}
          {hotel && (
            <p className="text-xs text-[var(--color-text-muted)] mb-1">
              {i18n.language === "en" ? hotel.nameEn : hotel.name}
            </p>
          )}
          {/* 部屋名 */}
          <h3 className="font-serif text-xl text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-primary)] transition-colors">
            {roomName}
          </h3>

          {/* 特徴タグ */}
          <div className="flex flex-wrap gap-2 mb-3">
            <Badge size="sm">{t(viewTypeKey)}</Badge>
            <Badge size="sm">
              {room.size}
              {t("rooms.sqm")}
            </Badge>
            <Badge size="sm">{t("rooms.capacity", { count: room.capacity })}</Badge>
            {room.hasPrivateOnsen && <Badge size="sm">{t("rooms.privateOnsen")}</Badge>}
          </div>

          {/* 説明文（flex-1で可変高さ） */}
          <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2 mb-4 flex-1">
            {roomDescription}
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
