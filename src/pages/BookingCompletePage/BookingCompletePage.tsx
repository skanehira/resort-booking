import { useMemo, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Container } from "../../components/layout/Container";
import { Button } from "../../components/ui/Button";
import { ConfirmationCard } from "../../components/features/booking/ConfirmationCard";
import { MembershipPromotion } from "../../components/features/booking/MembershipPromotion";
import { useBooking } from "../../contexts/BookingContext";

// 紙吹雪コンポーネント
function Confetti() {
  const [pieces, setPieces] = useState<{ id: number; left: number; delay: number; size: number }[]>(
    [],
  );

  useEffect(() => {
    const newPieces = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 1000,
      size: Math.random() * 8 + 6,
    }));
    setPieces(newPieces);
  }, []);

  return (
    <>
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            left: `${piece.left}%`,
            animationDelay: `${piece.delay}ms`,
            width: `${piece.size}px`,
            height: `${piece.size}px`,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
          }}
        />
      ))}
    </>
  );
}

export function BookingCompletePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { booking, resetBooking } = useBooking();
  const [showConfetti, setShowConfetti] = useState(true);

  // 紙吹雪を3秒後に非表示
  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  // 予約番号を生成（デモ用）
  const bookingId = useMemo(() => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `FUF-${timestamp}-${random}`;
  }, []);

  // トップに戻る
  const handleBackToTop = () => {
    resetBooking();
    navigate("/");
  };

  // 予約データがない場合
  if (!booking.hotel || !booking.room || !booking.plan || !booking.contact) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-[var(--color-bg-base)]">
        <div className="text-center">
          <h1 className="font-serif text-2xl text-[var(--color-text-primary)] mb-4">
            {t("complete.noBookingInfo")}
          </h1>
          <Button onClick={() => navigate("/")}>{t("complete.backToTop")}</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] pt-20">
      {/* 紙吹雪エフェクト */}
      {showConfetti && <Confetti />}

      {/* ヘッダー */}
      <section className="bg-[var(--color-bg-white)] border-b border-[var(--color-border)]">
        <Container className="py-8">
          <div className="text-center">
            {/* チェックマークアイコン（アニメーション付き） */}
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[var(--color-success)] rounded-full mb-4 animate-success-icon">
              <svg
                className="w-8 h-8 text-white"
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
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl text-[var(--color-text-primary)] mb-2 animate-stagger-1">
              {t("complete.title")}
            </h1>
            <p className="text-[var(--color-text-secondary)] animate-stagger-2">
              {t("complete.subtitle")}
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 予約確認 */}
          <div className="lg:col-span-2">
            <ConfirmationCard booking={booking} bookingId={bookingId} />

            {/* メール送信通知 */}
            <div className="mt-6 p-4 bg-[var(--color-bg-cream)] rounded-[var(--radius-md)] flex items-center gap-3">
              <svg
                className="w-5 h-5 text-[var(--color-primary)]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {t("complete.emailSent")}：{booking.contact.email}
              </p>
            </div>

            {/* トップに戻るボタン */}
            <div className="mt-8 text-center">
              <Button variant="outline" onClick={handleBackToTop}>
                {t("complete.backToTop")}
              </Button>
            </div>
          </div>

          {/* 会員登録誘導 */}
          <div className="lg:col-span-1">
            <MembershipPromotion />
          </div>
        </div>
      </Container>
    </div>
  );
}
