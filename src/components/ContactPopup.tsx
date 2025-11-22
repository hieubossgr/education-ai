import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Facebook, Phone, MessageCircle, QrCode } from "lucide-react";

interface ContactPopupProps {
  isOpen: boolean;
  onClose: () => void;
  courseName?: string;
}

const ContactPopup = ({ isOpen, onClose, courseName }: ContactPopupProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center mb-2">
            Đăng ký khóa học
          </DialogTitle>
          {courseName && (
            <p className="text-center text-muted-foreground">
              {courseName}
            </p>
          )}
        </DialogHeader>

        <div className="space-y-4 py-4">
          <p className="text-center text-sm text-muted-foreground">
            Liên hệ với chúng tôi qua các kênh sau để đăng ký:
          </p>

          {/* Zalo */}
          <a
            href="https://zalo.me/0123456789"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button
              variant="outline"
              className="w-full gap-3 h-12 hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="font-medium">Nhắn tin Zalo</span>
            </Button>
          </a>

          {/* Facebook */}
          <a
            href="https://m.me/toan9pro"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button
              variant="outline"
              className="w-full gap-3 h-12 hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Facebook className="w-5 h-5" />
              <span className="font-medium">Nhắn Facebook</span>
            </Button>
          </a>

          {/* Phone */}
          <a href="tel:0123456789" className="block">
            <Button
              variant="outline"
              className="w-full gap-3 h-12 hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span className="font-medium">Gọi điện: 0123 456 789</span>
            </Button>
          </a>

          {/* QR Code */}
          <div className="bg-secondary rounded-lg p-6 mt-6">
            <div className="flex items-center gap-2 mb-3 justify-center">
              <QrCode className="w-5 h-5 text-primary" />
              <p className="font-medium text-sm">Quét mã QR Zalo</p>
            </div>
            <div className="bg-white rounded-lg p-4 flex items-center justify-center">
              <div className="w-40 h-40 bg-neutral-200 rounded flex items-center justify-center">
                <QrCode className="w-24 h-24 text-muted-foreground" />
              </div>
            </div>
            <p className="text-xs text-center text-muted-foreground mt-2">
              Mở Zalo và quét mã để chat ngay
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContactPopup;
