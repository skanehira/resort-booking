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
  // =====================================
  // ふふ 河口湖 - 富士スイート
  // =====================================
  {
    id: "kawaguchiko-fuji-kaiseki",
    roomId: "kawaguchiko-fuji-suite",
    name: "【公式限定】富士を望む贅沢会席プラン",
    nameEn: "Official Exclusive - Kaiseki with Mt. Fuji View",
    description:
      "地元山梨の旬の食材を使った贅沢な会席料理と、富士山を望む客室露天風呂でのひとときをお楽しみください。公式サイト限定で、ウェルカムシャンパンをご用意。",
    mealType: "both",
    planType: "official-exclusive",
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
    id: "kawaguchiko-fuji-benefits",
    roomId: "kawaguchiko-fuji-suite",
    name: "富士山ビュー特典プラン",
    nameEn: "Mt. Fuji View Benefits Plan",
    description:
      "富士山を望む客室露天風呂と、山梨の旬の食材を使った夕朝食付きプラン。スパ優先予約特典付き。",
    mealType: "both",
    planType: "official-benefits",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 130000,
    isOfficialExclusive: false,
    benefits: [
      {
        id: "spa-priority",
        title: "スパ優先予約",
        description: "スパの優先予約権",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(130000),
    images: [{ url: "/images/plans/kaiseki-1.jpg", alt: "会席料理", isPrimary: true }],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  {
    id: "kawaguchiko-fuji-standard",
    roomId: "kawaguchiko-fuji-suite",
    name: "スタンダードステイ",
    nameEn: "Standard Stay",
    description: "朝食付きのシンプルなプラン。夕食は自由にお楽しみください。",
    mealType: "breakfast",
    planType: "standard",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 120000,
    isOfficialExclusive: false,
    benefits: [],
    availability: generateAvailability(120000),
    images: [{ url: "/images/plans/breakfast-1.jpg", alt: "朝食", isPrimary: true }],
    cancellationPolicy: "3日前まで無料、前日50%、当日は100%のキャンセル料が発生します。",
  },

  // =====================================
  // ふふ 河口湖 - レイクスイート
  // =====================================
  {
    id: "kawaguchiko-lake-kaiseki",
    roomId: "kawaguchiko-lake-suite",
    name: "湖畔で味わう創作会席",
    nameEn: "Creative Kaiseki by the Lake",
    description:
      "河口湖の四季を映した創作会席料理。地元ワイナリーのワインを食前酒としてお楽しみいただけます。",
    mealType: "both",
    planType: "standard",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 110000,
    isOfficialExclusive: false,
    benefits: [
      {
        id: "aperitif",
        title: "食前酒サービス",
        description: "地元ワイナリーのワインを食前酒として",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(110000),
    images: [{ url: "/images/plans/lake-kaiseki-1.jpg", alt: "創作会席", isPrimary: true }],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  {
    id: "kawaguchiko-lake-benefits",
    roomId: "kawaguchiko-lake-suite",
    name: "レイクビュー特典プラン",
    nameEn: "Lake View Benefits Plan",
    description:
      "河口湖を一望する客室と、地元食材を使った夕朝食付きプラン。ウェルカムドリンク特典付き。",
    mealType: "both",
    planType: "official-benefits",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 100000,
    isOfficialExclusive: false,
    benefits: [
      {
        id: "welcome-drink",
        title: "ウェルカムドリンク",
        description: "到着時にドリンクサービス",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(100000),
    images: [{ url: "/images/plans/lake-kaiseki-1.jpg", alt: "創作会席", isPrimary: true }],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  {
    id: "kawaguchiko-lake-standard",
    roomId: "kawaguchiko-lake-suite",
    name: "シンプルステイ",
    nameEn: "Simple Stay",
    description: "朝食付きのシンプルなプラン。夕食は河口湖周辺のレストランをお楽しみください。",
    mealType: "breakfast",
    planType: "standard",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 90000,
    isOfficialExclusive: false,
    benefits: [],
    availability: generateAvailability(90000),
    images: [{ url: "/images/plans/breakfast-1.jpg", alt: "朝食", isPrimary: true }],
    cancellationPolicy: "3日前まで無料、前日50%、当日は100%のキャンセル料が発生します。",
  },

  // =====================================
  // ふふ 奈良 - フォレストヴィラ
  // =====================================
  {
    id: "nara-forest-french",
    roomId: "nara-forest-villa",
    name: "【公式限定】森のフレンチディナー",
    nameEn: "Official Exclusive - French Dinner in the Forest",
    description:
      "奈良の食材を活かしたモダンフレンチのフルコース。ヴィラのプライベートダイニングでお召し上がりいただけます。",
    mealType: "both",
    planType: "official-exclusive",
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
  {
    id: "nara-forest-benefits",
    roomId: "nara-forest-villa",
    name: "森林浴リトリートプラン",
    nameEn: "Forest Retreat Plan",
    description:
      "森に囲まれたヴィラで過ごす癒しの時間。奈良の食材を使った夕朝食と、アロマオイルのプレゼント付き。",
    mealType: "both",
    planType: "official-benefits",
    checkInTime: "14:00",
    checkOutTime: "12:00",
    basePrice: 185000,
    isOfficialExclusive: false,
    benefits: [
      {
        id: "aroma-oil",
        title: "アロマオイルプレゼント",
        description: "オリジナルアロマオイルをプレゼント",
        isOfficialExclusive: false,
      },
      {
        id: "yoga-session",
        title: "モーニングヨガ",
        description: "朝のヨガセッションにご参加いただけます",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(185000),
    images: [{ url: "/images/plans/french-1.jpg", alt: "フレンチディナー", isPrimary: true }],
    cancellationPolicy:
      "14日前まで無料、7日前まで30%、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  {
    id: "nara-forest-standard",
    roomId: "nara-forest-villa",
    name: "ヴィラステイ",
    nameEn: "Villa Stay",
    description: "森に囲まれたプライベートヴィラで過ごすシンプルなプラン。朝食付き。",
    mealType: "breakfast",
    planType: "standard",
    checkInTime: "14:00",
    checkOutTime: "12:00",
    basePrice: 170000,
    isOfficialExclusive: false,
    benefits: [],
    availability: generateAvailability(170000),
    images: [{ url: "/images/plans/breakfast-1.jpg", alt: "朝食", isPrimary: true }],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },

  // =====================================
  // ふふ 奈良 - ガーデンスイート
  // =====================================
  {
    id: "nara-garden-kaiseki",
    roomId: "nara-garden-suite",
    name: "古都の美食会席プラン",
    nameEn: "Kaiseki of Ancient Capital",
    description:
      "奈良の歴史を感じる庭園を望みながら、大和の伝統食材を使った特別会席をお楽しみください。",
    mealType: "both",
    planType: "standard",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 100000,
    isOfficialExclusive: false,
    benefits: [
      {
        id: "aperitif",
        title: "食前酒サービス",
        description: "奈良の地酒を食前酒として",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(100000),
    images: [
      { url: "/images/plans/kaiseki-1.jpg", alt: "会席料理", isPrimary: true },
      { url: "/images/plans/kaiseki-2.jpg", alt: "前菜" },
    ],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  {
    id: "nara-garden-benefits",
    roomId: "nara-garden-suite",
    name: "庭園ビュー特典プラン",
    nameEn: "Garden View Benefits Plan",
    description:
      "日本庭園を望む客室と、奈良の食材を使った夕朝食付きプラン。抹茶と和菓子のサービス付き。",
    mealType: "both",
    planType: "official-benefits",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 90000,
    isOfficialExclusive: false,
    benefits: [
      {
        id: "matcha-service",
        title: "抹茶と和菓子",
        description: "チェックイン時に抹茶と和菓子をご用意",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(90000),
    images: [{ url: "/images/plans/kaiseki-1.jpg", alt: "会席料理", isPrimary: true }],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  {
    id: "nara-garden-standard",
    roomId: "nara-garden-suite",
    name: "ガーデンステイ",
    nameEn: "Garden Stay",
    description: "日本庭園を望む客室で過ごすシンプルなプラン。朝食付き。",
    mealType: "breakfast",
    planType: "standard",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 80000,
    isOfficialExclusive: false,
    benefits: [],
    availability: generateAvailability(80000),
    images: [{ url: "/images/plans/breakfast-1.jpg", alt: "朝食", isPrimary: true }],
    cancellationPolicy: "3日前まで無料、前日50%、当日は100%のキャンセル料が発生します。",
  },

  // =====================================
  // ふふ 熱海 - オーシャンスイート
  // =====================================
  {
    id: "atami-ocean-premium",
    roomId: "atami-ocean-suite",
    name: "【公式限定】海の幸プレミアム会席",
    nameEn: "Official Exclusive - Premium Seafood Kaiseki",
    description:
      "駿河湾で水揚げされた新鮮な海の幸を贅沢に使った特別会席。伊勢海老・鮑・金目鯛など、最高級の食材をご堪能ください。",
    mealType: "both",
    planType: "official-exclusive",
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
      {
        id: "late-checkout",
        title: "レイトチェックアウト",
        description: "12:00までのご滞在（通常11:00）",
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
  {
    id: "atami-ocean-benefits",
    roomId: "atami-ocean-suite",
    name: "オーシャンビュー特典プラン",
    nameEn: "Ocean View Benefits Plan",
    description:
      "相模湾を一望する客室と、駿河湾の海の幸を使った夕朝食付きプラン。ウェルカムドリンク特典付き。",
    mealType: "both",
    planType: "official-benefits",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 165000,
    isOfficialExclusive: false,
    benefits: [
      {
        id: "welcome-drink",
        title: "ウェルカムドリンク",
        description: "到着時にドリンクサービス",
        isOfficialExclusive: false,
      },
      {
        id: "spa-discount",
        title: "スパ10%OFF",
        description: "スパトリートメントを10%割引",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(165000),
    images: [{ url: "/images/plans/seafood-1.jpg", alt: "海鮮会席", isPrimary: true }],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  {
    id: "atami-ocean-standard",
    roomId: "atami-ocean-suite",
    name: "シーサイドステイ",
    nameEn: "Seaside Stay",
    description: "相模湾を望む客室で過ごすシンプルなプラン。朝食付き。",
    mealType: "breakfast",
    planType: "standard",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 150000,
    isOfficialExclusive: false,
    benefits: [],
    availability: generateAvailability(150000),
    images: [{ url: "/images/plans/breakfast-1.jpg", alt: "朝食", isPrimary: true }],
    cancellationPolicy: "3日前まで無料、前日50%、当日は100%のキャンセル料が発生します。",
  },

  // =====================================
  // ふふ 熱海 - コーナースイート
  // =====================================
  {
    id: "atami-corner-kaiseki",
    roomId: "atami-corner-suite",
    name: "海辺の和会席プラン",
    nameEn: "Japanese Kaiseki by the Sea",
    description:
      "駿河湾の新鮮な海の幸を使った本格和会席。二面採光の開放的な空間と客室露天風呂で、贅沢なひとときをお過ごしください。",
    mealType: "both",
    planType: "standard",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 145000,
    isOfficialExclusive: false,
    benefits: [
      {
        id: "aperitif",
        title: "食前酒サービス",
        description: "地元の日本酒を食前酒として",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(145000),
    images: [
      { url: "/images/plans/kaiseki-1.jpg", alt: "和会席", isPrimary: true },
      { url: "/images/plans/kaiseki-2.jpg", alt: "前菜" },
    ],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  {
    id: "atami-corner-benefits",
    roomId: "atami-corner-suite",
    name: "温泉リラックスプラン",
    nameEn: "Onsen Relaxation Plan",
    description:
      "客室露天風呂でゆったりと温泉を満喫できるプラン。アロマオイルのプレゼントと、スパの優先予約特典付き。",
    mealType: "both",
    planType: "official-benefits",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 140000,
    isOfficialExclusive: false,
    benefits: [
      {
        id: "aroma-oil",
        title: "アロマオイルプレゼント",
        description: "オリジナルアロマオイルをプレゼント",
        isOfficialExclusive: false,
      },
      {
        id: "spa-priority",
        title: "スパ優先予約",
        description: "スパの優先予約権",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(140000),
    images: [{ url: "/images/plans/seafood-1.jpg", alt: "海鮮会席", isPrimary: true }],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  {
    id: "atami-corner-standard",
    roomId: "atami-corner-suite",
    name: "シンプルステイ",
    nameEn: "Simple Stay",
    description: "朝食付きのシンプルなプラン。夕食は熱海の街を散策しながらお楽しみください。",
    mealType: "breakfast",
    planType: "standard",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 130000,
    isOfficialExclusive: false,
    benefits: [],
    availability: generateAvailability(130000),
    images: [{ url: "/images/plans/breakfast-1.jpg", alt: "朝食", isPrimary: true }],
    cancellationPolicy: "3日前まで無料、前日50%、当日は100%のキャンセル料が発生します。",
  },
];
