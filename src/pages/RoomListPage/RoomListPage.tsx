import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Container } from "../../components/layout/Container";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../components/ui/Tabs";
import { RoomList } from "../../components/features/room/RoomList";
import { PlanList } from "../../components/features/plan/PlanList";
import { useSearch } from "../../contexts/SearchContext";
import { mockRooms, mockPlans, mockHotels } from "../../data/mock";
import { formatDateJa, calculateNights } from "../../utils/date";

export function RoomListPage() {
  const { t, i18n } = useTranslation();
  const { filters } = useSearch();

  // フィルタリングされた部屋とプラン
  const filteredData = useMemo(() => {
    let rooms = mockRooms;
    let plans = mockPlans;

    // ホテルでフィルター
    if (filters.hotelId) {
      rooms = rooms.filter((room) => room.hotelId === filters.hotelId);
      const roomIds = new Set(rooms.map((r) => r.id));
      plans = plans.filter((plan) => roomIds.has(plan.roomId));
    }

    // 客室露天風呂でフィルター
    if (filters.hasPrivateOnsen !== null) {
      rooms = rooms.filter((room) => room.hasPrivateOnsen === filters.hasPrivateOnsen);
      const roomIds = new Set(rooms.map((r) => r.id));
      plans = plans.filter((plan) => roomIds.has(plan.roomId));
    }

    // 眺望タイプでフィルター
    if (filters.viewTypes.length > 0) {
      rooms = rooms.filter((room) => filters.viewTypes.includes(room.viewType));
      const roomIds = new Set(rooms.map((r) => r.id));
      plans = plans.filter((plan) => roomIds.has(plan.roomId));
    }

    // 部屋タイプでフィルター
    if (filters.roomTypes.length > 0) {
      rooms = rooms.filter((room) => filters.roomTypes.includes(room.type));
      const roomIds = new Set(rooms.map((r) => r.id));
      plans = plans.filter((plan) => roomIds.has(plan.roomId));
    }

    // 価格範囲でフィルター
    if (filters.priceRange.min !== null || filters.priceRange.max !== null) {
      plans = plans.filter((plan) => {
        const price = plan.basePrice;
        if (filters.priceRange.min !== null && price < filters.priceRange.min) return false;
        if (filters.priceRange.max !== null && price > filters.priceRange.max) return false;
        return true;
      });
      const planRoomIds = new Set(plans.map((p) => p.roomId));
      rooms = rooms.filter((room) => planRoomIds.has(room.id));
    }

    return { rooms, plans };
  }, [filters]);

  // 選択されたホテル情報
  const selectedHotel = filters.hotelId ? mockHotels.find((h) => h.id === filters.hotelId) : null;

  // 宿泊数
  const nights =
    filters.checkInDate && filters.checkOutDate
      ? calculateNights(filters.checkInDate, filters.checkOutDate)
      : 0;

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] pt-20">
      {/* ヘッダー */}
      <section className="bg-[var(--color-bg-white)] border-b border-[var(--color-border)]">
        <Container className="py-6">
          <h1 className="font-serif text-2xl sm:text-3xl text-[var(--color-text-primary)] mb-2">
            {selectedHotel ? selectedHotel.name : t("rooms.title")}
          </h1>

          {/* 検索条件サマリー */}
          {filters.checkInDate && filters.checkOutDate && (
            <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--color-text-secondary)]">
              <span>
                {i18n.language === "ja"
                  ? `${formatDateJa(filters.checkInDate)} 〜 ${formatDateJa(filters.checkOutDate)}`
                  : `${new Date(filters.checkInDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })} - ${new Date(filters.checkOutDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}`}
              </span>
              <span className="text-[var(--color-text-muted)]">|</span>
              <span>{t("booking.nights", { count: nights })}</span>
              <span className="text-[var(--color-text-muted)]">|</span>
              <span>
                {t("search.adults")} {filters.guests.adults}
                {filters.guests.children > 0 &&
                  `, ${t("search.children")} ${filters.guests.children}`}
              </span>
            </div>
          )}
        </Container>
      </section>

      {/* メインコンテンツ */}
      <Container className="py-8">
        <Tabs defaultValue="rooms" className="w-full">
          <TabsList className="mb-6 max-w-md">
            <TabsTrigger value="rooms">客室から探す ({filteredData.rooms.length})</TabsTrigger>
            <TabsTrigger value="plans">プランから探す ({filteredData.plans.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="rooms" className="mt-6">
            <RoomList
              rooms={filteredData.rooms}
              plans={filteredData.plans}
              checkInDate={filters.checkInDate}
              checkOutDate={filters.checkOutDate}
            />
          </TabsContent>

          <TabsContent value="plans" className="mt-6">
            <PlanList
              plans={filteredData.plans}
              rooms={filteredData.rooms}
              checkInDate={filters.checkInDate}
              checkOutDate={filters.checkOutDate}
            />
          </TabsContent>
        </Tabs>
      </Container>
    </div>
  );
}
