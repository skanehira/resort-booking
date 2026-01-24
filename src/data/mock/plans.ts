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
  // ふふ 熱海 - スタイリッシュスイート
  // =====================================
  {
    id: "atami-stylish-kaiseki",
    roomId: "atami-stylish-suite",
    name: "熱海の海鮮会席プラン",
    nameEn: "Atami Seafood Kaiseki",
    description:
      "駿河湾の新鮮な海の幸を使った会席料理。天然温泉の露天風呂と共に、潮風を感じながらお楽しみください。",
    mealType: "both",
    planType: "standard",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 125000,
    isOfficialExclusive: false,
    benefits: [
      {
        id: "aperitif",
        title: "食前酒サービス",
        description: "地元の日本酒を食前酒として",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(125000),
    images: [{ url: "/images/plans/seafood-1.jpg", alt: "海鮮会席", isPrimary: true }],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  {
    id: "atami-stylish-standard",
    roomId: "atami-stylish-suite",
    name: "シンプルステイ",
    nameEn: "Simple Stay",
    description: "朝食付きのシンプルなプラン。天然温泉の露天風呂でゆったりとお過ごしください。",
    mealType: "breakfast",
    planType: "standard",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 110000,
    isOfficialExclusive: false,
    benefits: [],
    availability: generateAvailability(110000),
    images: [{ url: "/images/plans/breakfast-1.jpg", alt: "朝食", isPrimary: true }],
    cancellationPolicy: "3日前まで無料、前日50%、当日は100%のキャンセル料が発生します。",
  },

  // =====================================
  // ふふ 熱海 - コンフォートスイート
  // =====================================
  {
    id: "atami-comfort-kaiseki",
    roomId: "atami-comfort-suite",
    name: "【公式限定】プレミアム海鮮会席",
    nameEn: "Official Exclusive - Premium Seafood Kaiseki",
    description:
      "伊勢海老・鮑・金目鯛など、駿河湾の最高級食材を使った特別会席。広々とした空間で贅沢なひとときを。",
    mealType: "both",
    planType: "official-exclusive",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 155000,
    isOfficialExclusive: true,
    benefits: [
      {
        id: "upgrade-meal",
        title: "料理グレードアップ",
        description: "通常会席からプレミアム会席へ",
        isOfficialExclusive: true,
      },
      {
        id: "late-checkout",
        title: "レイトチェックアウト",
        description: "12:00までのご滞在（通常11:00）",
        isOfficialExclusive: true,
      },
    ],
    availability: generateAvailability(155000),
    images: [
      { url: "/images/plans/seafood-1.jpg", alt: "海鮮会席", isPrimary: true },
      { url: "/images/plans/seafood-2.jpg", alt: "伊勢海老" },
    ],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  {
    id: "atami-comfort-benefits",
    roomId: "atami-comfort-suite",
    name: "温泉リラックスプラン",
    nameEn: "Onsen Relaxation Plan",
    description: "天然温泉の露天風呂でゆったりと過ごすプラン。駿河湾の海の幸を使った夕朝食付き。",
    mealType: "both",
    planType: "official-benefits",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 145000,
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
    availability: generateAvailability(145000),
    images: [{ url: "/images/plans/seafood-1.jpg", alt: "海鮮会席", isPrimary: true }],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  {
    id: "atami-comfort-standard",
    roomId: "atami-comfort-suite",
    name: "シンプルステイ",
    nameEn: "Simple Stay",
    description: "朝食付きのシンプルなプラン。広々とした空間と天然温泉をお楽しみください。",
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

  // =====================================
  // ふふ 熱海 - ラグジュアリースイート
  // =====================================
  {
    id: "atami-luxury-premium",
    roomId: "atami-luxury-suite",
    name: "【公式限定】至高の熱海滞在",
    nameEn: "Official Exclusive - Ultimate Atami Stay",
    description:
      "最上級のラグジュアリースイートで、駿河湾の最高級食材を使った特別会席とスチームサウナをお楽しみください。",
    mealType: "both",
    planType: "official-exclusive",
    checkInTime: "14:00",
    checkOutTime: "12:00",
    basePrice: 190000,
    isOfficialExclusive: true,
    benefits: [
      {
        id: "upgrade-meal",
        title: "料理グレードアップ",
        description: "通常会席から最上級会席へ",
        isOfficialExclusive: true,
      },
      {
        id: "champagne",
        title: "シャンパンサービス",
        description: "お部屋にシャンパンをご用意",
        isOfficialExclusive: true,
      },
      {
        id: "early-checkin",
        title: "アーリーチェックイン",
        description: "14:00からのチェックイン（通常15:00）",
        isOfficialExclusive: true,
      },
      {
        id: "late-checkout",
        title: "レイトチェックアウト",
        description: "12:00までのご滞在（通常11:00）",
        isOfficialExclusive: true,
      },
    ],
    availability: generateAvailability(190000),
    images: [
      { url: "/images/plans/seafood-1.jpg", alt: "海鮮会席", isPrimary: true },
      { url: "/images/plans/seafood-2.jpg", alt: "伊勢海老" },
    ],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  {
    id: "atami-luxury-benefits",
    roomId: "atami-luxury-suite",
    name: "サウナ＆温泉満喫プラン",
    nameEn: "Sauna & Onsen Relaxation Plan",
    description:
      "スチームサウナと天然温泉の露天風呂を存分にお楽しみいただけるプラン。駿河湾の海の幸を使った夕朝食付き。",
    mealType: "both",
    planType: "official-benefits",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 175000,
    isOfficialExclusive: false,
    benefits: [
      {
        id: "welcome-drink",
        title: "ウェルカムドリンク",
        description: "到着時にドリンクサービス",
        isOfficialExclusive: false,
      },
      {
        id: "aroma-oil",
        title: "アロマオイルプレゼント",
        description: "オリジナルアロマオイルをプレゼント",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(175000),
    images: [{ url: "/images/plans/seafood-1.jpg", alt: "海鮮会席", isPrimary: true }],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
  },
  {
    id: "atami-luxury-standard",
    roomId: "atami-luxury-suite",
    name: "ラグジュアリーステイ",
    nameEn: "Luxury Stay",
    description: "朝食付きのシンプルなプラン。スチームサウナと天然温泉をお楽しみください。",
    mealType: "breakfast",
    planType: "standard",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    basePrice: 160000,
    isOfficialExclusive: false,
    benefits: [],
    availability: generateAvailability(160000),
    images: [{ url: "/images/plans/breakfast-1.jpg", alt: "朝食", isPrimary: true }],
    cancellationPolicy: "3日前まで無料、前日50%、当日は100%のキャンセル料が発生します。",
  },
];
