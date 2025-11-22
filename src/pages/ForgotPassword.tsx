import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Mail } from "lucide-react";

const ForgotPassword = () => {
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!emailOrPhone) {
      toast({
        title: "Lỗi",
        description: "Vui lòng nhập email hoặc số điện thoại",
        variant: "destructive",
      });
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find((u: any) => u.email === emailOrPhone || u.phone === emailOrPhone);

    if (user) {
      toast({
        title: "Yêu cầu đã được gửi!",
        description: `Vui lòng liên hệ 0375570525 để đặt lại mật khẩu cho tài khoản ${user.name}`,
      });
    } else {
      toast({
        title: "Không tìm thấy tài khoản",
        description: "Email hoặc số điện thoại không tồn tại trong hệ thống",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md animate-fade-in">
          <CardHeader>
            <CardTitle className="text-3xl text-center">Quên mật khẩu</CardTitle>
            <p className="text-center text-muted-foreground mt-2">
              Nhập email hoặc số điện thoại để khôi phục tài khoản
            </p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="emailOrPhone">Email hoặc Số điện thoại</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="emailOrPhone"
                    type="text"
                    placeholder="email@example.com hoặc 0123456789"
                    value={emailOrPhone}
                    onChange={(e) => setEmailOrPhone(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <Button type="submit" className="w-full h-11">
                Gửi yêu cầu
              </Button>

              <div className="text-center text-sm">
                <span className="text-muted-foreground">Đã nhớ mật khẩu? </span>
                <Link to="/login" className="text-primary hover:underline font-medium">
                  Đăng nhập
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
};

export default ForgotPassword;
