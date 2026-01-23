/**
 * 価格を日本円形式でフォーマット（例: ¥120,000）
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
    maximumFractionDigits: 0,
  }).format(price);
}

/**
 * 価格をカンマ区切りでフォーマット（例: 120,000）
 */
export function formatPriceNumber(price: number): string {
  return new Intl.NumberFormat("ja-JP").format(price);
}

/**
 * 宿泊料金の合計を計算
 */
export function calculateTotalPrice(
  pricePerNight: number,
  nights: number,
  guests: { adults: number; children: number },
): number {
  // 基本料金（大人1名あたり）× 大人人数 × 宿泊数
  // 子供は50%の料金
  const adultPrice = pricePerNight * guests.adults * nights;
  const childPrice = pricePerNight * 0.5 * guests.children * nights;
  return adultPrice + childPrice;
}

/**
 * 割引率を計算
 */
export function calculateDiscountRate(originalPrice: number, discountedPrice: number): number {
  if (originalPrice === 0) return 0;
  return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
}
