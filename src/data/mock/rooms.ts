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
    amenities: [
      { id: "wifi", name: "無料Wi-Fi" },
      { id: "minibar", name: "ミニバー" },
      { id: "safe", name: "金庫" },
      { id: "tv", name: "大型テレビ" },
      { id: "aircon", name: "エアコン" },
    ],
    images: [
      {
        url: "/images/rooms/kawaguchiko-fuji-1.jpg",
        alt: "富士スイート リビング",
        isPrimary: true,
      },
      { url: "/images/rooms/kawaguchiko-fuji-2.jpg", alt: "富士スイート ベッドルーム" },
      { url: "/images/rooms/kawaguchiko-fuji-3.jpg", alt: "富士スイート 露天風呂" },
    ],
    features: ["富士山正面", "客室露天風呂", "テラス"],
    hasPrivateOnsen: true,
    viewType: "mountain",
  },
  {
    id: "kawaguchiko-lake-suite",
    hotelId: "fufu-kawaguchiko",
    name: "レイクスイート",
    nameEn: "Lake Suite",
    type: "suite",
    size: 70,
    capacity: 3,
    pricePerNight: 95000,
    description:
      "河口湖の静かな湖面を眺める穏やかな空間。湖畔の自然と一体となる癒しのひとときをお過ごしください。",
    amenities: [
      { id: "wifi", name: "無料Wi-Fi" },
      { id: "minibar", name: "ミニバー" },
      { id: "safe", name: "金庫" },
      { id: "tv", name: "大型テレビ" },
      { id: "aircon", name: "エアコン" },
    ],
    images: [
      {
        url: "/images/rooms/kawaguchiko-lake-1.jpg",
        alt: "レイクスイート リビング",
        isPrimary: true,
      },
      { url: "/images/rooms/kawaguchiko-lake-2.jpg", alt: "レイクスイート ベッドルーム" },
    ],
    features: ["湖畔ビュー", "テラス"],
    hasPrivateOnsen: false,
    viewType: "river",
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
    amenities: [
      { id: "wifi", name: "無料Wi-Fi" },
      { id: "minibar", name: "ミニバー" },
      { id: "safe", name: "金庫" },
      { id: "tv", name: "大型テレビ" },
      { id: "aircon", name: "エアコン" },
      { id: "kitchen", name: "簡易キッチン" },
    ],
    images: [
      { url: "/images/rooms/nara-forest-1.jpg", alt: "フォレストヴィラ 外観", isPrimary: true },
      { url: "/images/rooms/nara-forest-2.jpg", alt: "フォレストヴィラ リビング" },
      { url: "/images/rooms/nara-forest-3.jpg", alt: "フォレストヴィラ 露天風呂" },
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
    amenities: [
      { id: "wifi", name: "無料Wi-Fi" },
      { id: "minibar", name: "ミニバー" },
      { id: "safe", name: "金庫" },
      { id: "tv", name: "大型テレビ" },
      { id: "aircon", name: "エアコン" },
    ],
    images: [
      { url: "/images/rooms/nara-garden-1.jpg", alt: "ガーデンスイート 和室", isPrimary: true },
      { url: "/images/rooms/nara-garden-2.jpg", alt: "ガーデンスイート 庭園ビュー" },
    ],
    features: ["日本庭園ビュー", "和室"],
    hasPrivateOnsen: false,
    viewType: "garden",
  },
  // ふふ 熱海
  {
    id: "atami-ocean-suite",
    hotelId: "fufu-atami",
    name: "オーシャンスイート",
    nameEn: "Ocean Suite",
    type: "suite",
    size: 90,
    capacity: 2,
    pricePerNight: 150000,
    description:
      "相模湾の大パノラマを独占する最上階スイート。インフィニティ露天風呂から、海と空が一体となる絶景を。",
    amenities: [
      { id: "wifi", name: "無料Wi-Fi" },
      { id: "minibar", name: "ミニバー" },
      { id: "safe", name: "金庫" },
      { id: "tv", name: "大型テレビ" },
      { id: "aircon", name: "エアコン" },
      { id: "espresso", name: "エスプレッソマシン" },
    ],
    images: [
      {
        url: "/images/rooms/atami-ocean-1.jpg",
        alt: "オーシャンスイート リビング",
        isPrimary: true,
      },
      { url: "/images/rooms/atami-ocean-2.jpg", alt: "オーシャンスイート 露天風呂" },
      { url: "/images/rooms/atami-ocean-3.jpg", alt: "オーシャンスイート 夕景" },
    ],
    features: ["オーシャンビュー", "インフィニティ露天風呂", "最上階"],
    hasPrivateOnsen: true,
    viewType: "ocean",
  },
];
