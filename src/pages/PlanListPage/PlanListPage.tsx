import { useMemo } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Container } from "../../components/layout/Container";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { PlanCard } from "../../components/features/plan/PlanCard";
import { mockRooms, mockPlans, mockHotels } from "../../data/mock";
import { getAssetPath } from "../../utils";

export function PlanListPage() {
  const { t, i18n } = useTranslation();
  const { roomId } = useParams<{ roomId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // URLパラメータから日付を取得
  const checkInDate = searchParams.get("checkIn");
  const checkOutDate = searchParams.get("checkOut");

  // データを取得
  const room = useMemo(() => mockRooms.find((r) => r.id === roomId), [roomId]);
  const plans = useMemo(() => mockPlans.filter((p) => p.roomId === roomId), [roomId]);
  const hotel = useMemo(
    () => (room ? mockHotels.find((h) => h.id === room.hotelId) : null),
    [room],
  );

  // 眺望の翻訳キー
  const viewTypeKey = room
    ? (`rooms.view${room.viewType.charAt(0).toUpperCase() + room.viewType.slice(1)}` as const)
    : "rooms.viewOcean";

  // プライマリ画像を取得
  const primaryImage = room?.images.find((img) => img.isPrimary) || room?.images[0];

  if (!room) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-[var(--color-bg-base)]">
        <div className="text-center">
          <h1 className="font-serif text-2xl text-[var(--color-text-primary)] mb-4">
            {t("planList.roomNotFound")}
          </h1>
          <Button onClick={() => navigate("/rooms")}>{t("planList.backToRooms")}</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] pt-20">
      {/* ヘッダー */}
      <section className="bg-[var(--color-bg-white)] border-b border-[var(--color-border)]">
        <Container className="py-4">
          <nav className="text-sm text-[var(--color-text-muted)]">
            <button onClick={() => navigate("/")} className="hover:text-[var(--color-primary)]">
              {t("nav.top")}
            </button>
            <span className="mx-2">/</span>
            <button
              onClick={() => navigate("/rooms")}
              className="hover:text-[var(--color-primary)]"
            >
              {t("nav.rooms")}
            </button>
            <span className="mx-2">/</span>
            <span className="text-[var(--color-text-primary)]">
              {i18n.language === "en" ? room.nameEn : room.name}
            </span>
          </nav>
        </Container>
      </section>

      <Container className="py-8">
        {/* 客室情報ヘッダー */}
        <div className="bg-[var(--color-bg-white)] rounded-[var(--radius-lg)] overflow-hidden mb-8">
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

            {/* 客室情報 */}
            <div className="flex-1 p-6">
              {hotel && <p className="text-sm text-[var(--color-text-muted)] mb-1">{hotel.name}</p>}
              <h1 className="font-serif text-2xl text-[var(--color-text-primary)] mb-3">
                {i18n.language === "en" ? room.nameEn : room.name}
              </h1>

              {/* 特徴タグ */}
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge size="sm">{t(viewTypeKey)}</Badge>
                <Badge size="sm">
                  {room.size}
                  {t("rooms.sqm")}
                </Badge>
                <Badge size="sm">{t("rooms.capacity", { count: room.capacity })}</Badge>
                {room.hasPrivateOnsen && (
                  <Badge variant="primary" size="sm">
                    {t("rooms.privateOnsen")}
                  </Badge>
                )}
              </div>

              {/* 説明文 */}
              <p className="text-sm text-[var(--color-text-secondary)]">
                {i18n.language === "en" ? room.descriptionEn : room.description}
              </p>
            </div>
          </div>
        </div>

        {/* プラン一覧 */}
        <div className="mb-6">
          <h2 className="font-serif text-xl text-[var(--color-text-primary)] mb-1">
            {t("planList.title")}
          </h2>
          <p className="text-sm text-[var(--color-text-muted)]">
            {plans.length}
            {t("planList.count")}
          </p>
        </div>

        {plans.length > 0 ? (
          <div className="space-y-6">
            {plans.map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                room={room}
                checkInDate={checkInDate}
                checkOutDate={checkOutDate}
              />
            ))}
          </div>
        ) : (
          <div className="bg-[var(--color-bg-white)] rounded-[var(--radius-lg)] p-8 text-center">
            <p className="text-[var(--color-text-secondary)]">{t("planList.noPlans")}</p>
          </div>
        )}
      </Container>
    </div>
  );
}
