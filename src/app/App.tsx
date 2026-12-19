import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import { LOCALES, useLocale } from "../i18n";

export function App() {
  const locale = useLocale();
  useEffect(() => {
    document.documentElement.lang = LOCALES.find((l) => l.id === locale)?.htmlLang ?? "en";
  }, [locale]);

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppRoutes />
    </BrowserRouter>
  );
}
