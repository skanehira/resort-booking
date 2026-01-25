import type { Room } from "../../types";

export const mockRooms: Room[] = [
  // ふふ 河口湖
  {
    id: "kawaguchiko-fuji-suite",
    hotelId: "fufu-kawaguchiko",
    name: "富士スイート",
    nameEn: "Fuji Suite",
    type: "suite",
    size: 85,
    capacity: 2,
    pricePerNight: 120000,
    description:
      "全面ガラス張りの開放的な空間から、富士山の絶景を独り占め。客室露天風呂からも雄大な富士を望めます。",
    descriptionEn:
      "Enjoy the spectacular view of Mt. Fuji from the open, floor-to-ceiling glass space. The private open-air bath also offers a majestic view of Mt. Fuji.",
    amenities: [
      { id: "wifi", name: "無料Wi-Fi", nameEn: "Free Wi-Fi" },
      { id: "minibar", name: "ミニバー", nameEn: "Mini Bar" },
      { id: "safe", name: "金庫", nameEn: "Safe" },
      { id: "tv", name: "大型テレビ", nameEn: "Large TV" },
      { id: "aircon", name: "エアコン", nameEn: "Air Conditioning" },
    ],
    images: [
      {
        url: "/images/rooms/kawaguchiko-fuji-1.jpg",
        alt: "富士スイート リビング",
        isPrimary: true,
      },
      { url: "/images/rooms/kawaguchiko-fuji-2.jpg", alt: "富士スイート ベッドルーム" },
      { url: "/images/rooms/kawaguchiko-fuji-3.jpg", alt: "富士スイート 露天風呂" },
      { url: "/images/plans/kaiseki-1.jpg", alt: "会席料理" },
    ],
    features: ["富士山正面", "客室露天風呂", "テラス"],
    hasPrivateOnsen: true,
    viewType: "mountain",
  },
  // ふふ 奈良
  {
    id: "nara-forest-villa",
    hotelId: "fufu-nara",
    name: "フォレストヴィラ",
    nameEn: "Forest Villa",
    type: "villa",
    size: 120,
    capacity: 4,
    pricePerNight: 180000,
    description:
      "奈良の森に溶け込む独立型ヴィラ。プライベートガーデンと露天風呂付きの贅沢な空間で、究極のプライバシーを。",
    descriptionEn:
      "A standalone villa nestled in the Nara forest. Experience ultimate privacy in this luxurious space with a private garden and open-air bath.",
    amenities: [
      { id: "wifi", name: "無料Wi-Fi", nameEn: "Free Wi-Fi" },
      { id: "minibar", name: "ミニバー", nameEn: "Mini Bar" },
      { id: "safe", name: "金庫", nameEn: "Safe" },
      { id: "tv", name: "大型テレビ", nameEn: "Large TV" },
      { id: "aircon", name: "エアコン", nameEn: "Air Conditioning" },
      { id: "kitchen", name: "簡易キッチン", nameEn: "Kitchenette" },
    ],
    images: [
      { url: "/images/rooms/nara-forest-1.jpg", alt: "フォレストヴィラ 外観", isPrimary: true },
      { url: "/images/rooms/nara-forest-2.jpg", alt: "フォレストヴィラ リビング" },
      { url: "/images/rooms/nara-forest-3.jpg", alt: "フォレストヴィラ 露天風呂" },
      { url: "/images/plans/french-1.jpg", alt: "フレンチディナー" },
    ],
    features: ["独立型ヴィラ", "プライベートガーデン", "客室露天風呂"],
    hasPrivateOnsen: true,
    viewType: "forest",
  },
  {
    id: "nara-garden-suite",
    hotelId: "fufu-nara",
    name: "ガーデンスイート",
    nameEn: "Garden Suite",
    type: "japanese-western",
    size: 65,
    capacity: 2,
    pricePerNight: 85000,
    description:
      "日本庭園を望む和洋室。畳の香りと木の温もりに包まれた空間で、心落ち着くひとときを。",
    descriptionEn:
      "A Japanese-Western room overlooking the Japanese garden. Find tranquility in a space enveloped by the scent of tatami and the warmth of wood.",
    amenities: [
      { id: "wifi", name: "無料Wi-Fi", nameEn: "Free Wi-Fi" },
      { id: "minibar", name: "ミニバー", nameEn: "Mini Bar" },
      { id: "safe", name: "金庫", nameEn: "Safe" },
      { id: "tv", name: "大型テレビ", nameEn: "Large TV" },
      { id: "aircon", name: "エアコン", nameEn: "Air Conditioning" },
    ],
    images: [
      { url: "/images/rooms/nara-garden-1.jpg", alt: "ガーデンスイート 和室", isPrimary: true },
      { url: "/images/rooms/nara-garden-2.jpg", alt: "ガーデンスイート 庭園ビュー" },
      { url: "/images/plans/kaiseki-2.jpg", alt: "季節の会席料理" },
    ],
    features: ["日本庭園ビュー", "和室"],
    hasPrivateOnsen: false,
    viewType: "garden",
  },
  // ふふ 熱海
  {
    id: "atami-stylish-suite",
    hotelId: "fufu-atami",
    name: "スタイリッシュスイート",
    nameEn: "Stylish Suite",
    type: "suite",
    size: 65,
    capacity: 3,
    pricePerNight: 110000,
    description:
      "潮風と木々のゆらぎが感じられる居心地のいいお部屋。全室に天然温泉の露天風呂を完備し、自然と調和した癒しの空間をお楽しみください。",
    descriptionEn:
      "A cozy room where you can feel the sea breeze and the sway of trees. Each room features a natural hot spring open-air bath, offering a healing space in harmony with nature.",
    amenities: [
      { id: "wifi", name: "無料Wi-Fi", nameEn: "Free Wi-Fi" },
      { id: "safe", name: "金庫", nameEn: "Safe" },
      { id: "tv", name: "大型テレビ", nameEn: "Large TV" },
      { id: "aircon", name: "エアコン", nameEn: "Air Conditioning" },
      { id: "organic", name: "オーガニックアメニティ", nameEn: "Organic Amenities" },
    ],
    images: [
      {
        url: "/images/rooms/atami-stylish-1.jpg",
        alt: "スタイリッシュスイート リビング",
        isPrimary: true,
      },
      { url: "/images/rooms/atami-stylish-2.jpg", alt: "スタイリッシュスイート 露天風呂" },
      { url: "/images/plans/seafood-1.jpg", alt: "海鮮料理" },
    ],
    features: ["天然温泉露天風呂", "潮風と木々のゆらぎ"],
    hasPrivateOnsen: true,
    viewType: "forest",
  },
  {
    id: "atami-comfort-suite",
    hotelId: "fufu-atami",
    name: "コンフォートスイート",
    nameEn: "Comfort Suite",
    type: "suite",
    size: 75,
    capacity: 3,
    pricePerNight: 130000,
    description:
      "広々としたお部屋で、ゆったりとした時間をお過ごしいただけます。全室に天然温泉の露天風呂を設置し、潮風と木々の景観をお楽しみください。",
    descriptionEn:
      "Spend leisurely time in a spacious room. Each room is equipped with a natural hot spring open-air bath. Enjoy the scenery of sea breeze and trees.",
    amenities: [
      { id: "wifi", name: "無料Wi-Fi", nameEn: "Free Wi-Fi" },
      { id: "safe", name: "金庫", nameEn: "Safe" },
      { id: "tv", name: "大型テレビ", nameEn: "Large TV" },
      { id: "aircon", name: "エアコン", nameEn: "Air Conditioning" },
      { id: "organic", name: "オーガニックアメニティ", nameEn: "Organic Amenities" },
    ],
    images: [
      {
        url: "/images/rooms/atami-comfort-1.jpg",
        alt: "コンフォートスイート リビング",
        isPrimary: true,
      },
      { url: "/images/rooms/atami-comfort-2.jpg", alt: "コンフォートスイート 露天風呂" },
      { url: "/images/plans/breakfast-1.jpg", alt: "朝食" },
    ],
    features: ["天然温泉露天風呂", "潮風と木々のゆらぎ", "広々とした空間"],
    hasPrivateOnsen: true,
    viewType: "forest",
  },
  {
    id: "atami-luxury-suite",
    hotelId: "fufu-atami",
    name: "ラグジュアリースイート",
    nameEn: "Luxury Suite",
    type: "suite",
    size: 90,
    capacity: 4,
    pricePerNight: 160000,
    description:
      "最上級の広さと設備を誇るスイートルーム。天然温泉の露天風呂に加え、スチームサウナを完備。潮風と自然環境を存分にお楽しみいただけます。",
    descriptionEn:
      "A suite room boasting the finest space and facilities. In addition to a natural hot spring open-air bath, it features a steam sauna. Fully enjoy the sea breeze and natural environment.",
    amenities: [
      { id: "wifi", name: "無料Wi-Fi", nameEn: "Free Wi-Fi" },
      { id: "safe", name: "金庫", nameEn: "Safe" },
      { id: "tv", name: "大型テレビ", nameEn: "Large TV" },
      { id: "aircon", name: "エアコン", nameEn: "Air Conditioning" },
      { id: "organic", name: "オーガニックアメニティ", nameEn: "Organic Amenities" },
      { id: "sauna", name: "スチームサウナ", nameEn: "Steam Sauna" },
    ],
    images: [
      {
        url: "/images/rooms/atami-luxury-1.jpg",
        alt: "ラグジュアリースイート リビング",
        isPrimary: true,
      },
      { url: "/images/rooms/atami-luxury-2.jpg", alt: "ラグジュアリースイート 露天風呂" },
      { url: "/images/rooms/atami-luxury-3.jpg", alt: "ラグジュアリースイート サウナ" },
      { url: "/images/plans/french-2.jpg", alt: "特選フレンチコース" },
      { url: "/images/plans/seafood-2.jpg", alt: "厳選海鮮料理" },
    ],
    features: ["天然温泉露天風呂", "スチームサウナ", "潮風と木々のゆらぎ", "広々とした空間"],
    hasPrivateOnsen: true,
    viewType: "forest",
  },
];
