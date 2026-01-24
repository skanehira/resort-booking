import { useState } from "react";
import { useTranslation } from "react-i18next";

export function ConciergeButton() {
  const { t } = useTranslation();
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    // 将来的にはチャットモーダルやコンシェルジュ機能を開く
    console.log("Concierge button clicked");
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`fixed bottom-6 right-6 z-[var(--z-fixed)] flex items-center gap-3
                  bg-[var(--color-primary)] text-white px-5 py-3 rounded-full
                  shadow-lg hover:shadow-xl transition-all duration-300
                  hover:bg-[var(--color-primary-dark)] transform hover:scale-105
                  ${isHovered ? "pr-6" : ""}`}
      aria-label={t("landing.concierge.label")}
    >
      {/* アイコン */}
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>

      {/* テキスト */}
      <span className="text-sm tracking-wider whitespace-nowrap">
        {t("landing.concierge.text")}
      </span>
    </button>
  );
}
