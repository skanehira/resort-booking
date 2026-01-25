import { useState, useMemo, useEffect } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { Button } from "../../../ui/Button";
import type { Activity, ActivityReservation, ActivityCategory } from "../../../../types";
import { formatPriceNumber } from "../../../../utils/price";

export interface ActivitySelectionProps {
  activities: Activity[];
  selectedActivities: ActivityReservation[];
  checkInDate: string;
  checkOutDate: string;
  maxParticipants: number;
  onChange: (activities: ActivityReservation[]) => void;
  onNext: () => void;
  onSkip: () => void;
}

interface ActivityModalState {
  activity: Activity | null;
  date: string;
  time: string;
  participants: number;
}

export function ActivitySelection({
  activities,
  selectedActivities,
  checkInDate,
  checkOutDate,
  maxParticipants,
  onChange,
  onNext,
  onSkip,
}: ActivitySelectionProps) {
  const { t, i18n } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<ActivityCategory>("experience");
  const [modalState, setModalState] = useState<ActivityModalState | null>(null);
  const [isModalAnimating, setIsModalAnimating] = useState(false);

  // モーダルが開いたときにアニメーションを開始
  useEffect(() => {
    if (modalState) {
      // DOMが描画された後にアニメーションを開始
      const timer = setTimeout(() => {
        setIsModalAnimating(true);
      }, 10);
      return () => clearTimeout(timer);
    }
  }, [modalState]);

  // 宿泊日の配列を生成
  const stayDates = useMemo(() => {
    const dates: string[] = [];
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    for (let d = new Date(start); d < end; d.setDate(d.getDate() + 1)) {
      dates.push(d.toISOString().split("T")[0]);
    }
    return dates;
  }, [checkInDate, checkOutDate]);

  // カテゴリ別にアクティビティをフィルタリング
  const filteredActivities = useMemo(
    () => activities.filter((a) => a.category === selectedCategory),
    [activities, selectedCategory],
  );

  // 選択済みアクティビティの小計
  const subtotal = useMemo(
    () => selectedActivities.reduce((sum, res) => sum + res.activity.price * res.participants, 0),
    [selectedActivities],
  );

  const handleOpenModal = (activity: Activity) => {
    setModalState({
      activity,
      date: stayDates[0] || checkInDate,
      time: activity.availableTimes[0] || "",
      participants: Math.min(2, activity.maxParticipants, maxParticipants),
    });
  };

  const handleCloseModal = () => {
    setIsModalAnimating(false);
    // アニメーション完了後にモーダルを非表示
    setTimeout(() => {
      setModalState(null);
    }, 300);
  };

  const handleAddActivity = () => {
    if (!modalState?.activity) return;

    const newReservation: ActivityReservation = {
      activity: modalState.activity,
      date: modalState.date,
      time: modalState.time,
      participants: modalState.participants,
    };

    onChange([...selectedActivities, newReservation]);
    handleCloseModal();
  };

  const handleRemoveActivity = (index: number) => {
    onChange(selectedActivities.filter((_, i) => i !== index));
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    if (i18n.language === "ja") {
      return `${date.getMonth() + 1}/${date.getDate()}`;
    }
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <div className="space-y-6">
      {/* ヘッダー */}
      <div>
        <h2 className="font-medium text-lg text-[var(--color-text-primary)]">
          {t("activity.title")}
        </h2>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">{t("activity.subtitle")}</p>
      </div>

      {/* カテゴリタブ */}
      <div className="flex gap-2 border-b border-[var(--color-border)]">
        <button
          type="button"
          onClick={() => setSelectedCategory("experience")}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            selectedCategory === "experience"
              ? "border-[var(--color-primary)] text-[var(--color-primary)]"
              : "border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]"
          }`}
        >
          {t("activity.categoryExperience")}
        </button>
        <button
          type="button"
          onClick={() => setSelectedCategory("tour")}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            selectedCategory === "tour"
              ? "border-[var(--color-primary)] text-[var(--color-primary)]"
              : "border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]"
          }`}
        >
          {t("activity.categoryTour")}
        </button>
      </div>

      {/* アクティビティカード一覧 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredActivities.map((activity) => (
          <div
            key={activity.id}
            className="border border-[var(--color-border)] rounded-[var(--radius-md)] p-4 bg-[var(--color-bg-white)]"
          >
            <h3 className="font-medium text-[var(--color-text-primary)]">
              {i18n.language === "en" ? activity.nameEn : activity.name}
            </h3>
            <p className="text-sm text-[var(--color-text-muted)] mt-1 line-clamp-2">
              {i18n.language === "en" ? activity.descriptionEn : activity.description}
            </p>
            <div className="flex items-center gap-3 mt-3 text-sm text-[var(--color-text-secondary)]">
              <span>
                {activity.duration}
                {t("activity.minutes")}
              </span>
              <span>
                ¥{formatPriceNumber(activity.price)}
                {t("activity.perPerson")}
              </span>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full mt-3"
              onClick={() => handleOpenModal(activity)}
            >
              {t("activity.addActivity")}
            </Button>
          </div>
        ))}
      </div>

      {/* 選択済みアクティビティ */}
      <div className="border-t border-[var(--color-border)] pt-6">
        <h3 className="font-medium text-[var(--color-text-primary)] mb-3">
          {t("activity.selectedActivities")}
        </h3>
        {selectedActivities.length === 0 ? (
          <p className="text-sm text-[var(--color-text-muted)]">{t("activity.noActivities")}</p>
        ) : (
          <div className="space-y-2">
            {selectedActivities.map((res, index) => (
              <div
                key={`${res.activity.id}-${res.date}-${res.time}-${index}`}
                className="flex items-center justify-between p-3 bg-[var(--color-bg-cream)] rounded-[var(--radius-md)]"
              >
                <div>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {i18n.language === "en" ? res.activity.nameEn : res.activity.name}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {formatDate(res.date)} {res.time} /{" "}
                    {t("activity.participants", { count: res.participants })}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-[var(--color-text-primary)]">
                    ¥{formatPriceNumber(res.activity.price * res.participants)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveActivity(index)}
                    className="text-[var(--color-text-muted)] hover:text-[var(--color-error)] transition-colors"
                    aria-label="Remove activity"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
            <div className="flex justify-end pt-2">
              <p className="text-sm">
                <span className="text-[var(--color-text-muted)]">{t("activity.subtotal")}: </span>
                <span className="font-semibold text-[var(--color-primary)]">
                  ¥{formatPriceNumber(subtotal)}
                </span>
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ナビゲーションボタン */}
      <div className="flex justify-between pt-6 border-t border-[var(--color-border)]">
        <Button variant="outline" onClick={onSkip}>
          {t("activity.skip")}
        </Button>
        <Button onClick={onNext}>{t("common.next")}</Button>
      </div>

      {/* モーダルダイアログ */}
      {modalState?.activity &&
        createPortal(
          <div
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-colors duration-300 ${
              isModalAnimating ? "bg-black/50" : "bg-black/0"
            }`}
            onClick={handleCloseModal}
          >
            <div
              className={`bg-[var(--color-bg-white)] rounded-[var(--radius-lg)] shadow-lg p-6 w-full max-w-md max-h-[80vh] overflow-y-auto transition-all duration-300 ease-out ${
                isModalAnimating ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-medium text-lg text-[var(--color-text-primary)] mb-4">
                {i18n.language === "en" ? modalState.activity.nameEn : modalState.activity.name}
              </h3>

              {/* 日付選択 */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1.5">
                  {t("activity.selectDate")}
                </label>
                <select
                  value={modalState.date}
                  onChange={(e) => setModalState({ ...modalState, date: e.target.value })}
                  className="w-full px-4 py-2 border border-[var(--color-border)] rounded-[var(--radius-md)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                >
                  {stayDates.map((date) => (
                    <option key={date} value={date}>
                      {formatDate(date)}
                    </option>
                  ))}
                </select>
              </div>

              {/* 時間選択 */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1.5">
                  {t("activity.selectTime")}
                </label>
                <select
                  value={modalState.time}
                  onChange={(e) => setModalState({ ...modalState, time: e.target.value })}
                  className="w-full px-4 py-2 border border-[var(--color-border)] rounded-[var(--radius-md)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                >
                  {modalState.activity.availableTimes.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>

              {/* 人数選択 */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1.5">
                  {t("activity.selectParticipants")}
                </label>
                <select
                  value={modalState.participants}
                  onChange={(e) =>
                    setModalState({ ...modalState, participants: Number(e.target.value) })
                  }
                  className="w-full px-4 py-2 border border-[var(--color-border)] rounded-[var(--radius-md)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                >
                  {Array.from(
                    { length: Math.min(modalState.activity.maxParticipants, maxParticipants) },
                    (_, i) => i + 1,
                  ).map((num) => (
                    <option key={num} value={num}>
                      {num}
                      {i18n.language === "ja" ? "名" : ""}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">
                  {t("activity.maxParticipants", { count: modalState.activity.maxParticipants })}
                </p>
              </div>

              {/* 合計金額 */}
              <div className="flex justify-between items-center py-3 border-t border-[var(--color-border)] mb-4">
                <span className="text-[var(--color-text-primary)]">{t("booking.totalPrice")}</span>
                <span className="text-xl font-semibold text-[var(--color-primary)]">
                  ¥{formatPriceNumber(modalState.activity.price * modalState.participants)}
                </span>
              </div>

              {/* ボタン */}
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={handleCloseModal}>
                  {t("common.close")}
                </Button>
                <Button className="flex-1" onClick={handleAddActivity}>
                  {t("activity.addActivity")}
                </Button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
