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

    // 残室数を多様に: 0(満室), 1-4(警告表示), 5以上(表示なし)
    // 日付をシードにして、同じ日は同じ残室数になるようにする
    const seed = (date.getTime() / 86400000) % 10;
    let remainingRooms: number;

    if (isWeekend) {
      // 週末: 満室〜3室
      if (seed < 1) {
        remainingRooms = 0; // 満室
      } else if (seed < 4) {
        remainingRooms = 1;
      } else if (seed < 7) {
        remainingRooms = 2;
      } else {
        remainingRooms = 3;
      }
    } else {
      // 平日: 1室〜6室以上
      if (seed < 2) {
        remainingRooms = 1;
      } else if (seed < 4) {
        remainingRooms = 2;
      } else if (seed < 5) {
        remainingRooms = 3;
      } else if (seed < 6) {
        remainingRooms = 4;
      } else {
        remainingRooms = Math.floor(Math.random() * 3) + 5; // 5-7室
      }
    }

    availability.push({
      date: dateStr,
      isAvailable: remainingRooms > 0,
      remainingRooms,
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
    descriptionEn:
      "Enjoy luxurious kaiseki cuisine using seasonal ingredients from Yamanashi, and a relaxing time in the private open-air bath with a view of Mt. Fuji. Welcome champagne is available exclusively on the official site.",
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
        titleEn: "Welcome Champagne",
        description: "お部屋にシャンパンをご用意",
        descriptionEn: "Champagne served in your room",
        isOfficialExclusive: true,
      },
      {
        id: "late-checkout",
        title: "レイトチェックアウト",
        titleEn: "Late Checkout",
        description: "12:00までのご滞在（通常11:00）",
        descriptionEn: "Stay until 12:00 (normally 11:00)",
        isOfficialExclusive: true,
      },
      {
        id: "spa-discount",
        title: "スパ10%OFF",
        titleEn: "10% Off Spa",
        description: "スパトリートメントを10%割引",
        descriptionEn: "10% discount on spa treatments",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(140000),
    images: [
      { url: "/images/plans/kaiseki-1.jpg", alt: "会席料理", isPrimary: true },
      { url: "/images/plans/kaiseki-2.jpg", alt: "前菜" },
    ],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
    cancellationPolicyEn:
      "Free cancellation up to 7 days before. 50% charge up to 3 days before. 100% charge for cancellations on the day before or day of arrival.",
  },
  {
    id: "kawaguchiko-fuji-benefits",
    roomId: "kawaguchiko-fuji-suite",
    name: "富士山ビュー特典プラン",
    nameEn: "Mt. Fuji View Benefits Plan",
    description:
      "富士山を望む客室露天風呂と、山梨の旬の食材を使った夕朝食付きプラン。スパ優先予約特典付き。",
    descriptionEn:
      "A plan with dinner and breakfast using seasonal ingredients from Yamanashi, and a private open-air bath with a view of Mt. Fuji. Includes priority spa reservation.",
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
        titleEn: "Priority Spa Reservation",
        description: "スパの優先予約権",
        descriptionEn: "Priority booking for spa treatments",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(130000),
    images: [{ url: "/images/plans/kaiseki-1.jpg", alt: "会席料理", isPrimary: true }],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
    cancellationPolicyEn:
      "Free cancellation up to 7 days before. 50% charge up to 3 days before. 100% charge for cancellations on the day before or day of arrival.",
  },
  {
    id: "kawaguchiko-fuji-standard",
    roomId: "kawaguchiko-fuji-suite",
    name: "スタンダードステイ",
    nameEn: "Standard Stay",
    description: "朝食付きのシンプルなプラン。夕食は自由にお楽しみください。",
    descriptionEn: "A simple plan with breakfast included. Enjoy dinner freely.",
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
    cancellationPolicyEn:
      "Free cancellation up to 3 days before. 50% charge on the day before. 100% charge on the day of arrival.",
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
    descriptionEn:
      "A full-course modern French meal featuring Nara ingredients. Served in the villa's private dining area.",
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
        titleEn: "Private Dining",
        description: "ヴィラ内でのインルームダイニング",
        descriptionEn: "In-room dining within the villa",
        isOfficialExclusive: true,
      },
      {
        id: "wine-pairing",
        title: "ワインペアリング",
        titleEn: "Wine Pairing",
        description: "ソムリエ厳選のワインペアリング付き",
        descriptionEn: "Wine pairing selected by our sommelier",
        isOfficialExclusive: true,
      },
      {
        id: "spa-priority",
        title: "スパ優先予約",
        titleEn: "Priority Spa Reservation",
        description: "スパの優先予約権",
        descriptionEn: "Priority booking for spa treatments",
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
    cancellationPolicyEn:
      "Free cancellation up to 14 days before. 30% charge up to 7 days before. 50% charge up to 3 days before. 100% charge for cancellations on the day before or day of arrival.",
  },
  {
    id: "nara-forest-benefits",
    roomId: "nara-forest-villa",
    name: "森林浴リトリートプラン",
    nameEn: "Forest Retreat Plan",
    description:
      "森に囲まれたヴィラで過ごす癒しの時間。奈良の食材を使った夕朝食と、アロマオイルのプレゼント付き。",
    descriptionEn:
      "A healing retreat in a villa surrounded by forest. Includes dinner and breakfast with Nara ingredients, plus a complimentary aroma oil.",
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
        titleEn: "Complimentary Aroma Oil",
        description: "オリジナルアロマオイルをプレゼント",
        descriptionEn: "Original aroma oil as a gift",
        isOfficialExclusive: false,
      },
      {
        id: "yoga-session",
        title: "モーニングヨガ",
        titleEn: "Morning Yoga",
        description: "朝のヨガセッションにご参加いただけます",
        descriptionEn: "Join our morning yoga session",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(185000),
    images: [{ url: "/images/plans/french-1.jpg", alt: "フレンチディナー", isPrimary: true }],
    cancellationPolicy:
      "14日前まで無料、7日前まで30%、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
    cancellationPolicyEn:
      "Free cancellation up to 14 days before. 30% charge up to 7 days before. 50% charge up to 3 days before. 100% charge for cancellations on the day before or day of arrival.",
  },
  {
    id: "nara-forest-standard",
    roomId: "nara-forest-villa",
    name: "ヴィラステイ",
    nameEn: "Villa Stay",
    description: "森に囲まれたプライベートヴィラで過ごすシンプルなプラン。朝食付き。",
    descriptionEn: "A simple stay in a private villa surrounded by forest. Breakfast included.",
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
    cancellationPolicyEn:
      "Free cancellation up to 7 days before. 50% charge up to 3 days before. 100% charge for cancellations on the day before or day of arrival.",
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
    descriptionEn:
      "Enjoy a special kaiseki featuring traditional Yamato ingredients while overlooking the garden steeped in Nara's history.",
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
        titleEn: "Aperitif Service",
        description: "奈良の地酒を食前酒として",
        descriptionEn: "Local Nara sake as an aperitif",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(100000),
    images: [
      { url: "/images/plans/kaiseki-1.jpg", alt: "会席料理", isPrimary: true },
      { url: "/images/plans/kaiseki-2.jpg", alt: "前菜" },
    ],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
    cancellationPolicyEn:
      "Free cancellation up to 7 days before. 50% charge up to 3 days before. 100% charge for cancellations on the day before or day of arrival.",
  },
  {
    id: "nara-garden-benefits",
    roomId: "nara-garden-suite",
    name: "庭園ビュー特典プラン",
    nameEn: "Garden View Benefits Plan",
    description:
      "日本庭園を望む客室と、奈良の食材を使った夕朝食付きプラン。抹茶と和菓子のサービス付き。",
    descriptionEn:
      "A plan with a room overlooking the Japanese garden, dinner and breakfast with Nara ingredients. Includes matcha and Japanese sweets service.",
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
        titleEn: "Matcha & Japanese Sweets",
        description: "チェックイン時に抹茶と和菓子をご用意",
        descriptionEn: "Matcha and Japanese sweets upon check-in",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(90000),
    images: [{ url: "/images/plans/kaiseki-1.jpg", alt: "会席料理", isPrimary: true }],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
    cancellationPolicyEn:
      "Free cancellation up to 7 days before. 50% charge up to 3 days before. 100% charge for cancellations on the day before or day of arrival.",
  },
  {
    id: "nara-garden-standard",
    roomId: "nara-garden-suite",
    name: "ガーデンステイ",
    nameEn: "Garden Stay",
    description: "日本庭園を望む客室で過ごすシンプルなプラン。朝食付き。",
    descriptionEn: "A simple stay in a room overlooking the Japanese garden. Breakfast included.",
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
    cancellationPolicyEn:
      "Free cancellation up to 3 days before. 50% charge on the day before. 100% charge on the day of arrival.",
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
    descriptionEn:
      "Kaiseki cuisine featuring fresh seafood from Suruga Bay. Enjoy with the natural hot spring open-air bath while feeling the sea breeze.",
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
        titleEn: "Aperitif Service",
        description: "地元の日本酒を食前酒として",
        descriptionEn: "Local sake as an aperitif",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(125000),
    images: [{ url: "/images/plans/seafood-1.jpg", alt: "海鮮会席", isPrimary: true }],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
    cancellationPolicyEn:
      "Free cancellation up to 7 days before. 50% charge up to 3 days before. 100% charge for cancellations on the day before or day of arrival.",
  },
  {
    id: "atami-stylish-standard",
    roomId: "atami-stylish-suite",
    name: "シンプルステイ",
    nameEn: "Simple Stay",
    description: "朝食付きのシンプルなプラン。天然温泉の露天風呂でゆったりとお過ごしください。",
    descriptionEn: "A simple plan with breakfast. Relax in the natural hot spring open-air bath.",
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
    cancellationPolicyEn:
      "Free cancellation up to 3 days before. 50% charge on the day before. 100% charge on the day of arrival.",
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
    descriptionEn:
      "A special kaiseki featuring premium ingredients from Suruga Bay including spiny lobster, abalone, and golden-eye snapper. Enjoy luxury in a spacious room.",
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
        titleEn: "Meal Upgrade",
        description: "通常会席からプレミアム会席へ",
        descriptionEn: "Upgrade from standard to premium kaiseki",
        isOfficialExclusive: true,
      },
      {
        id: "late-checkout",
        title: "レイトチェックアウト",
        titleEn: "Late Checkout",
        description: "12:00までのご滞在（通常11:00）",
        descriptionEn: "Stay until 12:00 (normally 11:00)",
        isOfficialExclusive: true,
      },
    ],
    availability: generateAvailability(155000),
    images: [
      { url: "/images/plans/seafood-1.jpg", alt: "海鮮会席", isPrimary: true },
      { url: "/images/plans/seafood-2.jpg", alt: "伊勢海老" },
    ],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
    cancellationPolicyEn:
      "Free cancellation up to 7 days before. 50% charge up to 3 days before. 100% charge for cancellations on the day before or day of arrival.",
  },
  {
    id: "atami-comfort-benefits",
    roomId: "atami-comfort-suite",
    name: "温泉リラックスプラン",
    nameEn: "Onsen Relaxation Plan",
    description: "天然温泉の露天風呂でゆったりと過ごすプラン。駿河湾の海の幸を使った夕朝食付き。",
    descriptionEn:
      "A relaxing plan with the natural hot spring open-air bath. Includes dinner and breakfast with Suruga Bay seafood.",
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
        titleEn: "Welcome Drink",
        description: "到着時にドリンクサービス",
        descriptionEn: "Complimentary drink upon arrival",
        isOfficialExclusive: false,
      },
      {
        id: "spa-discount",
        title: "スパ10%OFF",
        titleEn: "10% Off Spa",
        description: "スパトリートメントを10%割引",
        descriptionEn: "10% discount on spa treatments",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(145000),
    images: [{ url: "/images/plans/seafood-1.jpg", alt: "海鮮会席", isPrimary: true }],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
    cancellationPolicyEn:
      "Free cancellation up to 7 days before. 50% charge up to 3 days before. 100% charge for cancellations on the day before or day of arrival.",
  },
  {
    id: "atami-comfort-standard",
    roomId: "atami-comfort-suite",
    name: "シンプルステイ",
    nameEn: "Simple Stay",
    description: "朝食付きのシンプルなプラン。広々とした空間と天然温泉をお楽しみください。",
    descriptionEn: "A simple plan with breakfast. Enjoy the spacious room and natural hot spring.",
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
    cancellationPolicyEn:
      "Free cancellation up to 3 days before. 50% charge on the day before. 100% charge on the day of arrival.",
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
    descriptionEn:
      "Experience the finest luxury suite with a special kaiseki featuring premium Suruga Bay ingredients and steam sauna.",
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
        titleEn: "Meal Upgrade",
        description: "通常会席から最上級会席へ",
        descriptionEn: "Upgrade from standard to supreme kaiseki",
        isOfficialExclusive: true,
      },
      {
        id: "champagne",
        title: "シャンパンサービス",
        titleEn: "Champagne Service",
        description: "お部屋にシャンパンをご用意",
        descriptionEn: "Champagne served in your room",
        isOfficialExclusive: true,
      },
      {
        id: "early-checkin",
        title: "アーリーチェックイン",
        titleEn: "Early Check-in",
        description: "14:00からのチェックイン（通常15:00）",
        descriptionEn: "Check-in from 14:00 (normally 15:00)",
        isOfficialExclusive: true,
      },
      {
        id: "late-checkout",
        title: "レイトチェックアウト",
        titleEn: "Late Checkout",
        description: "12:00までのご滞在（通常11:00）",
        descriptionEn: "Stay until 12:00 (normally 11:00)",
        isOfficialExclusive: true,
      },
    ],
    availability: generateAvailability(190000),
    images: [
      { url: "/images/plans/seafood-1.jpg", alt: "海鮮会席", isPrimary: true },
      { url: "/images/plans/seafood-2.jpg", alt: "伊勢海老" },
    ],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
    cancellationPolicyEn:
      "Free cancellation up to 7 days before. 50% charge up to 3 days before. 100% charge for cancellations on the day before or day of arrival.",
  },
  {
    id: "atami-luxury-benefits",
    roomId: "atami-luxury-suite",
    name: "サウナ＆温泉満喫プラン",
    nameEn: "Sauna & Onsen Relaxation Plan",
    description:
      "スチームサウナと天然温泉の露天風呂を存分にお楽しみいただけるプラン。駿河湾の海の幸を使った夕朝食付き。",
    descriptionEn:
      "A plan to fully enjoy the steam sauna and natural hot spring open-air bath. Includes dinner and breakfast with Suruga Bay seafood.",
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
        titleEn: "Welcome Drink",
        description: "到着時にドリンクサービス",
        descriptionEn: "Complimentary drink upon arrival",
        isOfficialExclusive: false,
      },
      {
        id: "aroma-oil",
        title: "アロマオイルプレゼント",
        titleEn: "Complimentary Aroma Oil",
        description: "オリジナルアロマオイルをプレゼント",
        descriptionEn: "Original aroma oil as a gift",
        isOfficialExclusive: false,
      },
    ],
    availability: generateAvailability(175000),
    images: [{ url: "/images/plans/seafood-1.jpg", alt: "海鮮会席", isPrimary: true }],
    cancellationPolicy: "7日前まで無料、3日前まで50%、前日・当日は100%のキャンセル料が発生します。",
    cancellationPolicyEn:
      "Free cancellation up to 7 days before. 50% charge up to 3 days before. 100% charge for cancellations on the day before or day of arrival.",
  },
  {
    id: "atami-luxury-standard",
    roomId: "atami-luxury-suite",
    name: "ラグジュアリーステイ",
    nameEn: "Luxury Stay",
    description: "朝食付きのシンプルなプラン。スチームサウナと天然温泉をお楽しみください。",
    descriptionEn: "A simple plan with breakfast. Enjoy the steam sauna and natural hot spring.",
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
    cancellationPolicyEn:
      "Free cancellation up to 3 days before. 50% charge on the day before. 100% charge on the day of arrival.",
  },
];
