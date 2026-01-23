import { RoomCard } from "../RoomCard";
import type { Room, Plan } from "../../../../types";

export interface RoomListProps {
  rooms: Room[];
  plans: Plan[];
  checkInDate: string | null;
  checkOutDate: string | null;
}

export function RoomList({ rooms, plans, checkInDate, checkOutDate }: RoomListProps) {
  // 部屋ごとにプランをグループ化
  const getPlansForRoom = (roomId: string) => {
    return plans.filter((plan) => plan.roomId === roomId);
  };

  if (rooms.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-[var(--color-text-muted)]">条件に合う客室が見つかりませんでした</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {rooms.map((room) => (
        <RoomCard
          key={room.id}
          room={room}
          plans={getPlansForRoom(room.id)}
          checkInDate={checkInDate}
          checkOutDate={checkOutDate}
        />
      ))}
    </div>
  );
}
