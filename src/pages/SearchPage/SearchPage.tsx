import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Container } from "../../components/layout/Container";
import { SearchForm } from "../../components/features/search/SearchForm";
import { QuickFilters } from "../../components/features/search/QuickFilters";
import { FilterModal } from "../../components/features/search/FilterModal";
import { getAssetPath } from "../../utils";

export function SearchPage() {
  const { t } = useTranslation();
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)]">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src={getAssetPath("images/hero.jpg")}
            alt=""
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
        </div>

        {/* Hero Content */}
        <Container size="lg" className="relative z-10 text-center text-white">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wider mb-4">
            {t("app.title")}
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-8">{t("app.welcome")}</p>
        </Container>
      </section>

      {/* Search Section */}
      <section className="relative -mt-20 pb-16">
        <Container size="lg">
          <div className="bg-[var(--color-bg-white)] rounded-[var(--radius-xl)] shadow-[var(--shadow-xl)] p-6 sm:p-8">
            <div className="text-center mb-6">
              <h2 className="font-serif text-2xl text-[var(--color-text-primary)] mb-2">
                {t("search.title")}
              </h2>
              <p className="text-[var(--color-text-muted)]">{t("search.subtitle")}</p>
            </div>
            <SearchForm />
            <div className="mt-4">
              <QuickFilters onOpenModal={() => setIsFilterModalOpen(true)} />
            </div>
          </div>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-[var(--color-bg-cream)]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon="🌸"
              title="四季折々の美"
              description="日本各地の自然に囲まれた、全室スイートのラグジュアリーリゾート"
            />
            <FeatureCard
              icon="♨️"
              title="源泉かけ流し"
              description="客室専用の露天風呂で、プライベートな温泉体験を"
            />
            <FeatureCard
              icon="🍽️"
              title="至福の美食"
              description="地元の旬の食材を活かした、心に残る料理の数々"
            />
          </div>
        </Container>
      </section>

      {/* Filter Modal */}
      <FilterModal isOpen={isFilterModalOpen} onClose={() => setIsFilterModalOpen(false)} />
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center p-6">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-serif text-xl text-[var(--color-text-primary)] mb-2">{title}</h3>
      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{description}</p>
    </div>
  );
}
