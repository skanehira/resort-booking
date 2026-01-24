import { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { getAssetPath } from "../../../../utils/path";

// スライダー画像
const heroImages = [
  getAssetPath("/images/hero1.webp"),
  getAssetPath("/images/hero2.jpg"),
  getAssetPath("/images/hero3.webp"),
];

export function HeroSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  // 次のスライドに移動
  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  // 次のスライドへ
  const goToNextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  }, []);

  // 前のスライドへ
  const goToPrevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  }, []);

  // 自動再生を一時停止（10秒後に再開）
  const pauseAutoPlay = useCallback(() => {
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  }, []);

  // 自動スライドショー
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // ドットクリック時は自動再生を一時停止
  const handleDotClick = (index: number) => {
    goToSlide(index);
    pauseAutoPlay();
  };

  // タッチ開始
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  // タッチ終了時にスワイプ判定
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;

    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        goToNextSlide();
      } else {
        goToPrevSlide();
      }
      pauseAutoPlay();
    }
    setTouchStart(null);
  };

  const handleReserveClick = () => {
    navigate("/search");
  };

  return (
    <section
      className="relative h-screen w-full overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 背景画像スライダー */}
      {heroImages.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url('${image}')`,
          }}
        />
      ))}
      {/* オーバーレイ */}
      <div className="absolute inset-0 bg-black/40" />

      {/* コンテンツ */}
      <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-4">
        {/* ロゴ */}
        <h1 className="mb-12">
          <img src={getAssetPath("/images/logo.png")} alt="ふふ FUFU JAPAN" />
        </h1>

        {/* CTAボタン */}
        <button
          onClick={handleReserveClick}
          className="px-8 py-4 bg-[var(--color-primary)] text-white text-base sm:text-lg tracking-wider
                     hover:bg-[var(--color-primary-dark)] transition-all duration-300
                     shadow-lg hover:shadow-xl transform hover:scale-105 rounded-full"
        >
          {t("landing.hero.reserve")}
        </button>
      </div>

      {/* ドットインジケーター */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white w-6" : "bg-white/40 hover:bg-white/60"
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
