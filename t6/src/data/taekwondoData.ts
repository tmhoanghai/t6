import { Instructor, ScheduleItem } from '../types';

import thanhtich1 from '../assets/images/thanhtich1.jpg';
import thanhtich2 from '../assets/images/thanhtich2.jpg';
import thanhtich3 from '../assets/images/thanhtich3.jpg';
import thanhtich4 from '../assets/images/thanhtich4.jpg';
import thanhtich5 from '../assets/images/thanhtich5.jpg';
import asset1 from '../assets/images/asset1.jpg';
import asset2 from '../assets/images/asset2.jpg';
import asset3 from '../assets/images/asset3.jpg';
import asset5 from '../assets/images/asset5.jpg';
import asset6 from '../assets/images/asset6.jpg';
import asset7 from '../assets/images/asset7.jpg';
import asset8 from '../assets/images/asset8.jpg';
import asset9 from '../assets/images/asset9.jpg';
import asset10 from '../assets/images/asset10.jpg';
import asset11 from '../assets/images/asset11.jpg';
import asset13 from '../assets/images/asset13.jpg';
import asset14 from '../assets/images/asset14.jpg';
import asset15 from '../assets/images/asset15.jpg';
import thachtich10 from '../assets/images/thachtich10.jpg';
import lendai1 from '../assets/images/lendai1.jpg';
import gaubong1 from '../assets/images/gaubong1.jpg';
import ao1 from '../assets/images/ao1.jpg';
import anh2 from '../assets/images/anh2.jpg';
import coach from '../assets/images/coach.jpg';
import chung from '../assets/images/chung.jpg';
import facebookIcon from '../assets/images/facebook.png';

export const instructorData: Instructor = {
  name: "Huỳnh Văn Lâm",
  title: "Giáo viên Thể dục Thể thao",
  rank: "Đai đen 5 đẳng Quốc gia - Giám khảo Quốc gia",
  experience: [
    "Trường Quốc tế Việt Úc (VAS)",
    "Trường Quốc tế Việt Mỹ (VASS)",
    "Trường Quốc tế Trí Tuệ Việt (Viet Elite School)"
  ],
  schools: [
    { name: "Trường Quốc tế Việt Úc (VAS)", link: "https://www.vas.edu.vn/" },
    { name: "Trường Quốc tế Việt Mỹ (VASS)", link: "http://vass.edu.vn/" },
    { name: "Trường Quốc tế Trí Tuệ Việt (Viet Elite)", link: "https://tritueviet.edu.vn/" }
  ],
  benefits: [
    "Phát triển thể lực toàn diện",
    "Rèn luyện kỷ luật – nhân cách – sự tự tin",
    "Nâng cao kỹ năng tự vệ và tinh thần thể thao quốc tế",
    "Phát hiện và bồi dưỡng học sinh năng khiếu thi đấu"
  ]
};

export const scheduleData: ScheduleItem[] = [
  {
    days: "Thứ 2 - 4 - 6",
    time: "18:30 - 20:00",
    className: "Lớp Võ Taekwondo"
  },
  {
    days: "Thứ 3 - 5 - 7",
    time: "18:30 - 20:00",
    className: "Lớp Võ Taekwondo"
  }
];

export const dojoFeatures = [
  {
    title: "Kỷ Luật",
    description: "Rèn luyện ý thức tự giác và tôn trọng trong môi trường võ thuật."
  },
  {
    title: "Sức Khỏe",
    description: "Phát triển thể chất toàn diện, tăng cường sức bền và sự dẻo dai."
  },
  {
    title: "Tự Tin",
    description: "Giúp học viên vượt qua giới hạn bản thân, tự tin trong giao tiếp."
  },
  {
    title: "Tự Vệ",
    description: "Trang bị kỹ năng tự vệ thiết yếu để bảo vệ bản thân an toàn."
  }
];

export const contactInfo = {
  phone: "0908 146 965",
  address1: "Hẻm 405, Đ. Thống Nhất/28 28, Khu Phố 4, Thông Tây Hội, Hồ Chí Minh",
  address2: "36 Lê Đức Thọ, P.7, Quận Gò Vấp, Hồ Chí Minh (Gần nhà sinh hoạt cộng đồng)",
  targetAudience: "Trẻ em từ 5 tuổi, thanh thiếu niên và người lớn"
};

export const testimonials = [
  {
    quote: "Môi trường tập luyện rất kỷ luật nhưng thầy Lâm luôn tạo động lực và sự thoải mái cho học viên.",
    author: "Minh Quân",
    role: "Học viên 2 năm"
  },
  {
    quote: "Từ khi theo học Taekwondo, con tôi trở nên tự tin và năng động hơn hẳn. Cảm ơn thầy rất nhiều.",
    author: "Chị Lan Anh",
    role: "Phụ huynh"
  },
  {
    quote: "Những bài tập tự vệ rất thiết thực. Đây không chỉ là học võ mà còn là học cách rèn luyện ý chí.",
    author: "Hoàng Nam",
    role: "Học viên lớp tối"
  }
];

export const achievements = [
  {
    year: "2023",
    title: "HCV Giải Vô Địch Trẻ TP.HCM",
    description: "Đạt thành tích xuất sắc trong nội dung đối kháng cá nhân."
  },
  {
    year: "2022",
    title: "Võ Đường Tiêu Biểu",
    description: "Được vinh danh là đơn vị đào tạo võ thuật phong trào xuất sắc."
  },
  {
    year: "2021",
    title: "Hạng Nhất Toàn Đoàn",
    description: "Giải Taekwondo mở rộng cụm các câu lạc bộ quận Gò Vấp."
  },
  {
    year: "2020",
    title: "Chứng Nhận Quốc Tế Kukkiwon",
    description: "Hơn 50 học viên đạt đai đen đẳng cấp quốc tế.",
    link: "http://www.kukkiwon.or.kr/front/eng/main.do"
  }
];

export const achievementCategories = [
  {
    title: "Giải thể thao học sinh 2024 - 2025",
    images: [thanhtich2, thanhtich3, thanhtich4]
  },
  {
    title: "Hội thi thể thao Học sinh năm học 2025 - 2026",
    images: [asset1, thanhtich5]
  },
  {
    title: "Giải Taekwondo năng khiếu lần 8 năm 2024",
    images: [thanhtich1]
  },
  {
    title: "Kì thi lên đai",
    images: [thachtich10]
  }
];

export const chungImage = chung;
export const coachImage = coach;
export const schoolImage = anh2;
export const galleryAsset1 = asset1;
export const galleryAsset2 = asset2;
export const galleryAsset3 = asset3;
export const galleryAsset5 = asset5;
export const galleryAsset6 = asset6;
export const galleryAsset7 = asset7;
export const galleryAsset8 = asset8;
export const galleryAsset9 = asset9;
export const galleryAsset10 = asset10;
export const galleryAsset11 = asset11;
export const galleryAsset13 = asset13;
export const galleryAsset14 = asset14;
export const galleryAsset15 = asset15;
export const thanhtich10Image = thachtich10;
export const lendai1Image = lendai1;
export const gaubong1Image = gaubong1;
export const ao1Image = ao1;
export const thanhtichGallery = [thanhtich1, thanhtich2, thanhtich3, thanhtich4, thanhtich5];
export const fbIcon = facebookIcon;
