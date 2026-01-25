import { useMemo } from "react";
import { mockPlans, mockRooms } from "../data/mock";
import type { Availability } from "../types";

/**
 * 施設ID（または全施設）に基づいて、日付ごとの空室情報を集約するフック
 * - 施設未選択時: 全プランから日付ごとの最安値を算出
 * - 施設選択時: その施設のプランから日付ごとの最安値を算出
 */
export function useAvailabilityByDate(hotelId: string | null): Availability[] {
  return useMemo(() => {
    // 対象プランをフィルタリング
    const targetPlans = hotelId
      ? mockPlans.filter((plan) => {
          const room = mockRooms.find((r) => r.id === plan.roomId);
          return room?.hotelId === hotelId;
        })
      : mockPlans;

    // 日付ごとに集約
    const dateMap = new Map<string, { prices: number[]; rooms: number[]; available: boolean[] }>();

    for (const plan of targetPlans) {
      for (const avail of plan.availability) {
        const existing = dateMap.get(avail.date) || {
          prices: [],
          rooms: [],
          available: [],
        };
        existing.prices.push(avail.price);
        existing.rooms.push(avail.remainingRooms);
        existing.available.push(avail.isAvailable);
        dateMap.set(avail.date, existing);
      }
    }

    // 集約結果を生成
    return Array.from(dateMap.entries()).map(([date, data]) => {
      const availableIndices = data.available.map((a, i) => (a ? i : -1)).filter((i) => i >= 0);
      const hasAvailable = availableIndices.length > 0;

      return {
        date,
        isAvailable: hasAvailable,
        remainingRooms: hasAvailable ? Math.max(...availableIndices.map((i) => data.rooms[i])) : 0,
        price: hasAvailable ? Math.min(...availableIndices.map((i) => data.prices[i])) : 0,
      };
    });
  }, [hotelId]);
}
