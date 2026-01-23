import { useTranslation } from "react-i18next";

function App() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">{t("app.title")}</h1>
        <p className="text-lg text-gray-600">{t("app.welcome")}</p>
      </div>
    </div>
  );
}

export default App;
