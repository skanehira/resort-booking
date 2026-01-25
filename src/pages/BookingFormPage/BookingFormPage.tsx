import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Container } from "../../components/layout/Container";
import { Button } from "../../components/ui/Button";
import { Stepper } from "../../components/ui/Stepper";
import { BookingSummary } from "../../components/features/booking/BookingSummary";
import { ContactForm } from "../../components/features/booking/ContactForm";
import { PaymentForm } from "../../components/features/booking/PaymentForm";
import { ActivitySelection } from "../../components/features/booking/ActivitySelection";
import { useBooking } from "../../contexts/BookingContext";
import { mockRooms, mockPlans, mockHotels, mockActivities } from "../../data/mock";
import { calculateNights } from "../../utils/date";
import { calculateTotalPrice } from "../../utils/price";
import type { ContactInfo, PaymentInfo, ActivityReservation } from "../../types";
import {
  isValidEmail,
  isValidPhone,
  isRequired,
  isKatakana,
  isValidCardNumber,
  isValidCardExpiry,
  isValidCvc,
} from "../../utils/validation";

export function BookingFormPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const {
    booking,
    setRoom,
    setPlan,
    setHotel,
    setDates,
    setActivities,
    setContact,
    setPayment,
    setTotalPrice,
  } = useBooking();

  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [contactData, setContactData] = useState<Partial<ContactInfo>>({
    lastName: "山田",
    firstName: "太郎",
    lastNameKana: "ヤマダ",
    firstNameKana: "タロウ",
    email: "test@example.com",
    phone: "09012345678",
  });
  const [paymentData, setPaymentData] = useState<Partial<PaymentInfo>>({
    method: "credit",
    cardNumber: "4111111111111111",
    cardExpiry: "12/30",
    cardCvc: "123",
    cardHolderName: "TARO YAMADA",
  });
  const [contactErrors, setContactErrors] = useState<Partial<Record<keyof ContactInfo, string>>>(
    {},
  );
  const [paymentErrors, setPaymentErrors] = useState<Partial<Record<keyof PaymentInfo, string>>>(
    {},
  );
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const stepContentRef = useRef<HTMLDivElement>(null);

  // ステップ変更時のアニメーションとスクロール
  useEffect(() => {
    if (stepContentRef.current) {
      setIsAnimating(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
      const timer = setTimeout(() => setIsAnimating(false), 300);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  // URLパラメータから予約情報を復元
  useEffect(() => {
    const roomId = searchParams.get("roomId");
    const planId = searchParams.get("planId");
    const checkIn = searchParams.get("checkIn");
    const checkOut = searchParams.get("checkOut");

    // 日付がない場合は客室一覧にリダイレクト
    if (!checkIn || !checkOut) {
      navigate("/rooms");
      return;
    }

    if (roomId && planId && !booking.room) {
      const room = mockRooms.find((r) => r.id === roomId);
      const plan = mockPlans.find((p) => p.id === planId);
      const hotel = room ? mockHotels.find((h) => h.id === room.hotelId) : null;

      if (room && plan && hotel) {
        setRoom(room);
        setPlan(plan);
        setHotel(hotel);
        setDates(checkIn, checkOut);
      }
    }
  }, [searchParams, booking.room, setRoom, setPlan, setHotel, setDates, navigate]);

  const steps = [
    t("booking.steps.activity"),
    t("booking.steps.input"),
    t("booking.steps.payment"),
    t("booking.steps.confirm"),
  ];

  // 合計金額を計算
  const nights = useMemo(() => {
    if (booking.checkInDate && booking.checkOutDate) {
      return calculateNights(booking.checkInDate, booking.checkOutDate);
    }
    return 1;
  }, [booking.checkInDate, booking.checkOutDate]);

  // アクティビティ料金
  const activityPrice = useMemo(() => {
    return booking.activities.reduce((sum, res) => sum + res.activity.price * res.participants, 0);
  }, [booking.activities]);

  const totalPrice = useMemo(() => {
    if (!booking.plan) return 0;
    const accommodationPrice = calculateTotalPrice(booking.plan.basePrice, nights, booking.guests);
    return accommodationPrice + activityPrice;
  }, [booking.plan, nights, booking.guests, activityPrice]);

  // 連絡先バリデーション
  const validateContact = useCallback((): boolean => {
    const errors: Partial<Record<keyof ContactInfo, string>> = {};

    if (!isRequired(contactData.lastName)) {
      errors.lastName = t("validation.required");
    }
    if (!isRequired(contactData.firstName)) {
      errors.firstName = t("validation.required");
    }
    if (!isRequired(contactData.lastNameKana)) {
      errors.lastNameKana = t("validation.required");
    } else if (!isKatakana(contactData.lastNameKana || "")) {
      errors.lastNameKana = t("validation.katakana");
    }
    if (!isRequired(contactData.firstNameKana)) {
      errors.firstNameKana = t("validation.required");
    } else if (!isKatakana(contactData.firstNameKana || "")) {
      errors.firstNameKana = t("validation.katakana");
    }
    if (!isRequired(contactData.email)) {
      errors.email = t("validation.required");
    } else if (!isValidEmail(contactData.email || "")) {
      errors.email = t("validation.email");
    }
    if (!isRequired(contactData.phone)) {
      errors.phone = t("validation.required");
    } else if (!isValidPhone(contactData.phone || "")) {
      errors.phone = t("validation.phone");
    }

    setContactErrors(errors);
    return Object.keys(errors).length === 0;
  }, [contactData, t]);

  // 支払いバリデーション
  const validatePayment = useCallback((): boolean => {
    const errors: Partial<Record<keyof PaymentInfo, string>> = {};

    if (paymentData.method === "credit") {
      if (!isRequired(paymentData.cardNumber)) {
        errors.cardNumber = t("validation.required");
      } else if (!isValidCardNumber(paymentData.cardNumber || "")) {
        errors.cardNumber = t("validation.cardNumber");
      }
      if (!isRequired(paymentData.cardExpiry)) {
        errors.cardExpiry = t("validation.required");
      } else if (!isValidCardExpiry(paymentData.cardExpiry || "")) {
        errors.cardExpiry = t("validation.cardExpiry");
      }
      if (!isRequired(paymentData.cardCvc)) {
        errors.cardCvc = t("validation.required");
      } else if (!isValidCvc(paymentData.cardCvc || "")) {
        errors.cardCvc = t("validation.cardCvc");
      }
      if (!isRequired(paymentData.cardHolderName)) {
        errors.cardHolderName = t("validation.required");
      }
    }

    setPaymentErrors(errors);
    return Object.keys(errors).length === 0;
  }, [paymentData, t]);

  // アクティビティ変更
  const handleActivityChange = useCallback(
    (activities: ActivityReservation[]) => {
      setActivities(activities);
    },
    [setActivities],
  );

  // 次へ
  const handleNext = useCallback(() => {
    if (currentStep === 0) {
      // アクティビティ選択 → 連絡先入力
      setCurrentStep(1);
    } else if (currentStep === 1) {
      // 連絡先入力 → 支払い
      if (validateContact()) {
        setCurrentStep(2);
      }
    } else if (currentStep === 2) {
      // 支払い → 確認
      if (validatePayment()) {
        setCurrentStep(3);
      }
    }
  }, [currentStep, validateContact, validatePayment]);

  // 戻る
  const handleBack = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  }, [currentStep]);

  // 予約確定
  const handleConfirm = useCallback(() => {
    if (!agreedToTerms) {
      alert(t("booking.agreeTermsAlert"));
      return;
    }

    setContact(contactData as ContactInfo);
    setPayment(paymentData as PaymentInfo);
    setTotalPrice(totalPrice);
    navigate("/booking/complete");
  }, [
    agreedToTerms,
    contactData,
    paymentData,
    totalPrice,
    setContact,
    setPayment,
    setTotalPrice,
    navigate,
  ]);

  // 予約データがない場合
  if (!booking.hotel || !booking.room || !booking.plan) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-[var(--color-bg-base)]">
        <div className="text-center">
          <h1 className="font-serif text-2xl text-[var(--color-text-primary)] mb-4">
            {t("booking.noBookingInfo")}
          </h1>
          <Button onClick={() => navigate("/rooms")}>{t("booking.backToRooms")}</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] pt-20">
      {/* ヘッダー */}
      <section className="bg-[var(--color-bg-white)] border-b border-[var(--color-border)]">
        <Container className="py-6">
          <h1 className="font-serif text-2xl sm:text-3xl text-[var(--color-text-primary)] text-center mb-6">
            {t("booking.title")}
          </h1>
          <Stepper steps={steps} currentStep={currentStep} />
        </Container>
      </section>

      <Container className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* メインフォーム */}
          <div className="lg:col-span-2">
            <div className="bg-[var(--color-bg-white)] rounded-[var(--radius-lg)] p-6">
              <div
                ref={stepContentRef}
                className={`transition-all duration-300 ${
                  isAnimating ? "opacity-0 translate-x-4" : "opacity-100 translate-x-0"
                }`}
              >
                {currentStep === 0 && booking.checkInDate && booking.checkOutDate && (
                  <ActivitySelection
                    activities={mockActivities}
                    selectedActivities={booking.activities}
                    checkInDate={booking.checkInDate}
                    checkOutDate={booking.checkOutDate}
                    maxParticipants={booking.guests.adults + booking.guests.children}
                    onChange={handleActivityChange}
                    onNext={handleNext}
                    onSkip={handleNext}
                  />
                )}

                {currentStep === 1 && (
                  <ContactForm
                    contact={contactData}
                    onChange={setContactData}
                    errors={contactErrors}
                  />
                )}

                {currentStep === 2 && (
                  <PaymentForm
                    payment={paymentData}
                    onChange={setPaymentData}
                    errors={paymentErrors}
                  />
                )}

                {currentStep === 3 && (
                  <div className="space-y-6">
                    <h2 className="font-medium text-lg text-[var(--color-text-primary)]">
                      {t("booking.confirmTitle")}
                    </h2>

                    {/* 連絡先確認 */}
                    <div className="p-4 bg-[var(--color-bg-cream)] rounded-[var(--radius-md)]">
                      <h3 className="text-sm font-medium text-[var(--color-text-primary)] mb-2">
                        {t("booking.contact")}
                      </h3>
                      <p className="text-sm text-[var(--color-text-secondary)]">
                        {contactData.lastName} {contactData.firstName}（{contactData.lastNameKana}{" "}
                        {contactData.firstNameKana}）
                      </p>
                      <p className="text-sm text-[var(--color-text-secondary)]">
                        {contactData.email}
                      </p>
                      <p className="text-sm text-[var(--color-text-secondary)]">
                        {contactData.phone}
                      </p>
                    </div>

                    {/* 支払い方法確認 */}
                    <div className="p-4 bg-[var(--color-bg-cream)] rounded-[var(--radius-md)]">
                      <h3 className="text-sm font-medium text-[var(--color-text-primary)] mb-2">
                        {t("booking.payment")}
                      </h3>
                      <p className="text-sm text-[var(--color-text-secondary)]">
                        {paymentData.method === "credit"
                          ? `${t("booking.creditCard")} **** ${paymentData.cardNumber?.slice(-4)}`
                          : t("booking.onSite")}
                      </p>
                    </div>

                    {/* 利用規約同意 */}
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreedToTerms}
                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                        className="w-4 h-4 text-[var(--color-primary)]"
                      />
                      <span className="text-sm text-[var(--color-text-secondary)]">
                        {t("booking.agreeTerms")}
                      </span>
                    </label>
                  </div>
                )}
              </div>

              {/* ナビゲーションボタン（Step0はActivitySelection内に含まれている） */}
              {currentStep > 0 && (
                <div className="flex justify-between mt-8 pt-6 border-t border-[var(--color-border)]">
                  <Button variant="outline" onClick={handleBack}>
                    {t("common.back")}
                  </Button>

                  {currentStep < 3 ? (
                    <Button onClick={handleNext}>{t("common.next")}</Button>
                  ) : (
                    <Button onClick={handleConfirm} disabled={!agreedToTerms}>
                      {t("booking.confirm")}
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* サイドバー */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <BookingSummary booking={{ ...booking, totalPrice }} />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
