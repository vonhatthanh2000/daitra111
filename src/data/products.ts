import type { Product } from "../types";

export const products: Product[] = [
  {
    id: "ceremonial-matcha-30g",
    displayOrder: 1,
    name: "Matcha hạng nghi lễ",
    subtitle: "Vụ đầu mùa, Uji, Nhật Bản",
    price: 700000,
    originalPrice: 850000,
    category: "Bột Matcha",
    weight: "30g",
    image:
      "https://images.unsplash.com/photo-1565117661210-fd54898de423?w=600&h=600&fit=crop&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1565117661210-fd54898de423?w=600&h=600&fit=crop&auto=format&q=80",
    ],
    badge: "Bán chạy nhất",
    rating: 4.9,
    description:
      "Matcha hạng nghi lễ tinh tuyển, xay đá từ lá tencha vụ đầu mùa. Sắc xanh ngọc rực rỡ, vị ngọt tự nhiên giàu umami và kết cấu mượt mà. Ngon nhất khi đánh với nước 70°C.",
    details: [
      "Xuất xứ: Uji, Kyoto, Nhật Bản",
      "Phân hạng: Nghi lễ",
      "Vụ thu hoạch: Mùa xuân 2024",
      "Caffeine: ~70mg mỗi phần",
      "Phù hợp: Pha truyền thống, latte",
    ],
    isFeatured: true,
  },
  {
    id: "culinary-matcha-100g",
    displayOrder: 2,
    name: "Matcha làm bánh",
    subtitle: "Bột trà đa dụng hằng ngày",
    price: 450000,
    category: "Bột Matcha",
    weight: "100g",
    image:
      "https://images.unsplash.com/photo-1566373049939-704ea187ef98?w=600&h=600&fit=crop&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1566373049939-704ea187ef98?w=600&h=600&fit=crop&auto=format&q=80",
    ],
    badge: "Giá tốt",
    rating: 4.7,
    description:
      "Matcha đậm vị, phù hợp làm bánh, sinh tố và latte lạnh. Màu xanh tươi giữ đẹp khi pha trộn. Được làm từ tencha thu hoạch muộn, với hương cỏ non dịu nhẹ.",
    details: [
      "Xuất xứ: Kagoshima, Nhật Bản",
      "Phân hạng: Làm bánh",
      "Vụ thu hoạch: Mùa hè 2024",
      "Caffeine: ~60mg mỗi phần",
      "Phù hợp: Làm bánh, sinh tố, latte",
    ],
    isFeatured: true,
  },
  {
    id: "gyokuro-50g",
    displayOrder: 3,
    name: "Gyokuro che bóng",
    subtitle: "Trà lá “sương ngọc”",
    price: 900000,
    category: "Trà lá",
    weight: "50g",
    image:
      "https://images.unsplash.com/photo-1614740109275-69b54cd90983?w=600&h=600&fit=crop&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1614740109275-69b54cd90983?w=600&h=600&fit=crop&auto=format&q=80",
    ],
    badge: "Cao cấp",
    rating: 4.8,
    description:
      "Gyokuro được che bóng ba tuần trước khi thu hoạch, giúp cô đọng axit amin tạo nên vị ngọt đậm đà, khoáng đạt. Mỗi lá trà hình kim bung nở, cho nước trà xanh sâu đầy đặn.",
    details: [
      "Xuất xứ: Yame, Fukuoka, Nhật Bản",
      "Thời gian che bóng: 21 ngày",
      "Vụ thu hoạch: Mùa xuân 2024",
      "Nhiệt độ pha: 50–60°C",
      "Thời gian hãm: 90 giây",
    ],
    isFeatured: true,
  },
  {
    id: "sencha-80g",
    displayOrder: 4,
    name: "Sencha cao cấp",
    subtitle: "Trà lá hấp kiểu Nhật cổ điển",
    price: 550000,
    category: "Trà lá",
    weight: "80g",
    image:
      "https://images.unsplash.com/photo-1611836579732-d4dd63dc5492?w=600&h=600&fit=crop&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1611836579732-d4dd63dc5492?w=600&h=600&fit=crop&auto=format&q=80",
    ],
    rating: 4.6,
    description:
      "Tươi sáng, hương cỏ non với hậu vị sạch mát — Sencha được hấp sâu (fukamushi) để nước trà đầy hơn và ngọt hơn. Lựa chọn trà xanh hằng ngày cho người yêu sự tinh tế.",
    details: [
      "Xuất xứ: Shizuoka, Nhật Bản",
      "Phong cách: Fukamushi (hấp sâu)",
      "Vụ thu hoạch: Mùa xuân 2024",
      "Nhiệt độ pha: 75°C",
      "Thời gian hãm: 60–90 giây",
    ],
    isFeatured: true,
  },
  {
    id: "genmaicha-80g",
    displayOrder: 5,
    name: "Trà Genmaicha",
    subtitle: "Sencha & gạo lứt rang",
    price: 400000,
    category: "Trà phối",
    weight: "80g",
    image:
      "https://images.unsplash.com/photo-1784751722785-5682fa3df84e?w=600&h=600&fit=crop&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1784751722785-5682fa3df84e?w=600&h=600&fit=crop&auto=format&q=80",
    ],
    badge: "Được yêu thích",
    rating: 4.8,
    description:
      "Sự kết hợp được yêu thích giữa gạo rang và trà xanh, vừa ấm áp vừa đánh thức tinh thần. Hương hạt bùi, ít caffeine — hoàn hảo cho buổi chiều. Thường được dùng cùng bữa ăn Nhật.",
    details: [
      "Xuất xứ: Shizuoka, Nhật Bản",
      "Nền trà: Sencha cao cấp",
      "Thành phần thêm: Gạo genmai rang",
      "Caffeine: ~30mg mỗi phần",
      "Nhiệt độ pha: 80°C",
    ],
    isFeatured: false,
  },
  {
    id: "hojicha-70g",
    displayOrder: 6,
    name: "Hojicha rang",
    subtitle: "Trà xanh rang hương mộc mạc",
    price: 350000,
    category: "Trà phối",
    weight: "70g",
    image:
      "https://images.unsplash.com/photo-1755685068178-4b57210ddcd4?w=600&h=600&fit=crop&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1755685068178-4b57210ddcd4?w=600&h=600&fit=crop&auto=format&q=80",
    ],
    rating: 4.7,
    description:
      "Được rang ở nhiệt độ cao, Hojicha giảm phần lớn caffeine và có thêm hương rang, caramel đậm đà. Nước trà màu hổ phách, êm dịu, lý tưởng cho buổi tối hoặc ngày se lạnh.",
    details: [
      "Xuất xứ: Kyoto, Nhật Bản",
      "Nền trà: Thân và lá Bancha",
      "Chế biến: Rang nhiệt độ cao",
      "Caffeine: ~10mg mỗi phần",
      "Nhiệt độ pha: 90°C",
    ],
    isFeatured: false,
  },
  {
    id: "jasmine-green-60g",
    displayOrder: 7,
    name: "Trà viên Ngọc Rồng hoa nhài",
    subtitle: "Trà xanh cuộn tay ướp hoa nhài",
    price: 600000,
    category: "Trà phối",
    weight: "60g",
    image:
      "https://images.unsplash.com/photo-1624893464449-22a7e40de7c9?w=600&h=600&fit=crop&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1624893464449-22a7e40de7c9?w=600&h=600&fit=crop&auto=format&q=80",
    ],
    rating: 4.9,
    description:
      "Những lá trà xanh non được cuộn tay thành viên nhỏ và ướp cùng hoa nhài tươi qua nhiều chu kỳ. Mỗi viên bung nở thành nước trà sáng trong, hương hoa và vị ngọt nhẹ.",
    details: [
      "Xuất xứ: Phúc Kiến, Trung Quốc",
      "Ướp hương: 5 lần với hoa nhài tươi",
      "Vụ thu hoạch: Mùa xuân 2024",
      "Nhiệt độ pha: 80°C",
      "Thời gian hãm: 2–3 phút",
    ],
    isFeatured: false,
  },
  {
    id: "dragon-well-50g",
    displayOrder: 8,
    name: "Long Tỉnh (Dragon Well)",
    subtitle: "Trà lá dẹt sao chảo, Hàng Châu",
    price: 800000,
    category: "Trà lá",
    weight: "50g",
    image:
      "https://images.unsplash.com/photo-1704079698754-5e621edb610b?w=600&h=600&fit=crop&auto=format&q=80",
    images: [
      "https://images.unsplash.com/photo-1704079698754-5e621edb610b?w=600&h=600&fit=crop&auto=format&q=80",
    ],
    badge: "Giới hạn",
    rating: 4.8,
    description:
      "Một trong những trà xanh danh tiếng nhất Trung Quốc: lá dẹt màu ngọc được sao chảo, tạo nên vị hạt dẻ ngọt đặc trưng. Nước trà nhẹ nhưng phức hợp, hậu vị sạch và dài.",
    details: [
      "Xuất xứ: Tây Hồ, Hàng Châu, Trung Quốc",
      "Phân hạng: Trước tiết Thanh Minh",
      "Chế biến: Lá dẹt sao chảo",
      "Vụ thu hoạch: Tháng 3 năm 2024",
      "Nhiệt độ pha: 75°C",
    ],
    isFeatured: false,
  },
];

export const featuredProducts = products.filter((p) => p.isFeatured);
