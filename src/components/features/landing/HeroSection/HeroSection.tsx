import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export function HeroSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleReserveClick = () => {
    navigate("/search");
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* 背景画像 */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2070')",
        }}
      >
        {/* オーバーレイ */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* コンテンツ */}
      <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-4">
        {/* ロゴ */}
        <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl tracking-wider mb-4 animate-fade-in">
          ふふ
        </h1>
        <p className="text-lg sm:text-xl tracking-[0.3em] mb-2 opacity-90">FUFU JAPAN</p>
        <p className="text-sm sm:text-base tracking-wider mb-12 opacity-80">
          {t("landing.hero.comingSoon")}
        </p>

        {/* 再生ボタン（将来の動画用） */}
        <button
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-white/60 flex items-center justify-center
                     hover:border-white hover:bg-white/10 transition-all duration-300 mb-12"
          aria-label={t("landing.hero.playVideo")}
        >
          <svg className="w-6 h-6 sm:w-8 sm:h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>

        {/* CTAボタン */}
        <button
          onClick={handleReserveClick}
          className="px-8 py-4 bg-[var(--color-primary)] text-white text-base sm:text-lg tracking-wider
                     hover:bg-[var(--color-primary-dark)] transition-all duration-300
                     shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          {t("landing.hero.reserve")}
        </button>
      </div>

      {/* ドットインジケーター */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {[0, 1, 2].map((index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === 0 ? "bg-white" : "bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>

      {/* スクロールインジケーター */}
      <div className="absolute bottom-8 right-8 hidden sm:flex flex-col items-center gap-2 text-white/60">
        <span className="text-xs tracking-wider rotate-90 origin-center">SCROLL</span>
        <div className="w-px h-12 bg-white/40 animate-bounce" />
      </div>
    </section>
  );
}
