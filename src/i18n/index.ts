import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import jaCore from "./locales/ja/core";
import enCore from "./locales/en/core";

const resources = {
  ja: {
    core: jaCore,
  },
  en: {
    core: enCore,
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "ja",
  fallbackLng: "ja",
  ns: ["core"],
  defaultNS: "core",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
