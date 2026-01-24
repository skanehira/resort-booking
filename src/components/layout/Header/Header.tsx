import { useState } from "react";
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

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 ${textColor}`}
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

      {/* Mobile Menu - フルスクリーンオーバーレイ */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[var(--z-modal)] md:hidden">
          {/* 背景オーバーレイ */}
          <div
            className="absolute inset-0 bg-[#1a1a1a]/98 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* コンテンツ */}
          <nav className="relative h-full flex flex-col items-center justify-center">
            {/* 閉じるボタン */}
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors p-2"
              aria-label={t("header.closeMenu")}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* ロゴ */}
            <span className="font-serif text-4xl text-white tracking-wider mb-12">ふふ</span>

            {/* メニューリンク */}
            <div className="flex flex-col items-center gap-8">
              <Link
                to="/search"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xl text-white/80 hover:text-[var(--color-primary-light)] transition-colors tracking-wide"
              >
                {t("header.search")}
              </Link>
              <Link
                to="/rooms"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xl text-white/80 hover:text-[var(--color-primary-light)] transition-colors tracking-wide"
              >
                {t("header.rooms")}
              </Link>
              <button
                onClick={() => {
                  toggleLanguage();
                  setIsMobileMenuOpen(false);
                }}
                className="text-xl text-white/80 hover:text-[var(--color-primary-light)] transition-colors tracking-wide"
              >
                {i18n.language === "ja" ? "English" : "日本語"}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
