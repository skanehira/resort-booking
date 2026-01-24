import { useTranslation } from "react-i18next";

interface Location {
  id: string;
  name: string;
  x: number;
  y: number;
}

const locations: Location[] = [
  { id: "karuizawa", name: "KARUIZAWA", x: 62, y: 38 },
  { id: "nikko", name: "NIKKO", x: 65, y: 35 },
  { id: "hakone", name: "HAKONE", x: 60, y: 45 },
  { id: "atami", name: "ATAMI", x: 58, y: 48 },
  { id: "fuji", name: "FUJI-KAWAGUCHIKO", x: 55, y: 42 },
  { id: "kyoto", name: "KYOTO", x: 40, y: 48 },
  { id: "nara", name: "NARA", x: 42, y: 52 },
  { id: "jogashima", name: "JOGASHIMA", x: 62, y: 50 },
];

export function BrandStory() {
  const { t } = useTranslation();

  return (
    <section className="py-20 sm:py-32 bg-[var(--color-bg-white)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* 左側: ブランドストーリーテキスト */}
          <div className="space-y-6 sm:space-y-8">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[var(--color-text-primary)] leading-relaxed">
              {t("landing.story.title")}
            </h2>
            <div className="space-y-4 text-[var(--color-text-secondary)] text-base sm:text-lg leading-loose tracking-wide">
              <p>{t("landing.story.line1")}</p>
              <p>{t("landing.story.line2")}</p>
              <p>{t("landing.story.line3")}</p>
              <p>{t("landing.story.line4")}</p>
            </div>
          </div>

          {/* 右側: 日本地図 */}
          <div className="relative w-full aspect-[4/5] max-w-md mx-auto lg:max-w-none">
            {/* 日本地図SVG（簡略化） */}
            <svg
              viewBox="0 0 100 120"
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* 日本列島のシルエット（簡略化） */}
              <path
                d="M75 15 L80 20 L78 25 L82 30 L75 35 L70 32 L68 38 L72 42 L70 48 L65 52 L68 58 L62 65 L58 62 L55 68 L50 65 L52 58 L48 55 L45 60 L40 58 L38 52 L42 48 L38 42 L35 45 L30 42 L28 35 L32 30 L28 25 L30 20 L35 22 L40 18 L45 20 L50 15 L55 18 L60 15 L65 18 L70 15 Z"
                fill="var(--color-bg-muted)"
                stroke="var(--color-border)"
                strokeWidth="0.5"
              />
              {/* 北海道 */}
              <path
                d="M70 5 L78 8 L80 12 L75 15 L68 12 L65 8 Z"
                fill="var(--color-bg-muted)"
                stroke="var(--color-border)"
                strokeWidth="0.5"
              />
              {/* 九州 */}
              <path
                d="M25 55 L30 58 L28 65 L32 70 L28 75 L22 72 L20 65 L22 60 Z"
                fill="var(--color-bg-muted)"
                stroke="var(--color-border)"
                strokeWidth="0.5"
              />
              {/* 四国 */}
              <path
                d="M35 55 L42 58 L40 62 L35 60 Z"
                fill="var(--color-bg-muted)"
                stroke="var(--color-border)"
                strokeWidth="0.5"
              />

              {/* ロケーションピン */}
              {locations.map((location) => (
                <g key={location.id} className="cursor-pointer group">
                  {/* ピンマーカー */}
                  <circle
                    cx={location.x}
                    cy={location.y}
                    r="2"
                    fill="var(--color-primary)"
                    className="transition-all duration-300 group-hover:r-3"
                  />
                  {/* パルスエフェクト */}
                  <circle
                    cx={location.x}
                    cy={location.y}
                    r="4"
                    fill="none"
                    stroke="var(--color-primary)"
                    strokeWidth="0.5"
                    opacity="0.5"
                    className="animate-ping"
                    style={{ animationDuration: "2s" }}
                  />
                  {/* ラベル */}
                  <text
                    x={location.x}
                    y={location.y - 5}
                    textAnchor="middle"
                    className="text-[3px] fill-[var(--color-text-secondary)] font-sans tracking-wider"
                  >
                    {location.name}
                  </text>
                </g>
              ))}
            </svg>

            {/* 凡例 */}
            <div className="absolute bottom-0 right-0 bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-sm">
              <p className="text-xs text-[var(--color-text-muted)] tracking-wider">
                {t("landing.story.locations")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
