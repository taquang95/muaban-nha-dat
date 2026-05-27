import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle2,
  FileText,
  Download,
  User,
  Mail,
  Phone,
  ShieldCheck,
  AlertCircle,
  ExternalLink,
  Star,
  MapPin,
  Sparkles,
  Clock,
  ArrowRight,
  Lock,
  BookOpen,
  Award,
  Check,
  X,
  Send,
  MessageSquare,
  FileDown,
  ChevronRight,
  ChevronLeft
} from "lucide-react";
import {
  BENEFITS_ITEMS,
  TESTIMONIALS_ITEMS,
  POPUP_NOTIFICATIONS,
  BenefitItem,
  TestimonialItem,
  NotificationItem
} from "./data";

export default function App() {
  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionProgress, setSubmissionProgress] = useState(0);
  const [progressStatus, setProgressStatus] = useState("");
  
  // Track detailed Mautic submission results for testing & troubleshooting
  const [mauticResult, setMauticResult] = useState<{
    success: boolean;
    mode: "idle" | "development_simulated" | "production_synced" | "connection_error_or_cors";
    error?: string;
    url?: string;
    formId?: string;
    payload?: any;
  }>({ success: false, mode: "idle" });
  
  // Validation errors
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [agreeError, setAgreeError] = useState("");

  // Notification states
  const [activeNotificationIdx, setActiveNotificationIdx] = useState(0);
  const [showNotification, setShowNotification] = useState(true);

  // Countdown timer (Starts at 14m 52s for high-converting realistic urgency)
  const [timeLeft, setTimeLeft] = useState(892); 

  // Interactive book preview modal state
  const [selectedBenefit, setSelectedBenefit] = useState<BenefitItem | null>(null);
  const [showInteractivePreview, setShowInteractivePreview] = useState(false);

  // Scarcity state (Count of spots remaining)
  const [spotsRemaining, setSpotsRemaining] = useState(5);

  // Time left formatting
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 120) {
          // Keep it tense but don't hit 0 completely immediately
          return prev;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Switch toast notification every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setShowNotification(false);
      setTimeout(() => {
        setActiveNotificationIdx((prev) => (prev + 1) % POPUP_NOTIFICATIONS.length);
        setShowNotification(true);
      }, 500); // fade out length
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Form validator
  const validateForm = () => {
    let isValid = true;
    if (!name.trim()) {
      setNameError("Vui lòng nhập họ và tên của bạn");
      isValid = false;
    } else {
      setNameError("");
    }

    if (!email.trim()) {
      setEmailError("Vui lòng nhập email nhận tài liệu");
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Email không đúng định dạng");
      isValid = false;
    } else {
      setEmailError("");
    }

    if (!agreed) {
      setAgreeError("Bạn phải đồng ý nhận tài liệu qua Email cá nhân");
      isValid = false;
    } else {
      setAgreeError("");
    }

    return isValid;
  };

  // Connect and submit data to Mautic CRM Form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmissionProgress(5);
    setProgressStatus("Đang mã hóa thông tin bảo mật...");

    // Stage 1
    setTimeout(() => {
      setSubmissionProgress(30);
      setProgressStatus("Thiết lập kênh truyền số mã hóa SSL...");
    }, 400);

    // Hardcoded production Mautic configurations requested directly by Nguyễn Nam
    const mauticUrl = "https://crm.nambds.vn";
    const mauticFormId = "13";

    const isSimulated = false;
    let finalMode: "development_simulated" | "production_synced" | "connection_error_or_cors" = "development_simulated";
    let errorMessage = "";

    const payloadObj = {
      name,
      email
    };

    // Stage 2
    setTimeout(() => {
      setSubmissionProgress(65);
      setProgressStatus(`Đang truyền tải & đồng bộ dữ liệu tới Mautic CRM qua bảo mật SSL...`);
    }, 900);

    try {
      const response = await fetch("/api/mautic-submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payloadObj)
      });

      const responseData = await response.json();

      if (!response.ok || !responseData.success) {
        throw new Error(responseData.error || `HTTP Error status: ${response.status}`);
      }
      
      finalMode = "production_synced";
    } catch (error: any) {
      errorMessage = error instanceof Error ? error.message : String(error);
      finalMode = "connection_error_or_cors";
      console.error("Mautic proxy submit failed:", error);
    }

    // Stage 3
    setTimeout(() => {
      setSubmissionProgress(100);
      setProgressStatus("Đồng bộ hoàn tất! Đang chuyển tiếp...");
      
      setMauticResult({
        success: finalMode === "production_synced",
        mode: finalMode,
        error: errorMessage,
        url: mauticUrl,
        formId: mauticFormId,
        payload: payloadObj
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
      setSpotsRemaining((prev) => Math.max(1, prev - 1));
    }, 1500);
  };

  // Helper function to download Nguyễn Nam's handbook directly
  const triggerFileDownload = () => {
    const borderDecor = "========================================================\n";
    const docContent = 
`${borderDecor}
CẨM NANG MUA BÁN NHÀ ĐẤT AN TOÀN 2026
Tác giả: Nguyễn Nam BĐS (Hotline/Zalo: 0987.182.666)
Website chính thức: https://nambds.vn
${borderDecor}

Chào ${name}! 

Chúc mừng bạn đã sở hữu cuốn cẩm nang thực chiến này. Dưới đây là tóm tắt quy trình 6 bước Nam chia sẻ để giúp bạn giao dịch bất động sản an toàn tuyệt đối trong năm 2026:

BƯỚC 1: KHÁM SỨC KHỎE TỔNG QUÁT SỔ ĐỎ
- Biết cách đối chiếu vân hoa văn, chữ ký, con dấu của Sở TNMT.
- Tự lên Ủy ban Nhân dân Phường hoặc Văn phòng đăng ký văn phòng đất đai kiểm tra quy hoạch mới nhất (Tránh quy hoạch làm đường, công viên, dự án treo).
- Tìm hiểu tình trạng tranh chấp thực tế (hỏi lối xóm xung quanh, tổ trưởng dân phố).

BƯỚC 2: GIAO KÈO ĐẶT CỌC AN TOÀN
- Hợp đồng cọc bắt buộc phải ghi rõ giá trị chuyển nhượng thực tế, phạt cọc gấp đôi, trách nhiệm đóng thuế phí.
- Phải có biên nhận nhận tiền cọc riêng, có người làm chứng độc lập ký tên.

BƯỚC 3: TRÁNH BẪY "HỢP ĐỒNG HAI GIÁ"
- Không kê khai giá bán trên hợp đồng công chứng quá thấp để trốn thuế. Cơ quan thuế năm 2026 siết rất chặt điều này, có thể bị trả hồ sơ phạt nặng hoặc vướng lao lý hình sự nếu bị thanh tra.

BƯỚC 4: THANH TOÁN & BÀN GIAO AN TOÀN
- Không thanh toán hết 100% khi chưa hoàn thành thủ tục sang tên đổi chủ tại Văn phòng ĐKĐĐ.
- Khuyên dùng dịch vụ tài khoản phong tỏa thanh toán của ngân hàng uy tín để đảm bảo tiền chỉ được giải ngân cho bên bán sau khi sổ hồng đã chuyển tên hoàn tất.

BƯỚC 5: KÊ KHAI THUẾ ĐÚNG HẠN SỐ ĐỎ
- Khai thuế thu nhập cá nhân (2% cho bên bán) và Lệ phí trước bạ (0.5% cho bên mua) trong vòng 10 ngày kể từ ngày ký hợp đồng công chứng để tránh bị tính tiền phạt chậm nộp mỗi ngày.

BƯỚC 6: SOI LỖI SỔ HỒNG MỚI BÀN GIAO
- Kiểm tra chính xác 8 điểm tại bộ phận một cửa: Tên họ chủ quyền mới, số căn cước công dân, kích thước ranh giới thửa đất, diện tích sàn, sơ đồ đường đi, tình trạng ghi chú nợ thuế phí trước khi đem về cất tủ.

Nếu bạn gặp khó khăn hay cần Nam trực tiếp hỗ trợ/đồng hành tư vấn, đừng ngần ngại gọi hoặc nhắn tin riêng cho Nam nhé:
- Hotline của Nam: 0987.182.666
- Kết bạn Zalo cá nhân của Nam để nhận tư vấn pháp lý 24/7 hoàn toàn miễn phí: http://zlcn.nambds.vn/

Chúc bạn luôn Mua nhà bình an - Pháp lý vững vàng!
Trân trọng,
Nguyễn Nam BĐS`;

    const blob = new Blob([docContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Cam-Nang-Mua-Ban-Nha-Dat-An-Toan-2026-Nguyen-Nam-BDS.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setName("");
    setEmail("");
    setSubmissionProgress(0);
    setProgressStatus("");
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] text-slate-800 font-sans antialiased selection:bg-rose-500 selection:text-white overflow-x-hidden relative">
        {/* HEADER SECTION IN THANK YOU PAGE AS IN SCREENSHOT */}
        <header className="relative border-b border-slate-200 bg-white shadow-sm z-40 sticky top-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            {/* Left side Creator Brand */}
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center border border-amber-400/20 shadow-sm">
                <Award className="h-5 w-5 text-slate-950 stroke-[2.5]" />
              </div>
              <span className="font-serif text-base sm:text-lg font-bold tracking-tight text-slate-900 uppercase">
                NGUYỄN NAM BĐS
              </span>
            </div>
            
            {/* Right side BACK TO MAIN button */}
            <button
              onClick={handleResetForm}
              className="group flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-600 hover:text-slate-900 transition shadow-sm cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4 transform group-hover:-translate-x-0.5 transition" />
              <span>QUAY LẠI</span>
            </button>
          </div>
        </header>

        {/* MAIN BODY OF THANK YOU VIEW */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 flex flex-col items-center">
          
          {/* Main big red bold headline (REQUIRED WORDINGS) */}
          <div className="text-center space-y-2 mb-10">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#D11F36] uppercase tracking-wide leading-tight drop-shadow-sm font-sans animate-pulse">
              ĐÃ GỬI EMAIL!
            </h1>
            <p className="text-slate-500 font-semibold text-base sm:text-lg">
              Hãy làm theo hướng dẫn bên dưới
            </p>
          </div>

          {/* 3 Steps in columns layout (Responsive) matching exact imagery custom alignment */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mb-12">
            
            {/* Step 1 Card */}
            <div className="bg-white border border-slate-200/80 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all overflow-hidden flex flex-col justify-between group">
              <div className="w-full flex-1 overflow-hidden">
                <img 
                  src="https://i.postimg.cc/wMLdwmwv/1.png" 
                  alt="Kiểm tra hộp thư Inbox" 
                  className="w-full h-auto object-contain transition duration-500 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="bg-slate-50 border-t border-slate-100 px-5 py-4 text-center">
                <p className="font-bold text-slate-800 text-sm sm:text-base">
                  Kiểm tra hộp thư <span className="text-rose-600">Inbox (Chính)</span>
                </p>
              </div>
            </div>

            {/* Step 2 Card */}
            <div className="bg-white border border-slate-200/80 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all overflow-hidden flex flex-col justify-between group">
              <div className="w-full flex-1 overflow-hidden">
                <img 
                  src="https://i.postimg.cc/D0LKxXxv/2.png" 
                  alt="Kiểm tra tab Thư rác" 
                  className="w-full h-auto object-contain transition duration-500 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="bg-slate-50 border-t border-slate-100 px-5 py-4 text-center">
                <p className="font-bold text-slate-800 text-sm sm:text-base">
                  Kiểm tra tab <span className="text-rose-600">Thư rác (Spam)</span>
                </p>
              </div>
            </div>

            {/* Step 3 Card */}
            <div className="bg-white border border-rose-200 rounded-2xl shadow-[0_12px_40px_rgba(209,31,54,0.08)] hover:shadow-[0_12px_40px_rgba(209,31,54,0.12)] transition-all overflow-hidden flex flex-col justify-between ring-2 ring-rose-500/20 group">
              <div className="w-full flex-1 overflow-hidden">
                <img 
                  src="https://i.postimg.cc/L5LMx1x8/3.png" 
                  alt="Báo không phải thư rác" 
                  className="w-full h-auto object-contain transition duration-500 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="bg-rose-50 border-t border-rose-100 px-5 py-4 text-center">
                <p className="font-bold text-slate-800 text-sm sm:text-base uppercase tracking-tight">
                  Bấm <span className="text-[#D11F36] font-extrabold">"NOT SPAM"</span> để nhận tài liệu
                </p>
              </div>
            </div>

          </div>

          {/* Interactive Checklist Box below steps */}
          <div className="w-full max-w-3xl bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-[0_4px_30px_rgba(0,0,0,0.02)] space-y-6">
            
            {/* Step 1 */}
            <div className="flex items-start space-x-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-sm flex items-center justify-center shadow-md shadow-blue-500/10">1</span>
              <p className="text-slate-700 text-sm sm:text-base font-semibold leading-relaxed pt-0.5 animate-fade-in">
                Kiểm tra hộp thư <span className="font-bold text-slate-900 border-b border-dashed border-slate-400">Inbox (Hộp thư đến)</span> hoặc tab <span className="font-bold text-slate-900 border-b border-dashed border-slate-400">Promotions (Quảng cáo)</span>.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex items-start space-x-4 border-t border-slate-100 pt-5">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-sm flex items-center justify-center shadow-md shadow-blue-500/10">2</span>
              <p className="text-slate-700 text-sm sm:text-base font-semibold leading-relaxed pt-0.5">
                Nếu không thấy, vui lòng kiểm tra mục <span className="font-bold text-slate-900 border-b border-dashed border-slate-400">Spam (Thư rác)</span>.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex items-start space-x-4 border-t border-slate-100 pt-5">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#D11F36] text-white font-bold text-sm flex items-center justify-center shadow-md shadow-rose-500/10">3</span>
              <div className="space-y-1">
                <p className="text-[#D11F36] font-extrabold text-sm uppercase tracking-widest font-sans">QUAN TRỌNG:</p>
                <p className="text-slate-700 text-sm sm:text-base font-semibold leading-relaxed">
                  Nếu mail nằm trong Spam, hãy bấm nút <span className="font-bold text-[#D11F36] underline select-all">"Report not spam"</span> để đảm bảo bạn nhận được tài liệu từ Nguyễn Nam.
                </p>
              </div>
            </div>

          </div>

          {/* Subtext warning */}
          <p className="text-xs sm:text-sm text-slate-400 italic text-center mt-6">
            * Email tự động có thể mất 30s để đến hộp thư của bạn.
          </p>

          {/* Return button and support lock badges */}
          <div className="mt-8 flex flex-col items-center space-y-4">
            <button 
              onClick={handleResetForm}
              className="inline-flex items-center space-x-2 text-slate-600 hover:text-slate-900 text-xs sm:text-sm font-bold transition duration-150 py-2 px-5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 shadow-sm cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Quay lại trang chính</span>
            </button>
            
            <div className="flex items-center space-x-1.5 text-[10px] sm:text-xs text-slate-400 font-extrabold tracking-widest uppercase">
              <ShieldCheck className="h-4 w-4 text-emerald-500 stroke-[2.5]" />
              <span>BẢO MẬT & HỖ TRỢ 24/7</span>
            </div>
          </div>

        </main>

        {/* SIMPLE FOOTER */}
        <footer className="border-t border-slate-200 bg-white py-8 mt-12 text-xs text-slate-400">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-3">
              <span className="font-serif font-bold text-slate-700 uppercase tracking-tight text-sm">NGUYỄN NAM BĐS</span>
              <div className="flex space-x-2 text-slate-400">
                <a href="https://fb.nambds.vn" target="_blank" className="hover:text-amber-500" referrerPolicy="no-referrer">Facebook</a>
                <span>•</span>
                <a href="https://www.youtube.com/@mrnambds" target="_blank" className="hover:text-amber-500" referrerPolicy="no-referrer">YouTube</a>
              </div>
            </div>
            <span>© 2026 Nguyễn Nam BĐS. Bảo lưu mọi quyền.</span>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#060D1E] text-slate-100 font-sans antialiased selection:bg-amber-500 selection:text-slate-900 overflow-x-hidden">
      
      {/* Decorative ambient background lights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-950/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[20%] right-10 w-80 h-80 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[60%] left-5 w-[500px] h-[500px] bg-slate-900/40 rounded-full blur-3xl pointer-events-none" />

      {/* HEADER SECTION */}
      <header className="relative border-b border-slate-900 bg-[#060D1E]/90 backdrop-blur-lg z-40 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo brand / Creator info */}
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/10 border border-amber-400/20">
              <Award className="h-6 w-6 text-[#060D1E] stroke-[2.5]" />
            </div>
            <div>
              <span className="block font-serif text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-1.5 h-6">
                NGUYỄN NAM <span className="text-amber-500 text-xs sm:text-sm font-sans px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 font-medium">BĐS</span>
              </span>
              <span className="block text-[10px] sm:text-xs text-slate-400 font-medium tracking-widest uppercase">Pháp Lý Vững Vàng • Mua Nhà Bình An</span>
            </div>
          </div>

          {/* Quick contact / Right items */}
          <div className="flex items-center space-x-4">
            <a 
              href="tel:0987182666" 
              className="hidden md:flex items-center space-x-2 text-slate-300 hover:text-amber-400 text-sm font-semibold transition"
            >
              <Phone className="h-4 w-4 text-amber-500 animate-pulse" />
              <span>Hotline: 0987.182.666</span>
            </a>
            
            <a 
              href="http://zlcn.nambds.vn/" 
              target="_blank" 
              className="flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs sm:text-sm font-semibold transition shadow-md shadow-blue-900/10 border border-blue-500/30"
              referrerPolicy="no-referrer"
            >
              <MessageSquare className="h-3.5 sm:h-4 w-3.5 sm:w-4" />
              <span className="hidden xs:inline">Hỗ trợ Zalo</span>
              <span className="xs:hidden">Zalo</span>
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION - Split Layout with deep premium colors */}
      <section className="relative pt-8 pb-16 lg:pt-16 lg:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* HERO LEFT - PDF/Book Mockup Container */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
              
              <div className="relative group w-full max-w-[380px] xs:max-w-[420px] sm:max-w-lg">
                
                {/* Glowing neon halo behind the book */}
                <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-500 to-amber-700 rounded-2xl blur-xl opacity-30 group-hover:opacity-40 transition duration-700" />
                
                {/* Simulated luxury platform */}
                <div className="absolute bottom-[-16px] left-[5%] right-[5%] h-5 bg-amber-500/10 blur-md rounded-full pointer-events-none" />

                {/* Main image structured exact mockup with high styling */}
                <div className="relative overflow-hidden rounded-2xl bg-[#09101F] p-5 border border-slate-800 shadow-2xl transition duration-500 hover:scale-[1.01] flex flex-col items-center">
                  
                  {/* Trust Badge overlay */}
                  <div className="absolute top-6 left-6 z-10 bg-[#060D1E]/95 border border-amber-500/30 backdrop-blur rounded-full px-3.5 py-1.5 shadow-lg flex items-center space-x-1.5">
                    <CheckCircle2 className="h-4 w-4 text-amber-500" />
                    <span className="text-xs font-bold text-amber-400 tracking-wide uppercase">Cập nhật 2026</span>
                  </div>

                  {/* Scarcity overlay top right */}
                  <div className="absolute top-6 right-6 z-10 bg-rose-600/95 text-white rounded-full px-3 py-1 text-xs font-bold shadow-lg animate-bounce">
                    Chỉ còn 5 suất
                  </div>

                  {/* EXACT IMAGE REQUIRED IN SPEC */}
                  <div id="handbook-mockup-wrap" className="relative flex justify-center mt-2 w-full pt-6">
                    <img 
                      src="https://i.postimg.cc/1R2mnt3M/bia-sach.png" 
                      alt="Cẩm nang mua bán nhà đất an toàn 2026" 
                      className="w-full max-w-full shadow-[0_0_35px_rgba(234,179,8,0.25)] hover:shadow-[0_0_50px_rgba(234,179,8,0.45)] rounded-lg border-4 border-yellow-500 transition duration-500 hover:brightness-105 hover:scale-[1.03] cursor-zoom-in"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Visual handbook accent footer bar */}
                  <div className="w-full mt-4 pt-3 border-t border-slate-900 flex justify-between items-center text-xs text-slate-400 font-medium">
                    <span className="flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5 text-amber-500" /> Sổ Tay Thực Chiến PDF
                    </span>
                    <span className="flex items-center gap-1 text-emerald-400">
                      <Sparkles className="h-3 w-3" /> Đã có 500+ người mua nhà tải về
                    </span>
                  </div>
                </div>

                {/* Secondary small support floating details */}
                <div className="absolute -bottom-6 -right-2 bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/20 rounded-xl p-3 backdrop-blur hidden md:block max-w-[200px] shadow-lg">
                  <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
                    🔑 Đúc kết trực tiếp từ kinh nghiệm hỗ trợ tư vấn pháp lý <span className="text-[#fef08a] font-bold">12 năm</span> của Nguyễn Nam BĐS.
                  </p>
                </div>
              </div>

              {/* Scarcity counter badge row under image for desktop */}
              <div className="mt-10 lg:mr-4 w-full max-w-[380px] sm:max-w-md flex flex-wrap justify-between gap-4 text-center">
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl px-4 py-3 flex-1 min-w-[140px] shadow-sm">
                  <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-bold">TRẠNG THÁI</span>
                  <span className="text-emerald-400 font-extrabold text-sm flex items-center justify-center gap-1.5 mt-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" /> Đã tải: 528 lượt
                  </span>
                </div>
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl px-4 py-3 flex-1 min-w-[140px] shadow-sm">
                  <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-bold">ĐỊNH DẠNG</span>
                  <span className="text-white font-bold text-sm mt-1 block">File PDF cực nét</span>
                </div>
              </div>

            </div>

            {/* HERO RIGHT - VALUE PROP + HIGH CONVERTING LEAD FORM */}
            <div className="lg:col-span-7 flex flex-col space-y-8">
              
              {/* Copywriting Headlines with high-end typography */}
              <div className="space-y-4 text-center lg:text-left">
                
                {/* PRE-TITLE */}
                <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-1.5 text-xs text-yellow-500 font-extrabold tracking-wide uppercase">
                  <Sparkles className="h-3 w-3 mr-1 animate-spin" />
                  <span>Quà tặng thực chiến cho Người Mua Nhà</span>
                </div>

                {/* MAIN TITLE (REQUIRED EXACT VIETNAMESE) */}
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold uppercase tracking-tight text-white leading-tight">
                  CẨM NANG MUA BÁN NHÀ ĐẤT <span className="block lg:inline text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600">AN TOÀN 2026</span>
                </h1>

                {/* SUB-TITLE (REQUIRED EXACT VIETNAMESE) */}
                <p className="text-base sm:text-lg text-slate-300 font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0 border-l-2 border-amber-500 pl-4 py-1 italic">
                  "Chỉ với quy trình 6 bước, Nam sẽ giúp bạn tự kiểm tra pháp lý, đặt cọc và sang tên an toàn, không bao giờ mất tiền oan vì thiếu hiểu biết."
                </p>

                {/* Highlight badges for Scarcity & Trust (REQUIRED EXACT TEXTS) */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 text-sm">
                  
                  {/* Scarcity 1: Giá gốc 2.000.000đ -> Miễn phí hôm nay */}
                  <span className="bg-slate-900/80 border border-slate-800 px-3.5 py-1.5 rounded-lg flex items-center space-x-2">
                    <span className="text-slate-400 line-through text-xs">Giá gốc 2.000.000đ</span>
                    <span className="text-amber-400 font-extrabold">Miễn phí hôm nay</span>
                  </span>

                  {/* Scarcity 2: Chỉ còn 5 suất cuối cùng */}
                  <span className="bg-rose-950/30 border border-rose-500/20 text-rose-300 font-semibold px-3.5 py-1.5 rounded-lg flex items-center space-x-1.5">
                    <Clock className="h-3.5 w-3.5 text-rose-400 shrink-0" />
                    <span>Chỉ còn {spotsRemaining} suất cuối cùng</span>
                  </span>
                  
                  {/* Trust badge: Đã có 500+ người mua nhà tải về */}
                  <span className="bg-[#0E203B] border border-blue-800/40 text-blue-300 font-semibold px-3.5 py-1.5 rounded-lg flex items-center space-x-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                    <span>Đã có 500+ người mua nhà tải về</span>
                  </span>

                </div>
              </div>

              {/* HIGH-CONVERTING LEAD CAPTURE FORM CONTAINER (Visually highlighted as core goal) */}
              <div id="lead-form-section" className="relative">
                
                {/* Visual border golden frame accent is stunning */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-700 rounded-2xl blur opacity-25" />
                
                <div className="relative bg-[#091225] border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden">
                  
                  {/* Background decoration in the card */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl pointer-events-none" />

                  {/* IN PROGRESS SUBMITTING STATE */}
                  <AnimatePresence mode="wait">
                    {isSubmitting && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center py-12 text-center"
                      >
                        <div className="relative h-16 w-16 mb-6">
                          <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
                          <div className="absolute inset-0 rounded-full border-4 border-amber-500 border-t-transparent animate-spin" />
                          <Download className="absolute inset-4 h-8 w-8 text-amber-500 animate-pulse" />
                        </div>
                        <h4 className="text-lg font-bold text-white mb-2">Đang liên kết dữ liệu quà tặng...</h4>
                        <p className="text-xs text-slate-400 max-w-sm mb-4">{progressStatus}</p>
                        
                        {/* Interactive dynamic progress bar */}
                        <div className="w-full max-w-xs bg-slate-800 h-2 rounded-full overflow-hidden mb-2">
                          <motion.div 
                            className="bg-gradient-to-r from-amber-500 to-yellow-400 h-full"
                            style={{ width: `${submissionProgress}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono text-amber-500 font-semibold">{submissionProgress}%</span>
                      </motion.div>
                    )}

                    {/* SUCCESS PANEL - DOWNLOAD COMPLETED */}
                    {!isSubmitting && isSubmitted && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="py-4 text-center"
                      >
                        <div className="mx-auto h-16 w-16 bg-emerald-500/15 rounded-full flex items-center justify-center border border-emerald-500/30 mb-5">
                          <Check className="h-9 w-9 text-emerald-400 stroke-[3]" />
                        </div>
                        
                        <h3 className="text-2xl font-serif font-bold text-white mb-2">Đăng Ký Thành Công!</h3>
                        <p className="text-sm text-slate-300 max-w-md mx-auto mb-6">
                          Cảm ơn <span className="font-bold text-emerald-400">{name}</span>! Cuốn tài liệu đã được gửi về email của bạn: <span className="text-amber-300 font-mono text-xs">{email}</span>. Đồng thời, tệp tin cũng đã được chuẩn bị tải về máy của bạn cực kỳ nhanh chóng.
                        </p>

                        {/* Interactive download outcomes and quick reads */}
                        <div className="bg-[#050B15] border border-slate-800/80 rounded-xl p-4 mb-6 text-left space-y-3">
                          <h4 className="text-xs font-bold text-amber-400 tracking-wider uppercase mb-1 flex items-center justify-between">
                            <span>BẠN CÓ THỂ THỰC HIỆN TIẾP THEO:</span>
                            <span className="text-emerald-400 text-[10px] animate-pulse">● Đã Sẵn Sàng</span>
                          </h4>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            <button 
                              onClick={triggerFileDownload}
                              className="px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-amber-400 hover:bg-slate-850 text-xs font-bold text-slate-200 hover:text-amber-400 transition flex items-center justify-center gap-1.5 shadow-md"
                            >
                              <FileDown className="h-4 w-4" />
                              <span>Tải Lại Sổ Tay PDF</span>
                            </button>
                            
                            <button 
                              onClick={() => setShowInteractivePreview(true)}
                              className="px-4 py-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 text-xs font-bold text-amber-400 transition flex items-center justify-center gap-1.5"
                            >
                              <BookOpen className="h-4 w-4" />
                              <span>Đọc Thử Trực Tuyến</span>
                            </button>
                          </div>
                        </div>

                        <div className="p-4 bg-blue-950/20 border border-blue-900/30 rounded-xl max-w-md mx-auto text-xs text-left leading-relaxed text-slate-300">
                          <span className="font-bold text-yellow-500 block mb-1">🎁 Quà tặng gia tăng kèm theo:</span>
                          Nếu bạn cần hỗ trợ rà soát kiểm tra hợp đồng đặt cọc hoặc gánh lo pháp lý, hãy chụp gửi sổ gửi qua Zalo riêng của Nam nhé. Nam luôn phản hồi sớm nhất!
                        </div>

                        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                          <a 
                            href="http://zlcn.nambds.vn/" 
                            target="_blank"
                            className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-lg text-xs tracking-wider uppercase text-center transition flex justify-center items-center gap-2"
                            referrerPolicy="no-referrer"
                          >
                            <MessageSquare className="h-4 w-4" />
                            <span>nhắn zalo riêng với nam</span>
                          </a>
                          
                          <button
                            onClick={handleResetForm}
                            className="bg-slate-900 border border-slate-800 text-slate-400 hover:text-white px-5 py-3 rounded-lg text-xs font-bold uppercase transition"
                          >
                            Đăng ký tài khoản khác
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* MAIN FORM CODE - DELIVERING CAPTURE CONVERSION */}
                    {!isSubmitting && !isSubmitted && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        {/* FORM HEADER (REQUIRED EXACT TEXT) */}
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-900">
                          <h3 className="text-xl sm:text-2xl font-serif font-extrabold text-white tracking-tight flex items-center gap-2">
                            <FileText className="h-5 sm:h-6 w-5 sm:w-6 text-amber-500" />
                            <span>Đăng ký nhận tài liệu</span>
                          </h3>
                          <div className="text-right">
                            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold block">Thời gian nhận</span>
                            <span className="text-yellow-500 text-sm font-mono font-bold flex items-center justify-end gap-1 mt-0.5">
                              <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-ping" /> {formatTime(timeLeft)}
                            </span>
                          </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                          
                          {/* Name input */}
                          <div className="space-y-1.5">
                            <label className="block text-xs sm:text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                              <User className="h-4 w-4 text-slate-500" />
                              <span>Họ và tên của bạn <span className="text-amber-500">*</span></span>
                            </label>
                            <div className="relative">
                              <input 
                                type="text"
                                value={name}
                                onChange={(e) => {
                                  setName(e.target.value);
                                  if (nameError) setNameError("");
                                }}
                                placeholder="Họ và tên hoặc tên thường gọi..."
                                className={`w-full bg-[#050C18] border rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all ${
                                  nameError ? "border-rose-500 focus:ring-rose-500" : "border-slate-800 focus:border-amber-500"
                                }`}
                              />
                            </div>
                            {nameError && (
                              <p className="text-rose-400 text-xs font-semibold flex items-center gap-1">
                                <AlertCircle className="h-3 w-3 shrink-0" /> {nameError}
                              </p>
                            )}
                          </div>

                          {/* Email input */}
                          <div className="space-y-1.5">
                            <label className="block text-xs sm:text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                              <Mail className="h-4 w-4 text-slate-500" />
                              <span>Email nhận quà <span className="text-amber-500">*</span></span>
                            </label>
                            <div className="relative">
                              <input 
                                type="email"
                                value={email}
                                onChange={(e) => {
                                  setEmail(e.target.value);
                                  if (emailError) setEmailError("");
                                }}
                                placeholder="Địa chỉ email cá nhân của bạn..."
                                className={`w-full bg-[#050C18] border rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all ${
                                  emailError ? "border-rose-500 focus:ring-rose-500" : "border-slate-800 focus:border-amber-500"
                                }`}
                              />
                            </div>
                            {emailError && (
                              <p className="text-rose-400 text-xs font-semibold flex items-center gap-1">
                                <AlertCircle className="h-3 w-3 shrink-0" /> {emailError}
                              </p>
                            )}
                          </div>

                          {/* Checkbox agreed (REQUIRED EXACT TEXT) */}
                          <div className="pt-2">
                            <label className="relative flex items-start space-x-3 cursor-pointer user-select-none group">
                              <div className="flex items-center h-5 mt-0.5">
                                <input 
                                  type="checkbox"
                                  checked={agreed}
                                  onChange={(e) => {
                                    setAgreed(e.target.checked);
                                    if (agreeError) setAgreeError("");
                                  }}
                                  className="sr-only"
                                />
                                <div className={`h-5 w-5 rounded border flex items-center justify-center transition-all ${
                                  agreed 
                                    ? "bg-amber-500 border-amber-500 text-slate-900" 
                                    : "border-slate-700 bg-[#050C18] group-hover:border-amber-500"
                                }`}>
                                  {agreed && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                                </div>
                              </div>
                              <span className="text-xs sm:text-sm text-slate-300 font-medium">
                                Tôi đồng ý nhận bộ quà tặng qua Email cá nhân.
                              </span>
                            </label>
                            {agreeError && (
                              <p className="text-rose-400 text-xs font-semibold mt-1.5 flex items-center gap-1">
                                <AlertCircle className="h-3 w-3 shrink-0" /> {agreeError}
                              </p>
                            )}
                          </div>

                          {/* BUTTON CTA (REQUIRED EXACT TEXT + Heartbeat effects) */}
                          <div className="pt-3">
                            <button
                              type="submit"
                              className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-[#060D1E] font-extrabold px-6 py-4 rounded-xl text-center shadow-lg hover:shadow-xl hover:shadow-amber-500/10 hover:scale-[1.01] active:scale-[0.99] transition duration-200 text-sm xs:text-base tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer border-b-4 border-amber-600"
                            >
                              <Download className="h-5 w-5 stroke-[2.5] animate-bounce" />
                              <span>TẢI PDF NGAY</span>
                            </button>
                          </div>

                          {/* Subtext below CTA (REQUIRED EXACT TEXT) */}
                          <p className="text-xs text-slate-400 pt-2 leading-relaxed text-center lg:text-left">
                            Cam kết bảo mật 100%. (Nếu cần hỗ trợ pháp lý, bạn có thể nhắn trực tiếp qua Zalo của Nam: <a href="http://zlcn.nambds.vn/" target="_blank" className="text-amber-400 font-bold hover:underline" referrerPolicy="no-referrer">0987.182.666</a>).
                          </p>

                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* REACTION SNEAK PREVIEW DRAWER (FOR ONLINE PREVIEWS) */}
      <AnimatePresence>
        {showInteractivePreview && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#040813]/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-[#091225] border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="p-5 border-b border-slate-800 bg-[#070E1C] flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-amber-500" />
                    <span>Lướt Xem Trực Tuyến: Cẩm Nang Pháp Lý 2026</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">Nhấp vào từng tiêu đề để xem tóm tắt thông tin thực chiến tức thì</p>
                </div>
                <button 
                  onClick={() => setShowInteractivePreview(false)}
                  className="h-8 w-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Grid content preview mapping */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {BENEFITS_ITEMS.map((benefit) => (
                    <div 
                      key={benefit.id}
                      onClick={() => setSelectedBenefit(benefit)}
                      className={`cursor-pointer p-4 rounded-xl border transition text-left relative overflow-hidden flex flex-col ${
                        selectedBenefit?.id === benefit.id 
                          ? "bg-slate-900 border-amber-500 shadow-md shadow-amber-500/5" 
                          : "bg-[#0b1528]/80 border-slate-800/80 hover:bg-slate-900 hover:border-slate-700"
                      }`}
                    >
                      <span className="text-xs font-mono font-bold text-amber-500 mb-1">Bước {benefit.stepNumber}</span>
                      <h4 className="text-sm font-bold text-white mb-2 leading-tight flex items-center gap-1.5">
                        <span>{benefit.title.split(':')[0]}</span>
                        {selectedBenefit?.id === benefit.id && <div className="h-1.5 w-1.5 rounded-full bg-amber-500" />}
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed shrink-0 line-clamp-3">
                        {benefit.description}
                      </p>
                      
                      <div className="mt-4 pt-2 border-t border-slate-800/50 mt-auto flex justify-between items-center text-[10px] text-amber-500 font-semibold uppercase tracking-wider">
                        <span>Xem chi tiết</span>
                        <ChevronRight className="h-3 w-3" />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-5 bg-[#050C16] border border-slate-850 rounded-xl">
                  {selectedBenefit ? (
                    <motion.div 
                      key={selectedBenefit.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-2.5 text-left"
                    >
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-[10px] text-amber-500 font-mono font-bold">BƯỚC {selectedBenefit.stepNumber}</span>
                        <h4 className="text-base font-bold text-white">{selectedBenefit.title}</h4>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed pt-1.5">
                        {selectedBenefit.description}
                      </p>
                      <div className="pt-4 border-t border-slate-900 mt-2 flex items-center gap-3">
                        <span className="text-xs text-slate-400">Tài liệu chi tiết chứa sơ đồ ví dụ trực quan & checklist giấy tờ mẫu.</span>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="text-center py-6 text-slate-400 text-sm">
                      <Sparkles className="h-5 w-5 text-amber-500 mx-auto mb-2 opacity-60" />
                      Nhấp vào bất kỳ thẻ bước nào ở trên để xem phân tích chi tiết của Nguyễn Nam BĐS.
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 border-t border-slate-800 bg-[#070E1C] flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-slate-400 leading-tight">Yêu cầu hoàn toàn miễn phí. Hỗ trợ pháp lý tận tâm.</span>
                <div className="flex gap-2">
                  <button 
                    onClick={triggerFileDownload}
                    className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold hover:bg-amber-400 transition flex items-center gap-1.5"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Tải Về File Full
                  </button>
                  <button 
                    onClick={() => setShowInteractivePreview(false)}
                    className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 hover:text-white transition"
                  >
                    Đóng Xem Thử
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* POPUP NOTIFICATION - Bottom Left (REQUIRED AS "Anh Tuấn (Hải Phòng) - Vừa nhận tài liệu (2 phút trước)") */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="fixed bottom-6 left-6 z-40 max-w-sm"
          >
            <div className="bg-[#091225]/95 border border-amber-500/35 backdrop-blur-md text-white px-4 py-3.5 rounded-xl shadow-2xl flex items-center space-x-3 pr-8 relative overflow-hidden">
              
              {/* Highlight strip border on left side */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500" />
              
              {/* Pulsing indicator visual */}
              <div className="relative flex h-3 w-3 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </div>

              <div>
                {/* REQUIRED EXACT WORDINGS */}
                <p className="text-xs sm:text-sm font-medium text-slate-200">
                  {POPUP_NOTIFICATIONS[activeNotificationIdx].message}
                </p>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold block mt-0.5">HỆ THỐNG PHÁt HÀNH TỰ ĐỘNG</span>
              </div>

              <button 
                onClick={() => setShowNotification(false)}
                className="absolute top-2 right-2 text-slate-500 hover:text-slate-300 shrink-0 transition"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BENEFITS SECTION: 2-column or 3-column grid for "Benefits/What you will achieve" */}
      <section className="relative py-16 lg:py-24 border-t border-slate-900 bg-[#040815]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section heading (REQUIRED EXACT TEXTS) */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight">
              Bạn sẽ đạt được gì nếu đọc cuốn cẩm nang này?
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed italic border-b border-slate-900 pb-3">
              "Quy trình này đã giúp hàng trăm khách hàng của Nam mua được ngôi nhà ưng ý mà không vướng bất kỳ rủi ro pháp lý nào."
            </p>
          </div>

          {/* Grid benefits layout - 2-column or 3-column structure parsed beautifully */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS_ITEMS.map((item) => (
              <div 
                key={item.id}
                onClick={() => {
                  setSelectedBenefit(item);
                  setShowInteractivePreview(true);
                }}
                className="group relative cursor-pointer bg-[#091225]/40 border border-slate-800 hover:border-amber-500/30 rounded-2xl p-6 transition duration-300 shadow-lg hover:shadow-xl hover:shadow-amber-500/5 flex flex-col justify-between overflow-hidden"
              >
                {/* Step indicator top right */}
                <div className="absolute top-4 right-4 text-xs font-mono font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded">
                  BƯỚC {item.stepNumber}
                </div>

                <div className="space-y-4 pt-2">
                  <div className="h-10 w-10 bg-gradient-to-tr from-[#0F1D38] to-[#1E335C] rounded-xl flex items-center justify-center border border-slate-700/50">
                    <CheckCircle2 className="h-5 w-5 text-amber-500 group-hover:text-amber-400 group-hover:scale-110 transition" />
                  </div>
                  
                  {/* EXACT COPY REQUIRED */}
                  <div className="space-y-2">
                    <h3 className="text-base sm:text-lg font-bold text-white select-none">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed select-none">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Simulated interactive helper */}
                <div className="pt-4 mt-6 border-t border-slate-800/80 flex justify-between items-center text-xs text-amber-500 font-semibold uppercase tracking-wider">
                  <span>Nhấp xem bản chi tiết</span>
                  <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1.5 transition" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <a 
              href="#lead-form-section" 
              className="inline-flex items-center space-x-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl transition shadow-lg shadow-amber-500/10 uppercase text-xs sm:text-sm tracking-wide"
            >
              <Download className="h-4 w-4" />
              <span>ĐĂNG KÝ TẢI BẢN FULL MIỄN PHÍ NGAY HÔM NAY</span>
            </a>
          </div>

        </div>
      </section>

      {/* TESTIMONIALS SECTION: A 3-column Testimonial section */}
      <section className="relative py-16 lg:py-24 border-t border-slate-900 bg-[#060D1E]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section heading (REQUIRED EXACT HEADER) */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] text-amber-400 tracking-widest font-bold uppercase block">ĐÁNH GIÁ THỰC TẾ</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight">
              Khách hàng nói gì về tài liệu này?
            </h2>
            <div className="h-1 w-12 bg-amber-500 mx-auto rounded mt-4" />
          </div>

          {/* Testimonial CARDS (3-column) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS_ITEMS.map((item) => (
              <div 
                key={item.id}
                className="bg-[#091225]/65 border border-slate-800/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl relative"
              >
                {/* Glowing quote mark */}
                <span className="absolute bottom-6 right-6 text-7xl font-serif font-black text-amber-500/5 select-none font-sans select-none pointer-events-none">”</span>
                
                <div className="space-y-4">
                  {/* Rating Stars layout */}
                  <div className="flex items-center space-x-1.5">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="h-4.5 w-4.5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>

                  {/* EXACT COPY REQUIRED */}
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed italic">
                    "{item.content}"
                  </p>
                </div>

                {/* Profile metadata info */}
                <div className="mt-8 pt-4 border-t border-slate-800 flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-slate-850 flex items-center justify-center font-bold text-amber-500 border border-slate-700 font-serif">
                    {item.name.replace(/^(Anh|Chị|Chú|Cô)\s+/i, "")[0]}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{item.name}</h4>
                    <span className="block text-xs text-slate-400 font-medium flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3 text-emerald-400 inline" /> {item.role} / Đã áp dụng cẩm nang
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Callout Trust Row under cards */}
          <div className="mt-16 bg-[#091225]/40 border border-slate-800 rounded-2xl p-6 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-3 text-left">
              <div className="h-10 w-10 bg-emerald-500/10 rounded-lg flex items-center justify-center select-none shrink-0">
                <ShieldCheck className="h-6 w-6 text-emerald-400" />
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Tài liệu luôn được Nam kiểm dò định kỳ theo thông tư luật pháp đất đai năm <span className="text-white font-bold">2026</span>. Đảm bảo an toàn không rủi ro.
              </p>
            </div>
            
            <a 
              href="#lead-form-section"
              className="bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-700 text-xs font-bold px-5 py-3 rounded-lg transition shrink-0 uppercase tracking-wider"
            >
              nhận cẩm nang của nam
            </a>
          </div>

        </div>
      </section>

      {/* FOOTER SECTION: Containing social links and contact information (All targets _blank) */}
      <footer className="relative border-t border-slate-900 bg-[#040813] pt-16 pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-slate-900">
            
            {/* FOOTER COL 1 - Author intro block */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-xl bg-amber-500 flex items-center justify-center border border-amber-400/20">
                  <Award className="h-6 w-6 text-[#040813] stroke-[2.5]" />
                </div>
                <div>
                  <span className="block font-serif text-lg font-bold tracking-tight text-white">NGUYỄN NAM BĐS</span>
                  <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-0.5">Pháp Lý Vững Vàng - Mua Nhà Bình An</span>
                </div>
              </div>
              
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
                Chuyên gia tư vấn pháp lý chuyển nhượng nhà đất, gỡ khó quy hoạch, rà soát pháp lý trước giao kèo mua bán. Kinh nghiệm thực chiến giúp bảo an dòng tiền tài sản của người mua nhà tại Việt Nam.
              </p>
              
              {/* Trust Badge Grid */}
              <div className="flex items-center space-x-3.5 pt-3 select-none">
                <div className="flex items-center space-x-1">
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs text-slate-300 font-bold">Uy tín hàng đầu</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs text-slate-300 font-bold">Giải đáp 24/7</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs text-slate-300 font-bold">Miễn phí tư vấn</span>
                </div>
              </div>
            </div>

            {/* FOOTER COL 2 & COL 3 WRAPPER */}
            <div className="lg:col-span-7 col-span-1 grid grid-cols-1 sm:grid-cols-2 gap-8">
              
              {/* CONTACT INFO COLUMN (REQUIRED EXACT VIETNAMESE) */}
              <div className="space-y-4 text-left">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider text-amber-500 font-sans">
                  THÔNG TIN LIÊN HỆ
                </h3>
                
                <ul className="space-y-3.5 text-xs sm:text-sm text-slate-300">
                  <li className="flex items-center space-x-3">
                    <Phone className="h-4.5 w-4.5 text-amber-500 shrink-0" />
                    <span className="font-semibold text-white">Hotline: <a href="tel:0987182666" className="hover:text-amber-400 transition">0987.182.666</a></span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <ExternalLink className="h-4.5 w-4.5 text-amber-500 shrink-0" />
                    <span>Website: <a href="https://nambds.vn" target="_blank" className="text-white hover:text-amber-400 hover:underline transition" referrerPolicy="no-referrer">https://nambds.vn</a></span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <MapPin className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
                    <span>Địa bàn tác nghiệp: Toàn quốc, chủ đạo Hải Phòng, Hà Nội và TP.HCM.</span>
                  </li>
                </ul>
              </div>

              {/* SOCIAL CHANNELS COLUMN - target="_blank" REQUIRED */}
              <div className="space-y-4 text-left">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider text-amber-500 font-sans">
                  KÊNH TRUYỀN THÔNG
                </h3>
                
                <ul className="space-y-3.5 text-xs sm:text-sm text-slate-300">
                  <li className="flex items-center space-x-3">
                    <MessageSquare className="h-4 w-4 text-blue-500 shrink-0" />
                    <span>Zalo cá nhân: <a href="http://zlcn.nambds.vn/" target="_blank" className="font-semibold text-white hover:text-amber-400 hover:underline transition" referrerPolicy="no-referrer">zlcn.nambds.vn</a></span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <ExternalLink className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Facebook: <a href="https://fb.nambds.vn" target="_blank" className="text-white hover:text-amber-400 hover:underline transition" referrerPolicy="no-referrer">fb.nambds.vn</a></span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <ExternalLink className="h-4 w-4 text-rose-500 shrink-0" />
                    <span>YouTube: <a href="https://www.youtube.com/@mrnambds" target="_blank" className="text-white hover:text-amber-400 hover:underline transition" referrerPolicy="no-referrer">@mrnambds</a></span>
                  </li>
                </ul>

                <p className="text-[11px] text-slate-500 pt-1 leading-relaxed">
                  Nhấp vào các liên kết trên để kết nối trực tiếp với Nguyễn Nam trên đa nền tảng xã hội mạng.
                </p>
              </div>

            </div>

          </div>

          {/* LOWER COPYRIGHTS LINES (REQUIRED EXACT VIETNAMESE) */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-xs text-slate-500">
            <div className="space-y-1">
              <p className="font-semibold text-slate-400">
                © 2026 Nguyễn Nam BĐS. All rights reserved.
              </p>
              <p className="text-[10px]">
                Pháp lý vững vàng - Mua nhà bình an.
              </p>
            </div>

            <div className="flex space-x-4 text-[10px] text-slate-600">
              <a href="#lead-form-section" className="hover:text-slate-400">Tuyển Bố Miễn Trừ Trách Nhiệm</a>
              <span>•</span>
              <a href="#lead-form-section" className="hover:text-slate-400">Chính Sách Bảo Mật</a>
              <span>•</span>
              <a href="#lead-form-section" className="hover:text-slate-400">Điều Khoản Sử Dụng</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
