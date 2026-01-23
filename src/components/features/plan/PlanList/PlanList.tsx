import { PlanCard } from "../PlanCard";
import type { Plan, Room } from "../../../../types";

export interface PlanListProps {
  plans: Plan[];
  rooms: Room[];
  checkInDate: string | null;
  checkOutDate: string | null;
}

export function PlanList({ plans, rooms, checkInDate, checkOutDate }: PlanListProps) {
  // プランに対応する部屋を取得
  const getRoomForPlan = (roomId: string) => {
    return rooms.find((room) => room.id === roomId);
  };

  if (plans.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-[var(--color-text-muted)]">条件に合うプランが見つかりませんでした</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {plans.map((plan) => {
        const room = getRoomForPlan(plan.roomId);
        if (!room) return null;

        return (
          <PlanCard
            key={plan.id}
            plan={plan}
            room={room}
            checkInDate={checkInDate}
            checkOutDate={checkOutDate}
          />
        );
      })}
    </div>
  );
}
