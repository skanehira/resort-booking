import type { Hotel } from "../../types";

export const mockHotels: Hotel[] = [
  {
    id: "fufu-kawaguchiko",
    name: "ふふ 河口湖",
    nameEn: "Fufu Kawaguchiko",
    area: "山梨県",
    description:
      "富士山を望む河口湖畔に佇む全室スイートのラグジュアリーリゾート。四季折々の富士の絶景と共に、心安らぐひとときを。",
    imageUrl: "/images/hotels/kawaguchiko.jpg",
    features: ["富士山ビュー", "温泉", "日本料理"],
  },
  {
    id: "fufu-nara",
    name: "ふふ 奈良",
    nameEn: "Fufu Nara",
    area: "奈良県",
    description:
      "古都奈良の森に抱かれた隠れ家リゾート。悠久の歴史と自然が織りなす静謐な空間で、心身を解き放つ滞在を。",
    imageUrl: "/images/hotels/nara.jpg",
    features: ["古都の風情", "森林浴", "フレンチ"],
  },
  {
    id: "fufu-atami",
    name: "ふふ 熱海",
    nameEn: "Fufu Atami",
    area: "静岡県",
    description:
      "相模湾を一望する熱海の高台に位置するリゾート。海と空が溶け合う絶景と、源泉かけ流しの温泉を堪能。",
    imageUrl: "/images/hotels/atami.jpg",
    features: ["オーシャンビュー", "源泉かけ流し", "会席料理"],
  },
  {
    id: "fufu-nikko",
    name: "ふふ 日光",
    nameEn: "Fufu Nikko",
    area: "栃木県",
    description:
      "世界遺産・日光の社寺に程近い森の中のリゾート。四季の移ろいを感じながら、自然と調和した滞在を。",
    imageUrl: "/images/hotels/nikko.jpg",
    features: ["世界遺産", "紅葉", "創作料理"],
  },
];
