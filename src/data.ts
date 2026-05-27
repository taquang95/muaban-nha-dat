export interface BenefitItem {
  id: number;
  title: string;
  description: string;
  stepNumber: string;
}

export interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatarUrl?: string;
}

export interface NotificationItem {
  id: number;
  message: string;
}

export const BENEFITS_ITEMS: BenefitItem[] = [
  {
    id: 1,
    stepNumber: "01",
    title: "Khám sức khỏe tổng quát",
    description: "Nhận diện ngay sổ đỏ thật/giả, tự kiểm tra quy hoạch và tình trạng tranh chấp nhà đất tại cơ quan nhà nước."
  },
  {
    id: 2,
    stepNumber: "02",
    title: "Giao kèo đặt cọc an toàn",
    description: "Nắm rõ checklist nội dung bắt buộc phải có trong hợp đồng cọc để người bán không thể lật kèo."
  },
  {
    id: 3,
    stepNumber: "03",
    title: "Tránh bẫy \"hợp đồng 2 giá\"",
    description: "Hiểu rõ rủi ro khôn lường khi kê khai giá thấp lúc công chứng để bảo vệ quyền lợi hợp pháp của chính mình."
  },
  {
    id: 4,
    stepNumber: "04",
    title: "Thanh toán & Bàn giao",
    description: "Bí quyết không giao 100% tiền khi chưa sang tên xong, và cách dùng tài khoản phong tỏa ngân hàng an toàn."
  },
  {
    id: 5,
    stepNumber: "05",
    title: "Kê khai Thuế đúng hạn",
    description: "Liệt kê chi tiết ai phải đóng khoản phí nào, nộp ở đâu để không bị phạt tiền chậm nộp."
  },
  {
    id: 6,
    stepNumber: "06",
    title: "Soi lỗi sổ hồng mới",
    description: "8 điểm bắt buộc phải kiểm tra ngay tại bộ phận một cửa trước khi mang sổ về cất tủ."
  }
];

export const TESTIMONIALS_ITEMS: TestimonialItem[] = [
  {
    id: 1,
    name: "Chị Lan",
    role: "Khách mua nhà",
    content: "Trước đây chị rất sợ bị lừa khi mua nhà. Nhờ đọc file cẩm nang của Nam mà chị biết cách tự lên phường check quy hoạch. Rất thực tế!",
    rating: 5
  },
  {
    id: 2,
    name: "Anh Hưng",
    role: "Nhà đầu tư mới",
    content: "Phần chia sẻ về cách thanh toán qua tài khoản phong tỏa rất hay. Tài liệu ngắn gọn, dễ hiểu, anh đã in ra để áp dụng luôn.",
    rating: 5
  },
  {
    id: 3,
    name: "Chú Tiến",
    role: "Khách mua chung cư",
    content: "Cách Nam hướng dẫn kiểm tra sổ mới giúp chú phát hiện ra sai sót nhỏ ở số CCCD và đính chính được ngay. Cảm ơn Nam nhiều.",
    rating: 5
  }
];

export const POPUP_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 1,
    message: "Anh Tuấn (Hải Phòng) - Vừa nhận tài liệu (2 phút trước)"
  },
  {
    id: 2,
    message: "Chị Hạnh (Hà Nội) - Vừa nhận tài liệu (1 phút trước)"
  },
  {
    id: 3,
    message: "Anh Long (Quận 7, HCM) - Vừa nhận tài liệu (Đồng bộ thành công)"
  },
  {
    id: 4,
    message: "Cô Mai (Đà Nẵng) - Vừa đăng ký nhận quà tặng miễn phí"
  }
];
