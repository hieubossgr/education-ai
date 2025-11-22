import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { User, BookOpen, Award, TrendingUp } from "lucide-react";

const Profile = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
    setLoading(false);
  }, []);

  if (loading) {
    return <div>Đang tải...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Dữ liệu giả lập khóa học đã mua
  const enrolledCourses = [
    {
      id: 1,
      name: "Đại số 9 - Căn bậc hai",
      progress: 65,
      totalLessons: 24,
      completedLessons: 16,
    },
    {
      id: 2,
      name: "Hình học 9 - Đường tròn",
      progress: 40,
      totalLessons: 28,
      completedLessons: 11,
    },
    {
      id: 3,
      name: "Ôn thi vào 10 - Tổng hợp",
      progress: 15,
      totalLessons: 48,
      completedLessons: 7,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* User Info Header */}
          <Card className="mb-8 animate-fade-in">
            <CardContent className="p-8">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-3xl font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
                  <p className="text-muted-foreground">{user.email}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="animate-slide-up">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{enrolledCourses.length}</p>
                    <p className="text-sm text-muted-foreground">Khóa học đã mua</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      {Math.round(
                        enrolledCourses.reduce((acc, c) => acc + c.progress, 0) /
                          enrolledCourses.length
                      )}
                      %
                    </p>
                    <p className="text-sm text-muted-foreground">Tiến độ trung bình</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      {enrolledCourses.reduce((acc, c) => acc + c.completedLessons, 0)}
                    </p>
                    <p className="text-sm text-muted-foreground">Bài học hoàn thành</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enrolled Courses */}
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-primary" />
                Khóa học của tôi
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {enrolledCourses.map((course, index) => (
                  <div
                    key={course.id}
                    className="border rounded-lg p-6 hover-lift animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold mb-2">{course.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {course.completedLessons}/{course.totalLessons} bài học
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">{course.progress}%</p>
                        <p className="text-xs text-muted-foreground">Hoàn thành</p>
                      </div>
                    </div>
                    <Progress value={course.progress} className="h-3" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;
