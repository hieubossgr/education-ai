import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
// import CourseCard from "@/components/ui/card"
import ContactPopup from "@/components/ContactPopup";
import { getCourseBySlug, getRelatedCourses } from "@/lib/courses";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Star, Users, Clock, PlayCircle, FileText, PenTool, CheckCircle, ChevronRight, ShoppingCart } from "lucide-react";
import { getCurrentUser, enrollCourse } from "@/lib/auth";
import { toast } from "sonner";

const CourseDetail = () => {
  const { id } = useParams();
  const { slug } = useParams();
  const [showContactPopup, setShowContactPopup] = useState(false);
  const navigate = useNavigate();
  const course = getCourseBySlug(slug || "");
  const [contactOpen, setContactOpen] = useState(false);
  const [expandedLesson, setExpandedLesson] = useState<string | null>(null);

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Không tìm thấy khóa học</h1>
            <Button asChild>
              <Link to="/courses">Quay lại danh sách khóa học</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedCourses = getRelatedCourses(course.id);

  const handleEnroll = () => {
    const user = getCurrentUser();
    if (!user) {
      toast.error("Vui lòng đăng nhập để đăng ký khóa học");
      navigate("/login");
      return;
    }
    setContactOpen(true);
  };

  const handleAddToCart = () => {
    const user = getCurrentUser();
    if (!user) {
      toast.error("Vui lòng đăng nhập");
      navigate("/login");
      return;
    }
    toast.success("Đã thêm vào giỏ hàng");
  };

  const toggleLesson = (lessonId: string) => {
    setExpandedLesson(expandedLesson === lessonId ? null : lessonId);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Breadcrumb */}
      <div className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">Trang chủ</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/courses" className="hover:text-primary">Khóa học</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">{course.title}</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="inline-block px-3 py-1 bg-primary-foreground/20 rounded-full text-sm font-semibold mb-4">
                {course.category === 'online' ? 'Đại số' : course.category === 'offline' ? 'Hình học' : 'Ôn thi'}
              </div>
              
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              
              <p className="text-lg opacity-90 mb-6">{course.description}</p>

              <div className="flex items-center gap-6 mb-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{course.rating}</span>
                  <span className="opacity-75">({course.reviews} đánh giá)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  <span>{course.students} học viên</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  <span>{course.duration}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <span className="text-xl font-bold">
                    {course.instructor.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="text-sm opacity-75">Giảng viên</p>
                  <p className="font-semibold">{course.instructor.name}</p>
                </div>
              </div>
            </div>

            {/* Price Card */}
            <div className="lg:col-span-1">
              <div className="bg-card text-card-foreground rounded-lg p-6 shadow-xl sticky top-24">
                <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg mb-6 flex items-center justify-center">
                  <div className="text-8xl font-bold text-primary/20">
                    {course.category === 'online' ? '∑' : course.category === 'offline' ? '∠' : '∫'}
                  </div>
                </div>

                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-3xl font-bold text-primary">
                    {course.price.toLocaleString('vi-VN')}đ
                  </span>
                  <span className="text-lg text-muted-foreground line-through">
                    {course.originalPrice.toLocaleString('vi-VN')}đ
                  </span>
                </div>

                <div className="space-y-3 mb-6">
                  <Button className="w-full" size="lg" onClick={handleEnroll}>
                    Đăng ký ngay
                  </Button>
                  <Button variant="outline" className="w-full" size="lg" onClick={handleAddToCart}>
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Thêm vào giỏ hàng
                  </Button>
                </div>

                <div className="space-y-3">
                  {course.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3 text-sm">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Tabs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-8">
                  <TabsTrigger value="overview">Tổng quan</TabsTrigger>
                  <TabsTrigger value="curriculum">Nội dung khóa học</TabsTrigger>
                  <TabsTrigger value="instructor">Giảng viên</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-4">Giới thiệu khóa học</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {course.longDescription}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-4">Bạn sẽ học được gì?</h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {course.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-4">Yêu cầu</h3>
                    <ul className="space-y-2">
                      {course.requirements.map((req, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TabsContent>

                <TabsContent value="curriculum">
                  <div className="mb-4">
                    <h2 className="text-2xl font-bold">Nội dung khóa học</h2>
                    <p className="text-muted-foreground">
                      {course.chapters.length} chương • {course.chapters.reduce((acc, ch) => acc + ch.lessons.length, 0)} bài học • {course.duration}
                    </p>
                  </div>

                  <Accordion type="single" collapsible className="space-y-4">
                    {course.chapters.map((chapter) => (
                      <AccordionItem key={chapter.id} value={chapter.id} className="border rounded-lg px-6">
                        <AccordionTrigger className="hover:no-underline">
                          <div className="flex items-center justify-between w-full pr-4">
                            <span className="font-semibold">{chapter.title}</span>
                            <span className="text-sm text-muted-foreground">
                              {chapter.lessons.length} bài học
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-2 pt-4">
                            {chapter.lessons.map((lesson) => (
                              <div key={lesson.id}>
                                <button
                                  onClick={() => toggleLesson(lesson.id)}
                                  className="w-full flex items-center justify-between p-3 rounded hover:bg-muted/50 transition-colors text-left"
                                >
                                  <div className="flex items-center gap-3 flex-1">
                                    <PlayCircle className="h-5 w-5 text-primary flex-shrink-0" />
                                    <span className="text-sm">{lesson.title}</span>
                                  </div>
                                  <span className="text-sm text-muted-foreground">{lesson.duration}</span>
                                </button>
                                
                                {expandedLesson === lesson.id && (
                                  <div className="ml-8 mt-2 grid grid-cols-2 gap-3 pb-3">
                                    {lesson.videoUrl && (
                                      <a
                                        href={lesson.videoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 p-3 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 transition-colors"
                                      >
                                        <PlayCircle className="h-4 w-4" />
                                        <div>
                                          <p className="text-sm font-medium">Video bài học</p>
                                          <p className="text-xs">Xem video giảng dạy chi tiết</p>
                                        </div>
                                      </a>
                                    )}
                                    
                                    {lesson.documentUrl && (
                                      <a
                                        href={lesson.documentUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 p-3 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                                      >
                                        <FileText className="h-4 w-4" />
                                        <div>
                                          <p className="text-sm font-medium">Tài liệu học tập</p>
                                          <p className="text-xs">Bài giảng và lý thuyết</p>
                                        </div>
                                      </a>
                                    )}
                                    
                                    {lesson.homeworkUrl && (
                                      <a
                                        href={lesson.homeworkUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 p-3 rounded-lg bg-orange-50 text-orange-700 hover:bg-orange-100 transition-colors"
                                      >
                                        <PenTool className="h-4 w-4" />
                                        <div>
                                          <p className="text-sm font-medium">Bài tập về nhà</p>
                                          <p className="text-xs">Luyện tập và củng cố kiến thức</p>
                                        </div>
                                      </a>
                                    )}
                                    
                                    {lesson.solutionUrl && (
                                      <a
                                        href={lesson.solutionUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 p-3 rounded-lg bg-green-50 text-green-700 hover:bg-green-100 transition-colors"
                                      >
                                        <CheckCircle className="h-4 w-4" />
                                        <div>
                                          <p className="text-sm font-medium">Chữa bài tập</p>
                                          <p className="text-xs">Hướng dẫn giải chi tiết</p>
                                        </div>
                                      </a>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </TabsContent>

                <TabsContent value="instructor">
                  <div className="bg-card rounded-lg p-6 border">
                    <h2 className="text-2xl font-bold mb-6">Giảng viên</h2>
                    
                    <div className="flex items-start gap-6 mb-6">
                      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-4xl font-bold text-primary">
                          {course.instructor.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="text-2xl font-bold mb-2">{course.instructor.name}</h3>
                        <p className="text-primary font-medium mb-4">{course.instructor.title}</p>
                        
                        <div className="grid grid-cols-3 gap-6 mb-4">
                          <div className="text-center">
                            <p className="text-2xl font-bold text-primary">{course.instructor.experience}</p>
                            <p className="text-sm text-muted-foreground">Kinh nghiệm</p>
                          </div>
                          <div className="text-center">
                            <p className="text-2xl font-bold text-primary">{course.instructor.students}</p>
                            <p className="text-sm text-muted-foreground">Học viên</p>
                          </div>
                          <div className="text-center">
                            <p className="text-2xl font-bold text-primary">{course.instructor.courses}</p>
                            <p className="text-sm text-muted-foreground">Khóa học</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">
                      {course.instructor.bio}
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar - Course Includes */}
            <div className="lg:col-span-1">
              <div className="bg-muted/50 rounded-lg p-6 sticky top-24">
                <h3 className="font-bold text-lg mb-4">Khóa học bao gồm</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <PlayCircle className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">Video chất lượng cao</p>
                      <p className="text-xs text-muted-foreground">Hình ảnh rõ nét, âm thanh sống động</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <FileText className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">Tài liệu học tập</p>
                      <p className="text-xs text-muted-foreground">Bài giảng, bài tập đầy đủ</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">Hỗ trợ 24/7</p>
                      <p className="text-xs text-muted-foreground">Giải đáp thắc mắc mọi lúc</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">Truy cập 1 năm</p>
                      <p className="text-xs text-muted-foreground">Học lại trong vòng 1 năm</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Users className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">Học mọi nơi</p>
                      <p className="text-xs text-muted-foreground">Trên máy tính và điện thoại</p>
                    </div>
                  </div>
                </div>

                <Button className="w-full mt-6" size="lg" onClick={handleEnroll}>
                  Chia sẻ khóa học
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Courses */}
      {relatedCourses.length > 0 && (
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-8">Khóa học liên quan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* {relatedCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))} */}
            </div>
          </div>
        </section>
      )}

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
