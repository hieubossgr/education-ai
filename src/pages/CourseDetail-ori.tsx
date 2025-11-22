import { useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import ContactPopup from "@/components/ContactPopup";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  BookOpen,
  Clock,
  Users,
  Star,
  CheckCircle2,
  Play,
  Target,
  Award,
} from "lucide-react";

const courseData: Record<string, any> = {
  "1": {
    id: 1,
    slug: "dai-so-9-can-bac-hai",
    title: "Đại số 9 - Căn bậc hai",
    image: "https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?w=1200&q=80",
    description:
      "Khóa học toàn diện về căn bậc hai, giúp học sinh nắm vững lý thuyết và thực hành với hàng trăm bài tập từ cơ bản đến nâng cao.",
    price: "499.000đ",
    lessons: 24,
    duration: "8 tuần",
    students: 1240,
    rating: 4.8,
    curriculum: [
      {
        title: "Chương 1: Căn bậc hai số học",
        lessons: [
          "Khái niệm căn bậc hai",
          "Tính chất của căn bậc hai",
          "Bài tập áp dụng",
        ],
      },
      {
        title: "Chương 2: Biểu thức liên hợp",
        lessons: [
          "Khử mẫu của biểu thức chứa căn",
          "Trục căn thức ở mẫu",
          "Rút gọn biểu thức",
        ],
      },
      {
        title: "Chương 3: Phương trình chứa căn",
        lessons: [
          "Giải phương trình căn bản",
          "Phương trình nâng cao",
          "Bài tập tổng hợp",
        ],
      },
    ],
    benefits: [
      "Video bài giảng HD chất lượng cao",
      "Tài liệu PDF đầy đủ và chi tiết",
      "Hơn 200 bài tập từ dễ đến khó",
      "Giải đáp thắc mắc 24/7",
      "Thi thử định kỳ hàng tuần",
      "Chứng chỉ hoàn thành khóa học",
    ],
  },
  "2": {
    id: 2,
    slug: "hinh-hoc-9-duong-tron",
    title: "Hình học 9 - Đường tròn",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&q=80",
    description:
      "Chinh phục hoàn toàn chủ đề đường tròn với phương pháp học hiệu quả, bài giảng sinh động và hàng trăm bài tập thực hành.",
    price: "549.000đ",
    lessons: 28,
    duration: "9 tuần",
    students: 980,
    rating: 4.9,
    curriculum: [
      {
        title: "Chương 1: Đường tròn cơ bản",
        lessons: ["Định nghĩa và tính chất", "Đường kính và dây cung", "Vị trí tương đối"],
      },
      {
        title: "Chương 2: Góc với đường tròn",
        lessons: ["Góc ở tâm", "Góc nội tiếp", "Góc tạo bởi tiếp tuyến"],
      },
      {
        title: "Chương 3: Tứ giác nội tiếp",
        lessons: ["Điều kiện nội tiếp", "Tính chất đặc biệt", "Bài toán nâng cao"],
      },
    ],
    benefits: [
      "Hình vẽ minh họa 3D sinh động",
      "Phương pháp học hiệu quả",
      "150+ bài tập có lời giải chi tiết",
      "Group Facebook riêng hỗ trợ",
      "Ôn tập định kỳ",
      "Cam kết đầu ra",
    ],
  },
  "3": {
    id: 3,
    slug: "on-thi-vao-10-tong-hop",
    title: "Ôn thi vào 10 - Tổng hợp",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&q=80",
    description:
      "Lộ trình ôn tập toàn diện cho kỳ thi vào lớp 10, bao gồm tất cả chuyên đề quan trọng với đề thi thử chất lượng cao.",
    price: "899.000đ",
    lessons: 48,
    duration: "12 tuần",
    students: 2150,
    rating: 5.0,
    curriculum: [
      {
        title: "Phần 1: Đại số",
        lessons: ["Căn bậc hai", "Phương trình", "Hệ phương trình", "Hàm số"],
      },
      {
        title: "Phần 2: Hình học",
        lessons: ["Đường tròn", "Tam giác", "Tứ giác", "Hình học không gian"],
      },
      {
        title: "Phần 3: Đề thi thử",
        lessons: ["10 đề thi thử chuẩn", "Giải chi tiết", "Chấm điểm tự động"],
      },
    ],
    benefits: [
      "Lộ trình học rõ ràng 12 tuần",
      "Tổng hợp 500+ bài tập hay",
      "10 đề thi thử chất lượng cao",
      "Chữa bài 1-1 với giáo viên",
      "Cam kết đạt điểm cao",
      "Tài liệu độc quyền",
    ],
  },
};

const CourseDetail = () => {
  const { slug } = useParams();
  const { id } = useParams();
  const [showContactPopup, setShowContactPopup] = useState(false);

  const course = courseData[id || ""];

  if (!course) {
    return <Navigate to="/courses" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <div className="relative h-[400px] bg-gradient-to-br from-primary to-primary-hover">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl animate-fade-in">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  {course.title}
                </h1>
                <p className="text-xl text-white/90 mb-6">{course.description}</p>
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center gap-2 text-white">
                    <Star className="w-5 h-5 fill-white" />
                    <span className="font-semibold">{course.rating}/5</span>
                  </div>
                  <div className="flex items-center gap-2 text-white">
                    <Users className="w-5 h-5" />
                    <span>{course.students} học viên</span>
                  </div>
                  <div className="flex items-center gap-2 text-white">
                    <Clock className="w-5 h-5" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white">
                    <BookOpen className="w-5 h-5" />
                    <span>{course.lessons} bài học</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Nội dung khóa học */}
              <Card className="animate-fade-in">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-primary" />
                    Nội dung khóa học
                  </h2>
                  <div className="space-y-4">
                    {course.curriculum.map((chapter: any, index: number) => (
                      <div key={index} className="border-l-4 border-primary pl-4">
                        <h3 className="font-bold text-lg mb-2">{chapter.title}</h3>
                        <ul className="space-y-2">
                          {chapter.lessons.map((lesson: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                              <Play className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                              <span>{lesson}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Lợi ích */}
              <Card className="animate-fade-in">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Award className="w-6 h-6 text-primary" />
                    Lợi ích khi tham gia
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {course.benefits.map((benefit: string, index: number) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Lộ trình học */}
              <Card className="animate-fade-in">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Target className="w-6 h-6 text-primary" />
                    Lộ trình học tập
                  </h2>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        1
                      </div>
                      <div>
                        <h3 className="font-bold mb-1">Học lý thuyết cơ bản</h3>
                        <p className="text-muted-foreground text-sm">
                          Nắm vững kiến thức nền tảng qua video bài giảng
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        2
                      </div>
                      <div>
                        <h3 className="font-bold mb-1">Thực hành bài tập</h3>
                        <p className="text-muted-foreground text-sm">
                          Rèn luyện kỹ năng qua hàng trăm bài tập đa dạng
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        3
                      </div>
                      <div>
                        <h3 className="font-bold mb-1">Kiểm tra định kỳ</h3>
                        <p className="text-muted-foreground text-sm">
                          Đánh giá tiến độ học tập qua các bài kiểm tra
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24 animate-fade-in">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="text-4xl font-bold text-primary mb-2">
                      {course.price}
                    </div>
                    <p className="text-muted-foreground">Thanh toán một lần</p>
                  </div>

                  <Button
                    className="w-full h-12 text-lg mb-4"
                    onClick={() => setShowContactPopup(true)}
                  >
                    Đăng ký học ngay
                  </Button>

                  <div className="space-y-3 pt-4 border-t">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium">Thời lượng</p>
                        <p className="text-sm text-muted-foreground">{course.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium">Bài học</p>
                        <p className="text-sm text-muted-foreground">{course.lessons} bài</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium">Học viên</p>
                        <p className="text-sm text-muted-foreground">{course.students} người</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <ContactPopup
        isOpen={showContactPopup}
        onClose={() => setShowContactPopup(false)}
        courseName={course.title}
      />
    </div>
  );
};

export default CourseDetail;
