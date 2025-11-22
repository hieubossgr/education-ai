import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import ContactPopup from "@/components/ContactPopup";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  BookOpen,
  Target,
  Users,
  Award,
  CheckCircle2,
  Star,
  TrendingUp,
  Clock,
} from "lucide-react";
import { getAllCourses } from "@/data/courseData";

const Index = () => {
  const [showContactPopup, setShowContactPopup] = useState(false);
  const featuredCourses = getAllCourses().slice(0, 3);

  const benefits = [
    {
      icon: Target,
      title: "Lộ trình rõ ràng",
      description: "Học có hệ thống từ cơ bản đến nâng cao",
    },
    {
      icon: Users,
      title: "Giáo viên giỏi",
      description: "Đội ngũ giảng viên nhiều năm kinh nghiệm",
    },
    {
      icon: Award,
      title: "Chứng chỉ uy tín",
      description: "Chứng nhận hoàn thành khóa học chất lượng",
    },
    {
      icon: TrendingUp,
      title: "Tiến độ rõ ràng",
      description: "Theo dõi quá trình học tập dễ dàng",
    },
  ];

  const testimonials = [
    {
      name: "Nguyễn Minh An",
      avatar: "A",
      rating: 5,
      comment:
        "Khóa học rất hay, giúp em hiểu sâu hơn về các dạng bài toán. Giáo viên giảng dễ hiểu!",
    },
    {
      name: "Trần Thị Bích",
      avatar: "B",
      rating: 5,
      comment:
        "Lộ trình học rất khoa học, em đã tự tin hơn rất nhiều với môn Toán sau khóa học này.",
    },
    {
      name: "Lê Hoàng Phúc",
      avatar: "P",
      rating: 5,
      comment:
        "Bài tập phong phú, đề thi thử chuẩn. Em đã đỗ trường chuyên nhờ khóa học này!",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary-hover text-white py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('Overview.jpg')] opacity-10 bg-cover bg-center" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Chinh phục Toán 9 cùng MathPro9
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Nền tảng học Toán trực tuyến hàng đầu với phương pháp giảng dạy hiện đại,
              giúp bạn tự tin đạt điểm cao
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/courses">
                <Button size="lg" variant="secondary" className="h-14 px-8 text-lg">
                  Khám phá khóa học
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-lg bg-white/10 border-white text-white hover:bg-white hover:text-primary"
                onClick={() => setShowContactPopup(true)}
              >
                Tư vấn miễn phí
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              { number: "10,000+", label: "Học viên" },
              { number: "50+", label: "Khóa học" },
              { number: "95%", label: "Hài lòng" },
              { number: "4.9/5", label: "Đánh giá" },
            ].map((stat, index) => (
              <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <p className="text-4xl font-bold text-primary mb-2">{stat.number}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Khóa học nổi bật</h2>
            <p className="text-lg text-muted-foreground">
              Các khóa học được yêu thích nhất
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {featuredCourses.map((course, index) => (
              <Card
                key={course.id}
                className="hover-lift overflow-hidden animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-48">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-bold text-primary shadow-lg">
                    {course.category === "offline" ? "Liên hệ" : course.price}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                  <p className="text-muted-foreground mb-4">{course.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-sm">
                      <Users className="w-4 h-4 text-primary" />
                      <span>{course.students}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 text-primary fill-primary" />
                      <span>{course.rating}/5</span>
                    </div>
                  </div>
                  <Link to={`/course/${course.slug}`}>
                    <Button className="w-full">Xem chi tiết</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link to="/courses">
              <Button size="lg" variant="outline">
                Xem tất cả khóa học
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Tại sao chọn Toán 9 Pro?
            </h2>
            <p className="text-lg text-muted-foreground">
              Những lợi ích bạn nhận được khi học tập cùng chúng tôi
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="text-center hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <benefit.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Học viên nói gì về chúng tôi
            </h2>
            <p className="text-lg text-muted-foreground">
              Hàng nghìn học sinh đã đạt kết quả cao
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-bold">{testimonial.name}</p>
                      <div className="flex gap-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.comment}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-hover text-white">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Sẵn sàng chinh phục Toán 9?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Đăng ký ngay để nhận ưu đãi đặc biệt cho khóa học đầu tiên
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="h-14 px-8 text-lg"
            onClick={() => setShowContactPopup(true)}
          >
            Đăng ký ngay
          </Button>
        </div>
      </section>
      <Footer />

      <ContactPopup
        isOpen={showContactPopup}
        onClose={() => setShowContactPopup(false)}
      />
    </div>
  );
};

export default Index;
