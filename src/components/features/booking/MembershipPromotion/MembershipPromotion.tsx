import { useTranslation } from "react-i18next";
import { Button } from "../../../ui/Button";

export function MembershipPromotion() {
  const { t } = useTranslation();

  return (
    <div className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] rounded-[var(--radius-lg)] p-6 sm:p-8 text-white">
      <div className="text-center">
        <h3 className="font-serif text-xl mb-2">{t("complete.memberPromo")}</h3>
        <p className="text-white/80 text-sm mb-6">{t("complete.memberBenefits")}</p>

        {/* 特典リスト */}
        <ul className="text-left space-y-3 mb-6">
          <li className="flex items-center gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </span>
            <span className="text-sm">{t("complete.memberBenefit1")}</span>
          </li>
          <li className="flex items-center gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </span>
            <span className="text-sm">{t("complete.memberBenefit2")}</span>
          </li>
          <li className="flex items-center gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </span>
            <span className="text-sm">{t("complete.memberBenefit3")}</span>
          </li>
          <li className="flex items-center gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </span>
            <span className="text-sm">{t("complete.memberBenefit4")}</span>
          </li>
        </ul>

        <Button
          variant="outline"
          fullWidth
          className="border-white text-white hover:bg-white hover:text-[var(--color-primary)]"
        >
          {t("complete.registerNow")}
        </Button>

        <p className="text-xs text-white/60 mt-4">{t("complete.demoDisclaimer")}</p>
      </div>
    </div>
  );
}
