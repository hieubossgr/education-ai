import { Facebook, Phone, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-neutral-800 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Về chúng tôi */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold mb-4 text-primary">MathPro9</h3>
            <p className="text-gray-300 text-sm">
              <span className="text-gray-300 font-medium">Học kỷ luật - học chủ động</span>
            </p>
            <p className="text-gray-300 text-sm">
              <span className="text-gray-300 font-medium">Nền tảng học Toán lớp 9</span>
            </p>
            <p className="text-gray-300 text-sm">
              <span className="text-gray-300 font-medium">Chinh phục kỳ thi vào 10</span>
            </p>
          </div>

          {/* Tài nguyên học tập */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Tài nguyên học tập</h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-300 hover:text-primary transition-colors">
                  Chuyên đề Toán 9
                </a>
              </li>
              <li>
                <a href="/" className="text-gray-300 hover:text-primary transition-colors">
                  Bộ đề thi thử
                </a>
              </li>
            </ul>
          </div>

          {/* Khoá học */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Khoá học</h4>
            <ul className="space-y-2">
              <li>
                <a href="/courses?filter=online" className="text-gray-300 hover:text-primary transition-colors text-sm">
                  Khoá học online
                </a>
              </li>
              <li>
                <a href="/courses?filter=offline" className="text-gray-300 hover:text-primary transition-colors text-sm">
                  Khoá học offline
                </a>
              </li>
              <li>
                <a href="/courses?filter=exam" className="text-gray-300 hover:text-primary transition-colors text-sm">
                  Ôn thi vào 10
                </a>
              </li>
            </ul>
          </div>

          {/* Liên hệ */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Liên hệ</h4>
            <div className="space-y-3">
              <a
                href="tel:0375570525"
                className="flex items-center gap-2 text-gray-300 hover:text-primary transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>0375 570 525</span>
              </a>
              <a
                href="https://zalo.me/0375570525"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-300 hover:text-primary transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat Zalo</span>
              </a>
              <a
                href="https://facebook.com/toan9pro"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-300 hover:text-primary transition-colors"
              >
                <Facebook className="w-5 h-5" />
                <span>Facebook Page</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; 2025 MathPro9. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
