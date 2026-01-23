import type { Plan } from "../../types";

// 今日から30日分の空室情報を生成
function generateAvailability(basePrice: number): Plan["availability"] {
  const availability: Plan["availability"] = [];
  const today = new Date();

  for (let i = 0; i < 30; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    const dateStr = date.toISOString().split("T")[0];
    const dayOfWeek = date.getDay();

    // 週末は価格アップ、空室少なめ
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const priceMultiplier = isWeekend ? 1.3 : 1;
    const baseRemaining = isWeekend ? 2 : 5;

    availability.push({
      date: dateStr,
      isAvailable: Math.random() > 0.2,
      remainingRooms: Math.floor(Math.random() * baseRemaining) + 1,
      price: Math.round(basePrice * priceMultiplier),
    });
  }

  return availability;
}

export const mockPlans: Plan[] = [
  // ふふ 河口湖 - 富士スイート
  {
    id: "kawaguchiko-fuji-kaiseki",
    roomId: "kawaguchiko-fuji-suite",
    name: "【公式限定】富士を望む贅沢会席プラン",
    nameEn: "Official Exclusive - Kaiseki with Mt. Fuji View",
    description:
      "地元山梨の旬の食材を使った贅沢な会席料理と、富士山を望む客室露天風呂でのひとときをお楽しみください。公式サイト限定で、ウェルカムシャンパンをご用意。",
    mealType: "both",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 140000,
    isOfficialExclusive: true,
    benefits: [
      {
        id: "champagne",
        title: "ウェルカムシャンパン",
        description: "お部屋にシャンパンをご用意",
        isOfficialExclusive: true,
      },
      {
        id: "late-checkout",
        title: "レイトチェックアウト",
        description: "12:00までのご滞在（通常11:00）",
        isOfficialExclusive: true,
      },
      {
        id: "spa-discount",
        title: "スパ10%OFF",
        description: "スパトリートメントを10%割引",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(140000),
    images: [
      { url: "/images/plans/kaiseki-1.jpg", alt: "会席料理", isPrimary: true },
      { url: "/images/plans/kaiseki-2.jpg", alt: "前菜" },
    ],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  {
    id: "kawaguchiko-fuji-basic",
    roomId: "kawaguchiko-fuji-suite",
    name: "朝食付きシンプルステイ",
    nameEn: "Bed & Breakfast",
    description: "夕食は自由に、朝は地元食材を使った朝食をお楽しみいただけるシンプルなプラン。",
    mealType: "breakfast",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 125000,
    isOfficialExclusive: false,
    benefits: [],
    availability: generateAvailability(125000),
    images: [{ url: "/images/plans/breakfast-1.jpg", alt: "朝食", isPrimary: true }],
    cancellationPolicy: "3日前まで無料、前日50%、当日は100%のキャンセル料が発生します。",
  },
  // ふふ 河口湖 - レイクスイート
  {
    id: "kawaguchiko-lake-kaiseki",
    roomId: "kawaguchiko-lake-suite",
    name: "【公式限定】湖畔で味わう創作会席",
    nameEn: "Official Exclusive - Creative Kaiseki by the Lake",
    description: "河口湖の四季を映した創作会席料理。公式サイト限定で、食前酒のサービス付き。",
    mealType: "both",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 110000,
    isOfficialExclusive: true,
    benefits: [
      {
        id: "aperitif",
        title: "食前酒サービス",
        description: "地元ワイナリーのワインを食前酒として",
        isOfficialExclusive: true,
      },
    ],
    availability: generateAvailability(110000),
    images: [{ url: "/images/plans/lake-kaiseki-1.jpg", alt: "創作会席", isPrimary: true }],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  // ふふ 奈良 - フォレストヴィラ
  {
    id: "nara-forest-french",
    roomId: "nara-forest-villa",
    name: "【公式限定】森のフレンチディナー",
    nameEn: "Official Exclusive - French Dinner in the Forest",
    description:
      "奈良の食材を活かしたモダンフレンチのフルコース。ヴィラのプライベートダイニングでお召し上がりいただけます。",
    mealType: "both",
    checkInTime: "14:00",
    checkOutTime: "12:00",
    basePrice: 200000,
    isOfficialExclusive: true,
    benefits: [
      {
        id: "private-dining",
        title: "プライベートダイニング",
        description: "ヴィラ内でのインルームダイニング",
        isOfficialExclusive: true,
      },
      {
        id: "wine-pairing",
        title: "ワインペアリング",
        description: "ソムリエ厳選のワインペアリング付き",
        isOfficialExclusive: true,
      },
      {
        id: "spa-priority",
        title: "スパ優先予約",
        description: "スパの優先予約権",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(200000),
    images: [
      { url: "/images/plans/french-1.jpg", alt: "フレンチディナー", isPrimary: true },
      { url: "/images/plans/french-2.jpg", alt: "デザート" },
    ],
    cancellationPolicy:
      "14日前まで無料、7日前まで30%、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  // ふふ 熱海 - オーシャンスイート
  {
    id: "atami-ocean-premium",
    roomId: "atami-ocean-suite",
    name: "【公式限定】海の幸プレミアム会席",
    nameEn: "Official Exclusive - Premium Seafood Kaiseki",
    description:
      "駿河湾で水揚げされた新鮮な海の幸を贅沢に使った特別会席。伊勢海老・鮑・金目鯛など、最高級の食材をご堪能ください。",
    mealType: "both",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 180000,
    isOfficialExclusive: true,
    benefits: [
      {
        id: "upgrade-meal",
        title: "料理グレードアップ",
        description: "通常会席からプレミアム会席へ",
        isOfficialExclusive: true,
      },
      {
        id: "sunset-champagne",
        title: "サンセットシャンパン",
        description: "テラスでの夕日鑑賞にシャンパンをご用意",
        isOfficialExclusive: true,
      },
    ],
    availability: generateAvailability(180000),
    images: [
      { url: "/images/plans/seafood-1.jpg", alt: "海鮮会席", isPrimary: true },
      { url: "/images/plans/seafood-2.jpg", alt: "伊勢海老" },
    ],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
];
