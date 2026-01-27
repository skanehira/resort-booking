import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  getDaysInMonth,
  getFirstDayOfMonth,
  formatDate,
  isPastDate,
  getToday,
} from "../../../utils/date";
import { formatPrice } from "../../../utils/price";
import type { Availability } from "../../../types";

export interface CalendarProps {
  selectedDate: string | null;
  onDateSelect: (date: string) => void;
  availability?: Availability[];
  minDate?: Date;
  disabledDates?: string[];
  selectedCheckInDate?: string | null;
  selectedCheckOutDate?: string | null;
}

interface CalendarDay {
  date: Date;
  dateStr: string;
  dayOfMonth: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isPast: boolean;
  isSelected: boolean;
  isCheckIn: boolean;
  isCheckOut: boolean;
  isDisabled: boolean;
  availability?: Availability;
}

export function Calendar({
  selectedDate,
  onDateSelect,
  availability = [],
  minDate,
  disabledDates = [],
  selectedCheckInDate,
  selectedCheckOutDate,
}: CalendarProps) {
  const { i18n } = useTranslation();
  const today = getToday();
  const [currentMonth, setCurrentMonth] = useState(() => {
    if (selectedDate) {
      return new Date(selectedDate);
    }
    return today;
  });

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const weekDays = useMemo(() => {
    return i18n.language === "ja"
      ? ["日", "月", "火", "水", "木", "金", "土"]
      : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  }, [i18n.language]);

  const availabilityMap = useMemo(() => {
    const map = new Map<string, Availability>();
    availability.forEach((a) => map.set(a.date, a));
    return map;
  }, [availability]);

  const calendarDays = useMemo((): CalendarDay[] => {
    const days: CalendarDay[] = [];
    const daysInMonth = getDaysInMonth(year, month);
    const firstDayOfMonth = getFirstDayOfMonth(year, month);

    // 前月の日付を追加
    const prevMonth = month === 0 ? 11 : month - 1;
    const prevYear = month === 0 ? year - 1 : year;
    const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);

    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      const date = new Date(prevYear, prevMonth, daysInPrevMonth - i);
      const dateStr = formatDate(date);
      days.push({
        date,
        dateStr,
        dayOfMonth: daysInPrevMonth - i,
        isCurrentMonth: false,
        isToday: false,
        isPast: true,
        isSelected: false,
        isCheckIn: false,
        isCheckOut: false,
        isDisabled: true,
        availability: undefined,
      });
    }

    // 当月の日付を追加
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateStr = formatDate(date);
      const isToday = dateStr === formatDate(today);
      const isPast = isPastDate(date);
      const minDateStr = minDate ? formatDate(minDate) : formatDate(today);
      const isBeforeMinDate = dateStr < minDateStr;
      const isDisabledDate = disabledDates.includes(dateStr);
      const avail = availabilityMap.get(dateStr);
      const isUnavailable = avail ? !avail.isAvailable : false;
      const isCheckIn = dateStr === selectedCheckInDate;
      const isCheckOut = dateStr === selectedCheckOutDate;

      days.push({
        date,
        dateStr,
        dayOfMonth: day,
        isCurrentMonth: true,
        isToday,
        isPast,
        isSelected: dateStr === selectedDate || isCheckIn || isCheckOut,
        isCheckIn,
        isCheckOut,
        isDisabled: isPast || isBeforeMinDate || isDisabledDate || isUnavailable,
        availability: avail,
      });
    }

    // 次月の日付を追加（6週間分になるように）
    const remainingDays = 42 - days.length;
    const nextMonth = month === 11 ? 0 : month + 1;
    const nextYear = month === 11 ? year + 1 : year;

    for (let day = 1; day <= remainingDays; day++) {
      const date = new Date(nextYear, nextMonth, day);
      const dateStr = formatDate(date);
      days.push({
        date,
        dateStr,
        dayOfMonth: day,
        isCurrentMonth: false,
        isToday: false,
        isPast: false,
        isSelected: false,
        isCheckIn: false,
        isCheckOut: false,
        isDisabled: true,
        availability: undefined,
      });
    }

    return days;
  }, [
    year,
    month,
    today,
    selectedDate,
    minDate,
    disabledDates,
    availabilityMap,
    selectedCheckInDate,
    selectedCheckOutDate,
  ]);

  const goToPrevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const canGoPrev = useMemo(() => {
    const prevMonth = new Date(year, month - 1, 1);
    return prevMonth >= new Date(today.getFullYear(), today.getMonth(), 1);
  }, [year, month, today]);

  const monthYearLabel = useMemo(() => {
    return currentMonth.toLocaleDateString(i18n.language === "ja" ? "ja-JP" : "en-US", {
      year: "numeric",
      month: "long",
    });
  }, [currentMonth, i18n.language]);

  return (
    <div className="w-full">
      {/* ヘッダー */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={goToPrevMonth}
          disabled={!canGoPrev}
          className="p-2 rounded-full hover:bg-[var(--color-bg-cream)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="前月"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <h3 className="font-medium text-[var(--color-text-primary)]">{monthYearLabel}</h3>
        <button
          type="button"
          onClick={goToNextMonth}
          className="p-2 rounded-full hover:bg-[var(--color-bg-cream)] transition-colors"
          aria-label="次月"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* 曜日ヘッダー */}
      <div className="grid grid-cols-7 mb-2">
        {weekDays.map((day, index) => (
          <div
            key={day}
            className={`text-center text-xs font-medium py-2 ${
              index === 0
                ? "text-[var(--color-error)]"
                : index === 6
                  ? "text-[#5a7899]"
                  : "text-[var(--color-text-muted)]"
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* 日付グリッド */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, index) => {
          const dayOfWeek = index % 7;
          const isSunday = dayOfWeek === 0;
          const isSaturday = dayOfWeek === 6;

          return (
            <button
              type="button"
              key={day.dateStr}
              onClick={() => !day.isDisabled && onDateSelect(day.dateStr)}
              disabled={day.isDisabled}
              className={`
                relative flex flex-col items-center justify-start p-1 min-h-[60px] rounded-[var(--radius-md)] transition-all
                ${day.isCurrentMonth ? "" : "opacity-30"}
                ${day.isSelected ? "bg-[var(--color-primary)] text-white" : ""}
                ${!day.isSelected && !day.isDisabled ? "hover:bg-[var(--color-bg-cream)]" : ""}
                ${day.isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}
                ${day.isToday && !day.isSelected ? "ring-1 ring-[var(--color-primary)]" : ""}
              `}
            >
              <span
                className={`
                  text-sm font-medium
                  ${day.isSelected ? "text-white" : ""}
                  ${!day.isSelected && isSunday ? "text-[var(--color-error)]" : ""}
                  ${!day.isSelected && isSaturday ? "text-[#5a7899]" : ""}
                  ${!day.isSelected && !isSunday && !isSaturday ? "text-[var(--color-text-primary)]" : ""}
                `}
              >
                {day.dayOfMonth}
              </span>
              {day.availability && day.isCurrentMonth && !day.isPast && (
                <>
                  <span
                    className={`
                      text-[10px] mt-0.5
                      ${day.isSelected ? "text-white/80" : "text-[var(--color-primary)]"}
                    `}
                  >
                    {formatPrice(day.availability.price)}
                  </span>
                  {day.availability.remainingRooms >= 1 && day.availability.remainingRooms <= 4 && (
                    <span
                      className={`
                        text-[10px]
                        ${day.isSelected ? "text-white/80" : "text-[var(--color-warning)]"}
                      `}
                    >
                      空室{day.availability.remainingRooms}
                    </span>
                  )}
                </>
              )}
              {day.availability && !day.availability.isAvailable && day.isCurrentMonth && (
                <span className="text-[10px] mt-0.5 text-[var(--color-text-muted)]">満室</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
