/**
 * メールアドレスの形式をバリデーション
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * 電話番号の形式をバリデーション（日本の電話番号）
 */
export function isValidPhone(phone: string): boolean {
  // ハイフンあり・なし両方に対応
  const phoneRegex = /^0\d{9,10}$|^0\d{2,4}-\d{2,4}-\d{4}$/;
  return phoneRegex.test(phone);
}

/**
 * 郵便番号の形式をバリデーション（日本の郵便番号）
 */
export function isValidPostalCode(postalCode: string): boolean {
  const postalCodeRegex = /^\d{3}-?\d{4}$/;
  return postalCodeRegex.test(postalCode);
}

/**
 * クレジットカード番号の形式をバリデーション（簡易チェック）
 */
export function isValidCardNumber(cardNumber: string): boolean {
  const cleaned = cardNumber.replace(/\s|-/g, "");
  return /^\d{13,19}$/.test(cleaned);
}

/**
 * クレジットカード有効期限の形式をバリデーション（MM/YY）
 */
export function isValidCardExpiry(expiry: string): boolean {
  if (!/^\d{2}\/\d{2}$/.test(expiry)) return false;

  const [month, year] = expiry.split("/").map(Number);
  if (month < 1 || month > 12) return false;

  const now = new Date();
  const currentYear = now.getFullYear() % 100;
  const currentMonth = now.getMonth() + 1;

  if (year < currentYear) return false;
  if (year === currentYear && month < currentMonth) return false;

  return true;
}

/**
 * セキュリティコード（CVC）の形式をバリデーション
 */
export function isValidCvc(cvc: string): boolean {
  return /^\d{3,4}$/.test(cvc);
}

/**
 * 必須フィールドのバリデーション
 */
export function isRequired(value: string | null | undefined): boolean {
  return value !== null && value !== undefined && value.trim() !== "";
}

/**
 * カタカナのみかどうかをバリデーション
 */
export function isKatakana(value: string): boolean {
  return /^[\u30A0-\u30FF]+$/.test(value);
}
