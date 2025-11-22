export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl?: string;
  documentUrl?: string;
  homeworkUrl?: string;
  solutionUrl?: string;
}

export interface Chapter {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  category: 'online' | 'offline' | 'exam-prep';
  description: string;
  longDescription: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  students: number;
  duration: string;
  image: string;
  instructor: {
    name: string;
    title: string;
    experience: string;
    students: string;
    courses: string;
    bio: string;
    avatar: string;
  };
  features: string[];
  requirements: string[];
  chapters: Chapter[];
  benefits: string[];
}

export const courses: Course[] = [
  {
    id: '1',
    slug: 'dai-so-9',
    title: 'Đại số lớp 9',
    category: 'online',
    description: 'Nắm vững các phương trình, bất phương trình và hệ phương trình. Khóa học bao gồm lý thuyết chi tiết, bài tập từ cơ bản đến nâng cao.',
    longDescription: 'Khóa học Đại số lớp 9 được thiết kế đặc biệt để giúp học sinh nắm vững kiến thức nền tảng và phát triển tư duy toán học. Với phương pháp giảng dạy hiện đại, kết hợp lý thuyết và thực hành, khóa học sẽ giúp bạn tự tin đối mặt với mọi dạng bài tập từ cơ bản đến nâng cao. Chương trình được xây dựng theo chuẩn Bộ Giáo dục và Đào tạo, phù hợp cho cả học sinh muốn củng cố kiến thức và học sinh muốn thi vào lớp chuyên.',
    price: 299000,
    originalPrice: 499000,
    rating: 4.8,
    reviews: 245,
    students: 1250,
    duration: '40 giờ',
    image: '',
    instructor: {
      name: 'Thầy Nguyễn Văn A',
      title: 'Giáo viên Toán - Thạc sĩ Sư phạm',
      experience: '15 năm kinh nghiệm',
      students: '5000+',
      courses: '12',
      bio: 'Thầy Nguyễn Văn A có hơn 15 năm kinh nghiệm giảng dạy Toán THCS. Thầy đã đào tạo hàng nghìn học sinh đạt điểm cao trong kỳ thi vào lớp 10 và các kỳ thi học sinh giỏi. Phương pháp giảng dạy của thầy luôn được học sinh và phụ huynh đánh giá cao.',
      avatar: ''
    },
    features: [
      'Video chất lượng cao',
      'Tài liệu học tập',
      'Hỗ trợ 24/7',
      'Truy cập 1 năm',
      'Học mọi nơi'
    ],
    requirements: [
      'Kiến thức Toán lớp 8',
      'Máy tính hoặc điện thoại có kết nối internet',
      'Vở ghi chép và dụng cụ học tập',
      'Tinh thần học tập nghiêm túc'
    ],
    benefits: [
      'Giải thành thạo các dạng phương trình bậc nhất, bậc hai',
      'Hiểu sâu về hàm số và cách vẽ đồ thị',
      'Rèn luyện tư duy logic và phân tích',
      'Nắm vững phương pháp giải hệ phương trình',
      'Áp dụng kiến thức vào bài tập thực tế',
      'Chuẩn bị tốt cho kỳ thi vào lớp 10'
    ],
    chapters: [
      {
        id: '1',
        title: 'Chương 1: Căn bậc hai - Căn bậc ba',
        lessons: [
          {
            id: '1-1',
            title: 'Bài 1: Nhắc lại và bổ sung các khái niệm về hàm số',
            duration: '1h 15m',
            videoUrl: 'https://youtube.com/example1',
            documentUrl: 'https://drive.google.com/example1',
            homeworkUrl: 'https://drive.google.com/homework1',
            solutionUrl: 'https://youtube.com/solution1'
          },
          {
            id: '1-2',
            title: 'Bài 2: Căn bậc hai',
            duration: '1h 20m'
          }
        ]
      },
      {
        id: '2',
        title: 'Chương 2: Hàm số bậc nhất',
        lessons: [
          {
            id: '2-1',
            title: 'Bài 1: Định nghĩa hàm số bậc nhất',
            duration: '1h 10m'
          },
          {
            id: '2-2',
            title: 'Bài 2: Tính chất và đồ thị hàm số bậc nhất',
            duration: '1h 25m'
          }
        ]
      }
    ]
  },
  {
    id: '2',
    slug: 'hinh-hoc-9',
    title: 'Hình học không gian lớp 9',
    category: 'offline',
    description: 'Khám phá thế giới hình học không gian với các khái niệm về khối đa diện, hình trụ, hình nón và hình cầu.',
    longDescription: 'Khóa học Hình học không gian lớp 9 giúp học sinh làm quen với các khái niệm hình học trong không gian ba chiều. Từ những hình đơn giản đến phức tạp, khóa học cung cấp phương pháp tư duy logic để giải quyết các bài toán hình học.',
    price: 299000,
    originalPrice: 499000,
    rating: 4.7,
    reviews: 189,
    students: 980,
    duration: '35 giờ',
    image: '',
    instructor: {
      name: 'Cô Trần Thị B',
      title: 'Giáo viên Toán - Thạc sĩ Sư phạm',
      experience: '12 năm kinh nghiệm',
      students: '4000+',
      courses: '8',
      bio: 'Cô Trần Thị B có 12 năm kinh nghiệm giảng dạy Hình học. Cô đã giúp hàng nghìn học sinh yêu thích môn Hình học và đạt kết quả cao trong các kỳ thi.',
      avatar: ''
    },
    features: [
      'Video chất lượng cao',
      'Tài liệu học tập',
      'Hỗ trợ 24/7',
      'Truy cập 1 năm',
      'Học mọi nơi'
    ],
    requirements: [
      'Kiến thức Hình học lớp 8',
      'Máy tính hoặc điện thoại có kết nối internet'
    ],
    benefits: [
      'Nắm vững các công thức tính diện tích, thể tích',
      'Phát triển tư duy không gian',
      'Giải thành thạo bài tập hình học'
    ],
    chapters: [
      {
        id: '1',
        title: 'Chương 1: Hệ thức lượng trong tam giác vuông',
        lessons: [
          {
            id: '1-1',
            title: 'Bài 1: Hệ thức giữa cạnh và đường cao',
            duration: '1h 10m'
          }
        ]
      }
    ]
  },
  {
    id: '3',
    slug: 'on-thi-vao-10',
    title: 'Ôn thi vào lớp 10',
    category: 'exam-prep',
    description: 'Khóa học luyện thi chuyên sâu, bao gồm toàn bộ kiến thức trọng tâm, đề thi mẫu và phương pháp làm bài hiệu quả.',
    longDescription: 'Khóa học Ôn thi vào lớp 10 được thiết kế đặc biệt để giúp học sinh chuẩn bị tốt nhất cho kỳ thi quan trọng này. Với hệ thống bài giảng bám sát đề thi, học sinh sẽ được rèn luyện kỹ năng làm bài và quản lý thời gian hiệu quả.',
    price: 399000,
    originalPrice: 599000,
    rating: 4.9,
    reviews: 312,
    students: 1520,
    duration: '50 giờ',
    image: '',
    instructor: {
      name: 'Thầy Lê Văn C',
      title: 'Giáo viên Toán - Chuyên gia luyện thi',
      experience: '18 năm kinh nghiệm',
      students: '6000+',
      courses: '15',
      bio: 'Thầy Lê Văn C có 18 năm kinh nghiệm luyện thi vào lớp 10. Nhiều học sinh của thầy đã đạt điểm 9-10 trong kỳ thi và vào được các trường chuyên.',
      avatar: ''
    },
    features: [
      'Video chất lượng cao',
      'Tài liệu học tập',
      'Hỗ trợ 24/7',
      'Truy cập 1 năm',
      'Học mọi nơi',
      'Đề thi mẫu'
    ],
    requirements: [
      'Kiến thức Toán lớp 9',
      'Quyết tâm cao'
    ],
    benefits: [
      'Nắm vững kiến thức trọng tâm',
      'Làm quen với dạng đề thi',
      'Quản lý thời gian hiệu quả',
      'Tự tin bước vào kỳ thi'
    ],
    chapters: [
      {
        id: '1',
        title: 'Chương 1: Ôn tập Đại số',
        lessons: [
          {
            id: '1-1',
            title: 'Bài 1: Các dạng phương trình thường gặp',
            duration: '1h 30m'
          }
        ]
      }
    ]
  }
];

export const getCourseBySlug = (slug: string): Course | undefined => {
  return courses.find(c => c.slug === slug);
};

export const getCoursesByCategory = (category: string): Course[] => {
  return courses.filter(c => c.category === category);
};

export const getRelatedCourses = (currentCourseId: string, limit: number = 3): Course[] => {
  return courses.filter(c => c.id !== currentCourseId).slice(0, limit);
};
