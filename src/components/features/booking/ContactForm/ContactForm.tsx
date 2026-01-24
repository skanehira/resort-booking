import { useTranslation } from "react-i18next";
import { Input } from "../../../ui/Input";
import type { ContactInfo } from "../../../../types";

export interface ContactFormProps {
  contact: Partial<ContactInfo>;
  onChange: (contact: Partial<ContactInfo>) => void;
  errors?: Partial<Record<keyof ContactInfo, string>>;
}

export function ContactForm({ contact, onChange, errors = {} }: ContactFormProps) {
  const { t } = useTranslation();

  const handleChange = (field: keyof ContactInfo, value: string) => {
    onChange({ ...contact, [field]: value });
  };

  return (
    <div className="space-y-6">
      <h2 className="font-medium text-lg text-[var(--color-text-primary)]">
        {t("booking.contact")}
      </h2>

      {/* 氏名 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label={`${t("booking.lastName")} *`}
          value={contact.lastName || ""}
          onChange={(e) => handleChange("lastName", e.target.value)}
          error={errors.lastName}
          placeholder="山田"
        />
        <Input
          label={`${t("booking.firstName")} *`}
          value={contact.firstName || ""}
          onChange={(e) => handleChange("firstName", e.target.value)}
          error={errors.firstName}
          placeholder="太郎"
        />
      </div>

      {/* フリガナ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label={`${t("booking.lastNameKana")} *`}
          value={contact.lastNameKana || ""}
          onChange={(e) => handleChange("lastNameKana", e.target.value)}
          error={errors.lastNameKana}
          placeholder="ヤマダ"
        />
        <Input
          label={`${t("booking.firstNameKana")} *`}
          value={contact.firstNameKana || ""}
          onChange={(e) => handleChange("firstNameKana", e.target.value)}
          error={errors.firstNameKana}
          placeholder="タロウ"
        />
      </div>

      {/* メールアドレス */}
      <Input
        label={`${t("booking.email")} *`}
        type="email"
        value={contact.email || ""}
        onChange={(e) => handleChange("email", e.target.value)}
        error={errors.email}
        placeholder="example@email.com"
      />

      {/* 電話番号 */}
      <Input
        label={`${t("booking.phone")} *`}
        type="tel"
        value={contact.phone || ""}
        onChange={(e) => handleChange("phone", e.target.value)}
        error={errors.phone}
        placeholder="09012345678"
        helperText={t("booking.phoneHelper")}
      />

      {/* 住所（任意） */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Input
          label={t("booking.postalCode")}
          value={contact.postalCode || ""}
          onChange={(e) => handleChange("postalCode", e.target.value)}
          error={errors.postalCode}
          placeholder="1234567"
        />
        <div className="sm:col-span-2">
          <Input
            label={t("booking.address")}
            value={contact.address || ""}
            onChange={(e) => handleChange("address", e.target.value)}
            error={errors.address}
            placeholder="東京都渋谷区..."
          />
        </div>
      </div>

      {/* ご要望 */}
      <div>
        <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1.5">
          {t("booking.requests")}
        </label>
        <textarea
          value={contact.requests || ""}
          onChange={(e) => handleChange("requests", e.target.value)}
          className="w-full px-4 py-3 text-base bg-[var(--color-bg-white)] border border-[var(--color-border)] rounded-[var(--radius-md)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent resize-none"
          rows={3}
          placeholder={t("booking.requestsPlaceholder")}
        />
      </div>
    </div>
  );
}
