import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

export function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    // POP = 戻る/進む → ブラウザのスクロール復元に任せる
    if (navigationType === "POP") {
      return;
    }

    // PUSH/REPLACE = 新しいページに進む → トップにスクロール
    document.documentElement.style.scrollBehavior = "auto";
    requestAnimationFrame(() => {
      document.documentElement.scrollTop = 0;
      document.documentElement.style.scrollBehavior = "";
    });
  }, [pathname, navigationType]);

  return null;
}
