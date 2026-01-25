import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

export interface HeaderProps {
  transparent?: boolean;
}

export function Header({ transparent = false }: HeaderProps) {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isTopPage = location.pathname === "/" || location.pathname === "";

  // メニューが開いている間、bodyのスクロールを無効化
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const toggleLanguage = () => {
    const newLang = i18n.language === "ja" ? "en" : "ja";
    i18n.changeLanguage(newLang);
  };

  const headerBg =
    transparent && isTopPage
      ? "bg-transparent"
      : "bg-[var(--color-bg-white)]/95 backdrop-blur-sm shadow-[var(--shadow-sm)]";

  const textColor = transparent && isTopPage ? "text-white" : "text-[var(--color-text-primary)]";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[var(--z-fixed)] transition-all duration-[var(--transition-normal)] ${headerBg}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Link
              to="/"
              className={`font-serif text-2xl sm:text-3xl tracking-wider ${textColor} hover:opacity-80 transition-opacity`}
            >
              ふふ
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link
                to="/search"
                className={`text-sm font-medium ${textColor} hover:opacity-70 transition-opacity`}
              >
                {t("header.search")}
              </Link>
              <Link
                to="/rooms"
                className={`text-sm font-medium ${textColor} hover:opacity-70 transition-opacity`}
              >
                {t("header.rooms")}
              </Link>
              <button
                onClick={toggleLanguage}
                className={`text-sm font-medium ${textColor} hover:opacity-70 transition-opacity`}
              >
                {i18n.language === "ja" ? "EN" : "JP"}
              </button>
            </nav>

            {/* Mobile: Language Toggle + Menu Button */}
            <div className="md:hidden flex items-center gap-1">
              <button
                onClick={toggleLanguage}
                className={`p-2 ${textColor}`}
                aria-label={i18n.language === "ja" ? "Switch to English" : "日本語に切り替え"}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 21a9 9 0 100-18 9 9 0 000 18z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3.6 9h16.8M3.6 15h16.8M12 3c2.5 2.5 4 5.5 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.5-4-9s1.5-6.5 4-9z"
                  />
                </svg>
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 ${textColor}`}
                aria-label={isMobileMenuOpen ? t("header.closeMenu") : t("header.openMenu")}
                aria-expanded={isMobileMenuOpen}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu - フルスクリーンオーバーレイ（header外に配置） */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay fixed inset-0 z-[var(--z-modal)] md:hidden">
          {/* 背景 - グラデーション + 和紙テクスチャ */}
          <div className="absolute inset-0" onClick={() => setIsMobileMenuOpen(false)}>
            {/* ベースグラデーション */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#1a2a3a] via-[#1f2937] to-[#2d2419]" />
            {/* 和紙風ノイズテクスチャ */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              }}
            />
          </div>

          {/* 上部装飾線 */}
          <div className="mobile-menu-decoration-line absolute top-20 left-8 right-20 h-px bg-gradient-to-r from-transparent via-[#c9a96e]/40 to-transparent" />

          {/* 下部装飾線 */}
          <div className="mobile-menu-decoration-line absolute bottom-20 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#c9a96e]/40 to-transparent" />

          {/* コンテンツ */}
          <nav className="relative h-full flex flex-col items-center justify-center">
            {/* 閉じるボタン - 円形デザイン */}
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full border border-white/30
                         flex items-center justify-center text-white/70 hover:text-white
                         hover:border-white/50 transition-all duration-300"
              aria-label={t("header.closeMenu")}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* ロゴ */}
            <span className="mobile-menu-logo font-serif text-5xl text-white tracking-[0.2em] mb-16">
              ふふ
            </span>

            {/* ロゴ下の装飾線 */}
            <div className="mobile-menu-decoration-line w-16 h-px bg-[#c9a96e]/50 mb-12" />

            {/* メニューリンク */}
            <div className="flex flex-col items-center gap-6">
              <Link
                to="/search"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mobile-menu-item font-serif text-2xl text-white/90 hover:text-[#c9a96e]
                           transition-colors duration-300 tracking-[0.15em]"
              >
                {t("header.search")}
              </Link>
              {/* 区切り線 */}
              <div className="w-8 h-px bg-[#c9a96e]/30" />
              <Link
                to="/rooms"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mobile-menu-item font-serif text-2xl text-white/90 hover:text-[#c9a96e]
                           transition-colors duration-300 tracking-[0.15em]"
              >
                {t("header.rooms")}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
