export interface Lesson {
  title: string;
  duration: string;
  videoUrl?: string;
  materialsUrl?: string;
  homeworkUrl?: string;
  solutionUrl?: string;
}

export interface Chapter {
  title: string;
  lessons: Lesson[];
}

export interface Instructor {
  name: string;
  title: string;
  bio: string;
  image: string;
  experience: string;
}

export interface Course {
  id: number;
  slug: string;
  title: string;
  image: string;
  description: string;
  overview: string;
  whatYouLearn: string[];
  price: string;
  originalPrice?: string;
  lessons: number;
  duration: string;
  students: number;
  rating: number;
  category: "online" | "offline" | "exam";
  curriculum: Chapter[];
  benefits: string[];
  instructor: Instructor;
  relatedCourses: number[];
}

export const courseData: Record<string, Course> = {
  "dai-so-9": {
    id: 1,
    slug: "dai-so-9",
    title: "Đại số 9",
    image: "DaiSo9.jpg",
    description: "Khóa học toàn diện về căn bậc hai, giúp học sinh nắm vững lý thuyết và thực hành với hàng trăm bài tập từ cơ bản đến nâng cao.",
    overview: "Khóa học Đại số 9 - được thiết kế đặc biệt cho học sinh lớp 9, giúp các em nắm vững kiến thức nền tảng về căn bậc hai, biểu thức liên hợp và phương trình chứa căn. Với phương pháp giảng dạy sinh động, dễ hiểu kết hợp với hàng trăm bài tập thực hành, khóa học sẽ giúp các em tự tin chinh phục mọi dạng bài tập từ cơ bản đến nâng cao.",
    whatYouLearn: [
      "Hiểu rõ khái niệm và tính chất của căn bậc hai",
      "Thành thạo các phép biến đổi biểu thức chứa căn",
      "Giải thành thạo phương trình và bất phương trình chứa căn",
      "Vận dụng linh hoạt vào các bài toán thực tế",
      "Chuẩn bị tốt cho kỳ thi vào lớp 10"
    ],
    price: "499.000đ",
    originalPrice: "799.000đ",
    lessons: 24,
    duration: "8 tuần",
    students: 1240,
    rating: 4.8,
    category: "online",
    curriculum: [
      {
        title: "Chương 1: Căn bậc hai số học",
        lessons: [
          {
            title: "Khái niệm căn bậc hai",
            duration: "1h 15m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example1",
            homeworkUrl: "https://drive.google.com/file/d/example2",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Tính chất của căn bậc hai",
            duration: "1h 20m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example3",
            homeworkUrl: "https://drive.google.com/file/d/example4",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Bài tập áp dụng",
            duration: "1h 10m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example5",
            homeworkUrl: "https://drive.google.com/file/d/example6",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          }
        ]
      },
      {
        title: "Chương 2: Biểu thức liên hợp",
        lessons: [
          {
            title: "Khử mẫu của biểu thức chứa căn",
            duration: "1h 25m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example7",
            homeworkUrl: "https://drive.google.com/file/d/example8",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Trục căn thức ở mẫu",
            duration: "1h 30m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example9",
            homeworkUrl: "https://drive.google.com/file/d/example10",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Rút gọn biểu thức",
            duration: "1h 15m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example11",
            homeworkUrl: "https://drive.google.com/file/d/example12",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          }
        ]
      },
      {
        title: "Chương 3: Phương trình chứa căn",
        lessons: [
          {
            title: "Giải phương trình căn bản",
            duration: "1h 20m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example13",
            homeworkUrl: "https://drive.google.com/file/d/example14",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Phương trình nâng cao",
            duration: "1h 35m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example15",
            homeworkUrl: "https://drive.google.com/file/d/example16",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Bài tập tổng hợp",
            duration: "1h 40m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example17",
            homeworkUrl: "https://drive.google.com/file/d/example18",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          }
        ]
      }
    ],
    benefits: [
      "Video bài giảng HD chất lượng cao",
      "Tài liệu PDF đầy đủ và chi tiết",
      "Hơn 200 bài tập từ dễ đến khó",
      "Giải đáp thắc mắc 24/7",
      "Thi thử định kỳ hàng tuần",
      "Chứng chỉ hoàn thành khóa học"
    ],
    instructor: {
      name: "Thầy Nguyễn Văn A",
      title: "Giáo viên Toán THCS",
      bio: "Giáo viên có hơn 15 năm kinh nghiệm giảng dạy môn Toán lớp 9, từng đạt nhiều giải thưởng giáo viên xuất sắc cấp thành phố.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
      experience: "15 năm kinh nghiệm"
    },
    relatedCourses: [2, 3]
  },
  "hinh-hoc-9": {
    id: 2,
    slug: "hinh-hoc-9",
    title: "Hình học 9",
    image: "HinhHoc9.jpg",
    description: "Chinh phục hoàn toàn chủ đề đường tròn với phương pháp học hiệu quả, bài giảng sinh động và hàng trăm bài tập thực hành.",
    overview: "Khóa học Hình học 9 được thiết kế để giúp học sinh nắm vững các kiến thức về đường tròn, từ những khái niệm cơ bản đến các bài toán nâng cao. Với hình vẽ minh họa 3D sinh động và phương pháp giảng dạy hiệu quả, các em sẽ dễ dàng hình dung và giải quyết mọi dạng bài tập về đường tròn.",
    whatYouLearn: [
      "Nắm vững định nghĩa và tính chất của đường tròn",
      "Giải thành thạo các bài toán về góc với đường tròn",
      "Thành thạo tứ giác nội tiếp và ứng dụng",
      "Vận dụng linh hoạt vào bài toán thực tế",
      "Tự tin chinh phục đề thi vào lớp 10"
    ],
    price: "549.000đ",
    originalPrice: "899.000đ",
    lessons: 28,
    duration: "9 tuần",
    students: 980,
    rating: 4.9,
    category: "offline",
    curriculum: [
      {
        title: "Chương 1: Đường tròn cơ bản",
        lessons: [
          {
            title: "Định nghĩa và tính chất",
            duration: "1h 20m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example19",
            homeworkUrl: "https://drive.google.com/file/d/example20",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Đường kính và dây cung",
            duration: "1h 15m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example21",
            homeworkUrl: "https://drive.google.com/file/d/example22",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Vị trí tương đối",
            duration: "1h 25m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example23",
            homeworkUrl: "https://drive.google.com/file/d/example24",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          }
        ]
      },
      {
        title: "Chương 2: Góc với đường tròn",
        lessons: [
          {
            title: "Góc ở tâm",
            duration: "1h 30m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example25",
            homeworkUrl: "https://drive.google.com/file/d/example26",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Góc nội tiếp",
            duration: "1h 35m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example27",
            homeworkUrl: "https://drive.google.com/file/d/example28",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Góc tạo bởi tiếp tuyến",
            duration: "1h 25m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example29",
            homeworkUrl: "https://drive.google.com/file/d/example30",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          }
        ]
      },
      {
        title: "Chương 3: Tứ giác nội tiếp",
        lessons: [
          {
            title: "Điều kiện nội tiếp",
            duration: "1h 40m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example31",
            homeworkUrl: "https://drive.google.com/file/d/example32",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Tính chất đặc biệt",
            duration: "1h 30m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example33",
            homeworkUrl: "https://drive.google.com/file/d/example34",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Bài toán nâng cao",
            duration: "1h 45m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example35",
            homeworkUrl: "https://drive.google.com/file/d/example36",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          }
        ]
      }
    ],
    benefits: [
      "Hình vẽ minh họa 3D sinh động",
      "Phương pháp học hiệu quả",
      "150+ bài tập có lời giải chi tiết",
      "Group Facebook riêng hỗ trợ",
      "Ôn tập định kỳ",
      "Cam kết đầu ra"
    ],
    instructor: {
      name: "Cô Trần Thị B",
      title: "Giáo viên Toán THCS",
      bio: "Giáo viên có 12 năm kinh nghiệm, chuyên về hình học, đã giúp hàng trăm học sinh đạt điểm cao trong kỳ thi vào lớp 10.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
      experience: "12 năm kinh nghiệm"
    },
    relatedCourses: [1, 3]
  },
  "on-thi-vao-10": {
    id: 3,
    slug: "on-thi-vao-10",
    title: "Ôn thi vào 10 - Tổng hợp",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&q=80",
    description: "Lộ trình ôn tập toàn diện cho kỳ thi vào lớp 10, bao gồm tất cả chuyên đề quan trọng với đề thi thử chất lượng cao.",
    overview: "Khóa học Ôn thi vào 10 - Tổng hợp là lộ trình học hoàn chỉnh giúp học sinh chuẩn bị tốt nhất cho kỳ thi quan trọng. Với hơn 500 bài tập hay, 10 đề thi thử chuẩn cấu trúc đề thi chính thức, cùng đội ngũ giáo viên giàu kinh nghiệm, khóa học cam kết giúp các em đạt điểm cao trong kỳ thi vào lớp 10.",
    whatYouLearn: [
      "Ôn tập toàn diện kiến thức Đại số và Hình học lớp 9",
      "Làm quen với cấu trúc đề thi vào lớp 10",
      "Rèn luyện kỹ năng làm bài và phân bổ thời gian",
      "Giải thành thạo các dạng bài tập thường gặp",
      "Tự tin đạt điểm cao trong kỳ thi"
    ],
    price: "899.000đ",
    originalPrice: "1.499.000đ",
    lessons: 48,
    duration: "12 tuần",
    students: 2150,
    rating: 5.0,
    category: "exam",
    curriculum: [
      {
        title: "Phần 1: Đại số",
        lessons: [
          {
            title: "Căn bậc hai",
            duration: "2h 0m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example37",
            homeworkUrl: "https://drive.google.com/file/d/example38",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Phương trình",
            duration: "2h 15m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example39",
            homeworkUrl: "https://drive.google.com/file/d/example40",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Hệ phương trình",
            duration: "2h 10m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example41",
            homeworkUrl: "https://drive.google.com/file/d/example42",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Hàm số",
            duration: "2h 5m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example43",
            homeworkUrl: "https://drive.google.com/file/d/example44",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          }
        ]
      },
      {
        title: "Phần 2: Hình học",
        lessons: [
          {
            title: "Đường tròn",
            duration: "2h 20m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example45",
            homeworkUrl: "https://drive.google.com/file/d/example46",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Tam giác",
            duration: "2h 15m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example47",
            homeworkUrl: "https://drive.google.com/file/d/example48",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Tứ giác",
            duration: "2h 10m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example49",
            homeworkUrl: "https://drive.google.com/file/d/example50",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Hình học không gian",
            duration: "2h 5m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example51",
            homeworkUrl: "https://drive.google.com/file/d/example52",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          }
        ]
      },
      {
        title: "Phần 3: Đề thi thử",
        lessons: [
          {
            title: "10 đề thi thử chuẩn",
            duration: "10h 0m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example53",
            homeworkUrl: "https://drive.google.com/file/d/example54",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Giải chi tiết",
            duration: "15h 0m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example55",
            homeworkUrl: "https://drive.google.com/file/d/example56",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          },
          {
            title: "Chấm điểm tự động",
            duration: "5h 0m",
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            materialsUrl: "https://drive.google.com/file/d/example57",
            homeworkUrl: "https://drive.google.com/file/d/example58",
            solutionUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          }
        ]
      }
    ],
    benefits: [
      "Lộ trình học rõ ràng 12 tuần",
      "Tổng hợp 500+ bài tập hay",
      "10 đề thi thử chất lượng cao",
      "Chữa bài 1-1 với giáo viên",
      "Cam kết đạt điểm cao",
      "Tài liệu độc quyền"
    ],
    instructor: {
      name: "Thầy Lê Văn C",
      title: "Giáo viên Toán THPT",
      bio: "Giáo viên có 20 năm kinh nghiệm, chuyên ôn thi vào 10, đã giúp hơn 1000 học sinh đỗ vào các trường chuyên.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
      experience: "20 năm kinh nghiệm"
    },
    relatedCourses: [1, 2]
  }
};

export const getCourseBySlug = (slug: string): Course | undefined => {
  return courseData[slug];
};

export const getAllCourses = (): Course[] => {
  return Object.values(courseData);
};
