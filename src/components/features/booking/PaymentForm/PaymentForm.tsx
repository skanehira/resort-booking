import { useTranslation } from "react-i18next";
import { Input } from "../../../ui/Input";
import type { PaymentInfo } from "../../../../types";

export interface PaymentFormProps {
  payment: Partial<PaymentInfo>;
  onChange: (payment: Partial<PaymentInfo>) => void;
  errors?: Partial<Record<keyof PaymentInfo, string>>;
}

export function PaymentForm({ payment, onChange, errors = {} }: PaymentFormProps) {
  const { t } = useTranslation();

  const handleChange = (field: keyof PaymentInfo, value: string) => {
    onChange({ ...payment, [field]: value });
  };

  const handleMethodChange = (method: "credit" | "onsite") => {
    onChange({ ...payment, method });
  };

  return (
    <div className="space-y-6">
      <h2 className="font-medium text-lg text-[var(--color-text-primary)]">
        {t("booking.payment")}
      </h2>

      {/* 支払い方法選択 */}
      <div className="space-y-3">
        <label className="flex items-center gap-3 p-4 border border-[var(--color-border)] rounded-[var(--radius-md)] cursor-pointer hover:border-[var(--color-primary)] transition-colors">
          <input
            type="radio"
            name="paymentMethod"
            checked={payment.method === "credit"}
            onChange={() => handleMethodChange("credit")}
            className="w-4 h-4 text-[var(--color-primary)]"
          />
          <span className="text-[var(--color-text-primary)]">{t("booking.creditCard")}</span>
        </label>

        <label className="flex items-center gap-3 p-4 border border-[var(--color-border)] rounded-[var(--radius-md)] cursor-pointer hover:border-[var(--color-primary)] transition-colors">
          <input
            type="radio"
            name="paymentMethod"
            checked={payment.method === "onsite"}
            onChange={() => handleMethodChange("onsite")}
            className="w-4 h-4 text-[var(--color-primary)]"
          />
          <span className="text-[var(--color-text-primary)]">{t("booking.onSite")}</span>
        </label>
      </div>

      {/* クレジットカード情報 */}
      {payment.method === "credit" && (
        <div className="space-y-4 p-4 bg-[var(--color-bg-cream)] rounded-[var(--radius-md)]">
          <Input
            label={`${t("booking.cardNumber")} *`}
            value={payment.cardNumber || ""}
            onChange={(e) => handleChange("cardNumber", e.target.value)}
            error={errors.cardNumber}
            placeholder="1234 5678 9012 3456"
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label={`${t("booking.cardExpiry")} *`}
              value={payment.cardExpiry || ""}
              onChange={(e) => handleChange("cardExpiry", e.target.value)}
              error={errors.cardExpiry}
              placeholder="MM/YY"
            />
            <Input
              label={`${t("booking.cardCvc")} *`}
              value={payment.cardCvc || ""}
              onChange={(e) => handleChange("cardCvc", e.target.value)}
              error={errors.cardCvc}
              placeholder="123"
            />
          </div>

          <Input
            label={`${t("booking.cardHolder")} *`}
            value={payment.cardHolderName || ""}
            onChange={(e) => handleChange("cardHolderName", e.target.value)}
            error={errors.cardHolderName}
            placeholder="TARO YAMADA"
          />

          <p className="text-xs text-[var(--color-text-muted)]">
            {t("booking.demoPaymentWarning")}
          </p>
        </div>
      )}

      {payment.method === "onsite" && (
        <div className="p-4 bg-[var(--color-bg-cream)] rounded-[var(--radius-md)]">
          <p className="text-sm text-[var(--color-text-secondary)]">
            {t("booking.onsitePaymentInfo")}
          </p>
        </div>
      )}
    </div>
  );
}
