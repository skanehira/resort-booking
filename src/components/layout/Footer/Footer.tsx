import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-accent)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="font-serif text-3xl tracking-wider">
              ふふ
            </Link>
            <p className="mt-4 text-sm text-white/70 leading-relaxed">{t("footer.description")}</p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-medium mb-4">{t("footer.links")}</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/search"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  {t("footer.search")}
                </Link>
              </li>
              <li>
                <Link
                  to="/rooms"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  {t("footer.rooms")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-medium mb-4">{t("footer.contact")}</h3>
            <ul className="space-y-3">
              <li className="text-sm text-white/70">
                <span className="block">{t("footer.phone")}</span>
                <a href="tel:0120-123-456" className="hover:text-white transition-colors">
                  0120-123-456
                </a>
              </li>
              <li className="text-sm text-white/70">
                <span className="block">{t("footer.hours")}</span>
                9:00 - 20:00
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/50">
              &copy; {currentYear} {t("footer.copyright")}
            </p>
            <div className="flex gap-6">
              <button className="text-sm text-white/50 hover:text-white transition-colors">
                {t("footer.privacy")}
              </button>
              <button className="text-sm text-white/50 hover:text-white transition-colors">
                {t("footer.terms")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
