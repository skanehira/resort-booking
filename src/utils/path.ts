/**
 * アセットパスをベースURLと結合する
 * Viteのbase設定に対応した動的パス解決を行う
 *
 * @param path - 相対パス (例: "images/hero.jpg" または "/images/hero.jpg")
 * @returns ベースURLを含む完全なパス
 */
export const getAssetPath = (path: string): string => {
  const base = import.meta.env.BASE_URL;
  const normalizedPath = path.startsWith("/") ? path.slice(1) : path;
  return `${base}${normalizedPath}`;
};
