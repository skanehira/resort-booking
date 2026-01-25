import { useMemo, useEffect, useState, useCallback } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Container } from "../../components/layout/Container";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "../../components/ui/Accordion";
import { AmenityList } from "../../components/features/room/AmenityList";
import { DateSelectionModal } from "../../components/features/booking/DateSelectionModal";
import { useBooking } from "../../contexts/BookingContext";
import { mockRooms, mockPlans, mockHotels } from "../../data/mock";
import { formatDateJa, calculateNights } from "../../utils/date";
import { formatPriceNumber, calculateTotalPrice } from "../../utils/price";

export function PlanDetailPage() {
  const { t, i18n } = useTranslation();
  const { roomId, planId } = useParams<{ roomId: string; planId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setRoom, setPlan, setHotel, setDates, booking } = useBooking();
  const [showDateModal, setShowDateModal] = useState(false);

  // URLパラメータから日付を取得
  const checkInDate = searchParams.get("checkIn") || booking.checkInDate;
  const checkOutDate = searchParams.get("checkOut") || booking.checkOutDate;

  // データを取得
  const room = useMemo(() => mockRooms.find((r) => r.id === roomId), [roomId]);
  const plan = useMemo(() => mockPlans.find((p) => p.id === planId), [planId]);
  const hotel = useMemo(
    () => (room ? mockHotels.find((h) => h.id === room.hotelId) : null),
    [room],
  );

  // 宿泊数
  const nights = checkInDate && checkOutDate ? calculateNights(checkInDate, checkOutDate) : 1;

  // 合計金額を計算
  const totalPrice = useMemo(() => {
    if (!plan) return 0;
    return calculateTotalPrice(plan.basePrice, nights, booking.guests);
  }, [plan, nights, booking.guests]);

  // 食事タイプの翻訳
  const mealTypeLabels: Record<string, string> = {
    breakfast: t("plan.mealBreakfast"),
    dinner: t("plan.mealDinner"),
    both: t("plan.mealBoth"),
    none: t("plan.mealNone"),
  };

  // 眺望の翻訳キー
  const viewTypeKey = room
    ? (`rooms.view${room.viewType.charAt(0).toUpperCase() + room.viewType.slice(1)}` as const)
    : "rooms.viewOcean";

  // 日付選択モーダルでの確定処理
  const handleDateConfirm = useCallback(
    (newCheckInDate: string, newCheckOutDate: string) => {
      setShowDateModal(false);
      if (room && plan && hotel) {
        setRoom(room);
        setPlan(plan);
        setHotel(hotel);
        setDates(newCheckInDate, newCheckOutDate);
        const params = new URLSearchParams();
        params.set("roomId", room.id);
        params.set("planId", plan.id);
        params.set("checkIn", newCheckInDate);
        params.set("checkOut", newCheckOutDate);
        navigate(`/booking?${params.toString()}`);
      }
    },
    [room, plan, hotel, setRoom, setPlan, setHotel, setDates, navigate],
  );

  // 予約ボタン押下時
  const handleBooking = useCallback(() => {
    if (!checkInDate || !checkOutDate) {
      setShowDateModal(true);
      return;
    }
    if (room && plan && hotel) {
      setRoom(room);
      setPlan(plan);
      setHotel(hotel);
      setDates(checkInDate, checkOutDate);
      const params = new URLSearchParams();
      params.set("roomId", room.id);
      params.set("planId", plan.id);
      params.set("checkIn", checkInDate);
      params.set("checkOut", checkOutDate);
      navigate(`/booking?${params.toString()}`);
    }
  }, [
    checkInDate,
    checkOutDate,
    room,
    plan,
    hotel,
    setRoom,
    setPlan,
    setHotel,
    setDates,
    navigate,
  ]);

  // コンテキストの初期化
  useEffect(() => {
    if (room && plan && hotel) {
      setRoom(room);
      setPlan(plan);
      setHotel(hotel);
      if (checkInDate && checkOutDate) {
        setDates(checkInDate, checkOutDate);
      }
    }
  }, [room, plan, hotel, checkInDate, checkOutDate, setRoom, setPlan, setHotel, setDates]);

  if (!room || !plan) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-[var(--color-bg-base)]">
        <div className="text-center">
          <h1 className="font-serif text-2xl text-[var(--color-text-primary)] mb-4">
            {t("planDetail.planNotFound")}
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
              {i18n.language === "en" ? plan.nameEn : plan.name}
            </span>
          </nav>
        </Container>
      </section>

      <Container className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* メインコンテンツ */}
          <div className="lg:col-span-2">
            {/* プラン情報 */}
            <div className="bg-[var(--color-bg-white)] rounded-[var(--radius-lg)] p-6 mb-6">
              {/* バッジ */}
              <div className="flex flex-wrap gap-2 mb-4">
                {plan.isOfficialExclusive && (
                  <Badge variant="warning" size="md">
                    {t("plan.officialExclusive")}
                  </Badge>
                )}
                <Badge variant="default" size="md">
                  {mealTypeLabels[plan.mealType]}
                </Badge>
              </div>

              {/* プラン名 */}
              <h1 className="font-serif text-2xl sm:text-3xl text-[var(--color-text-primary)] mb-4">
                {i18n.language === "en" ? plan.nameEn : plan.name}
              </h1>

              {/* 説明文 */}
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
                {i18n.language === "en" ? plan.descriptionEn : plan.description}
              </p>

              {/* チェックイン・アウト */}
              <div className="flex gap-6 text-sm text-[var(--color-text-secondary)] mb-6">
                <div>
                  <span className="text-[var(--color-text-muted)]">{t("plan.checkIn")}: </span>
                  {plan.checkInTime}
                </div>
                <div>
                  <span className="text-[var(--color-text-muted)]">{t("plan.checkOut")}: </span>
                  {plan.checkOutTime}
                </div>
              </div>

              {/* 特典 */}
              {plan.benefits.length > 0 && (
                <div className="border-t border-[var(--color-border)] pt-6">
                  <h2 className="font-medium text-lg text-[var(--color-text-primary)] mb-4">
                    {t("plan.benefits")}
                  </h2>
                  <ul className="space-y-3">
                    {plan.benefits.map((benefit) => (
                      <li key={benefit.id} className="flex gap-3">
                        <svg
                          className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5"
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
                        <div>
                          <p className="font-medium text-[var(--color-text-primary)]">
                            {i18n.language === "en" ? benefit.titleEn : benefit.title}
                            {benefit.isOfficialExclusive && (
                              <span className="ml-2 text-xs text-[var(--color-warning)]">
                                {t("plan.officialExclusive")}
                              </span>
                            )}
                          </p>
                          <p className="text-sm text-[var(--color-text-secondary)]">
                            {i18n.language === "en" ? benefit.descriptionEn : benefit.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* 客室情報 */}
            <div className="bg-[var(--color-bg-white)] rounded-[var(--radius-lg)] p-6 mb-6">
              {hotel && (
                <p className="text-sm text-[var(--color-text-muted)] mb-1">
                  {i18n.language === "en" ? hotel.nameEn : hotel.name}
                </p>
              )}
              <h2 className="font-serif text-xl text-[var(--color-text-primary)] mb-4">
                {i18n.language === "en" ? room.nameEn : room.name}
              </h2>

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
              <p className="text-sm text-[var(--color-text-secondary)] mb-6">
                {i18n.language === "en" ? room.descriptionEn : room.description}
              </p>

              {/* アメニティ */}
              <Accordion type="multiple" defaultValue={["amenities", "cancellation"]}>
                <AccordionItem value="amenities">
                  <AccordionTrigger value="amenities">{t("rooms.amenities")}</AccordionTrigger>
                  <AccordionContent value="amenities">
                    <AmenityList amenities={room.amenities} />
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="cancellation">
                  <AccordionTrigger value="cancellation">
                    {t("plan.cancellationPolicy")}
                  </AccordionTrigger>
                  <AccordionContent value="cancellation">
                    <p className="text-sm">
                      {i18n.language === "en" ? plan.cancellationPolicyEn : plan.cancellationPolicy}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {/* サイドバー（予約サマリー） */}
          <div className="lg:col-span-1">
            <div className="bg-[var(--color-bg-white)] rounded-[var(--radius-lg)] p-6 sticky top-24">
              <h2 className="font-medium text-lg text-[var(--color-text-primary)] mb-4">
                {t("booking.summary")}
              </h2>

              {/* 施設名 */}
              {hotel && (
                <p className="text-sm text-[var(--color-text-muted)] mb-2">
                  {i18n.language === "en" ? hotel.nameEn : hotel.name}
                </p>
              )}

              {/* 日程 */}
              {checkInDate && checkOutDate && (
                <div className="border-t border-[var(--color-border)] py-4">
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {i18n.language === "ja"
                      ? `${formatDateJa(checkInDate)} 〜 ${formatDateJa(checkOutDate)}`
                      : `${new Date(checkInDate).toLocaleDateString("en-US")} - ${new Date(checkOutDate).toLocaleDateString("en-US")}`}
                  </p>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {t("booking.nights", { count: nights })}
                  </p>
                </div>
              )}

              {/* 人数 */}
              <div className="border-t border-[var(--color-border)] py-4">
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {t("search.adults")} {booking.guests.adults}
                  {t("booking.guestSuffix")}
                  {booking.guests.children > 0 &&
                    ` / ${t("search.children")} ${booking.guests.children}${t("booking.guestSuffix")}`}
                </p>
              </div>

              {/* 料金 */}
              <div className="border-t border-[var(--color-border)] pt-4">
                <div className="flex justify-between items-end mb-4">
                  <span className="text-[var(--color-text-secondary)]">
                    {t("booking.totalPrice")}
                  </span>
                  <div className="text-right">
                    <span className="text-2xl font-semibold text-[var(--color-primary)]">
                      ¥{formatPriceNumber(totalPrice)}
                    </span>
                    <p className="text-xs text-[var(--color-text-muted)]">{t("common.tax")}</p>
                  </div>
                </div>

                <Button size="lg" fullWidth onClick={handleBooking}>
                  {t("plan.selectPlan")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* 日付選択モーダル */}
      <DateSelectionModal
        isOpen={showDateModal}
        onClose={() => setShowDateModal(false)}
        onConfirm={handleDateConfirm}
        hotelId={room?.hotelId}
        initialCheckInDate={checkInDate}
        initialCheckOutDate={checkOutDate}
      />
    </div>
  );
}
