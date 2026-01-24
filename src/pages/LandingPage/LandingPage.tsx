import { HeroSection } from "../../components/features/landing/HeroSection";
import { BrandStory } from "../../components/features/landing/BrandStory";
import { ConciergeButton } from "../../components/features/landing/ConciergeButton";

export function LandingPage() {
  return (
    <div className="relative">
      {/* ヒーローセクション（100vh） */}
      <HeroSection />

      {/* ブランドストーリーセクション */}
      <BrandStory />

      {/* コンシェルジュボタン（フローティング） */}
      <ConciergeButton />
    </div>
  );
}
