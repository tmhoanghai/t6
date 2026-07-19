import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'vi' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('vi');

  const t = (key: string) => {
    return translations[lang][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};

export const translations: Record<Language, Record<string, string>> = {
  vi: {
    // Nav
    'nav.home': 'Trang chủ',
    'nav.about': 'Giới thiệu',
    'nav.schedule': 'Lộ trình',
    'nav.achievements': 'Thành tích',
    'nav.gallery': 'Hình ảnh',
    'nav.location': 'Vị trí',
    
    // Hero
    'hero.title': 'HUỲNH LÂM',
    'hero.subtitle': '',
    'hero.description': 'Võ thuật không chỉ là chiến đấu, mà là hành trình rèn luyện kỷ luật, sự tự tin và ý chí kiên cường.',
    'hero.cta': 'Khám phá võ đạo',
    'hero.scroll': 'Cuộn để khám phá',

    // Instructor
    'instructor.experience': 'GIÁO VIÊN THỂ DỤC THỂ THAO – TRƯỜNG QUỐC TẾ',
    'instructor.schools': 'Công Tác Tại Các Trường Quốc Tế',
    'instructor.tuition': 'Học phí',
    'instructor.month': '/ Tháng',
    'instructor.gift': 'Tặng kèm áo cho võ sinh mới',
    'instructor.program_intro': 'Thầy Huỳnh Văn Lâm hiện là giáo viên Thể dục Thể thao giảng dạy tại các trường quốc tế trên địa bàn TP.HCM như:',
    'instructor.program_item1': 'Trường Quốc tế Việt Úc (VAS – Vietnam Australia International School)',
    'instructor.program_item2': 'Trường Quốc tế Việt Mỹ (VASS – Vietnam Australia School System)',
    'instructor.program_item3': 'Trường Quốc tế Trí Tuệ Việt (Viet Elite School)',
    'instructor.program_item4': 'Với chuyên môn Taekwondo đai đen 5 đẳng quốc gia, giám khảo quốc gia.',
    'instructor.orientation_title': 'Thầy trực tiếp xây dựng chương trình giáo dục thể chất theo định hướng:',
    'instructor.orientation_item1': 'Phát triển thể lực toàn diện',
    'instructor.orientation_item2': 'Rèn luyện kỷ luật – nhân cách – sự tự tin',
    'instructor.orientation_item3': 'Nâng cao kỹ năng tự vệ và tinh thần thể thao quốc tế',
    'instructor.orientation_item4': 'Phát hiện và bồi dưỡng học sinh năng khiếu thi đấu',
    'instructor.environment_title': 'Môi trường rèn luyện:',
    'instructor.environment_desc': 'Kỷ luật – Sức khỏe – Tự tin – Tự vệ',
    'instructor.guarantee_title': 'Chương trình giảng dạy được thiết kế hợp môi trường giáo dục đảm bảo:',
    'instructor.guarantee_item1': 'An toàn tuyệt đối',
    'instructor.guarantee_item2': 'Phương pháp sư phạm hiện đại',
    'instructor.guarantee_item3': 'Phát triển kỹ năng mềm song song thể chất',
    'instructor.guarantee_item4': 'Định hướng thi đấu thành tích cao cho học sinh có năng khiếu',
    'instructor.achievement_note': 'Có nhiều học viên đạt thành tích tại các giải trẻ và giải học sinh TP.HCM.',
    'instructor.title': 'Huấn luyện viên trưởng',
    'instructor.rank': 'Đai đen 5 đẳng Quốc gia - Giám khảo Quốc gia',

    // Schedule
    'schedule.title': 'Lịch Tập Luyện',
    'schedule.subtitle': 'Thời gian biểu các lớp học tại võ đường',
    'schedule.class': 'Lớp Võ Taekwondo',
    'schedule.mon': 'Thứ 2',
    'schedule.tue': 'Thứ 3',
    'schedule.wed': 'Thứ 4',
    'schedule.thu': 'Thứ 5',
    'schedule.fri': 'Thứ 6',
    'schedule.sat': 'Thứ 7',
    'schedule.sun': 'Chủ nhật',

    // Achievements
    'achievements.title': 'Thành Tích & Sự Kiện',
    'achievements.subtitle': 'Những dấu mốc tự hào trên hành trình phát triển',

    // Gallery
    'gallery.title': 'Khoảnh Khắc Võ Đường',
    'gallery.subtitle': 'Hình ảnh tập luyện và sinh hoạt của các võ sinh',

    // Location
    'location.base1': 'Cơ sở 1',
    'location.base2': 'Cơ sở 2',
    'location.directions': 'Chỉ đường',
    'location.directions1': 'Chỉ đường Cơ sở 1',
    'location.directions2': 'Chỉ đường Cơ sở 2',

    // Footer
    'footer.connect': 'Kết nối với chúng tôi',
    'footer.copied': 'ĐÃ SAO CHÉP',
    'footer.copy_success': 'Đã sao chép số điện thoại!',
    'footer.call_now': 'Hoặc nhấn để gọi trực tiếp',
    'footer.contactNow': 'Liên hệ ngay',

    // CTA
    'cta.trial_register': 'Đăng ký học thử ngay',

    // Countdown
    'countdown.nextClass': 'Lớp học tiếp theo',
    'countdown.startsIn': 'Bắt đầu sau',
    'countdown.ongoing': 'Đang trong giờ học',
    'countdown.today': 'Hôm nay',
    'countdown.tomorrow': 'Ngày mai',
    'countdown.hours': 'giờ',
    'countdown.minutes': 'phút',
    'countdown.seconds': 'giây',
  },
  en: {
    // Nav
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.schedule': 'Schedule',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',

    // Hero
    'hero.title': 'HUỲNH LÂM',
    'hero.subtitle': 'TAEKWONDO ACADEMY',
    'hero.description': 'Martial arts is not just about fighting, it is a journey of discipline, confidence, and resilience.',
    'hero.cta': 'Explore Martial Arts',
    'hero.scroll': 'Scroll to explore',

    // Instructor
    'instructor.experience': 'PHYSICAL EDUCATION TEACHER – INTERNATIONAL SCHOOL',
    'instructor.schools': 'International School Partnerships',
    'instructor.tuition': 'Tuition Fee',
    'instructor.month': '/ Month',
    'instructor.gift': 'Free uniform for new students',
    'instructor.program_intro': 'Mr. Huynh Van Lam is currently a Physical Education teacher teaching at international schools in HCMC such as:',
    'instructor.program_item1': 'Vietnam Australia International School (VAS)',
    'instructor.program_item2': 'Vietnam Australia School System (VASS)',
    'instructor.program_item3': 'Viet Elite School',
    'instructor.program_item4': 'With a national 5th Dan black belt in Taekwondo and as a national judge.',
    'instructor.orientation_title': 'Directly building physical education programs oriented towards:',
    'instructor.orientation_item1': 'Comprehensive physical development',
    'instructor.orientation_item2': 'Discipline – character – confidence training',
    'instructor.orientation_item3': 'Improving self-defense skills and international sportsmanship',
    'instructor.orientation_item4': 'Discovering and nurturing talented students for competition',
    'instructor.environment_title': 'Training environment:',
    'instructor.environment_desc': 'Discipline – Health – Confidence – Self-defense',
    'instructor.guarantee_title': 'The curriculum is designed to fit the educational environment, ensuring:',
    'instructor.guarantee_item1': 'Absolute safety',
    'instructor.guarantee_item2': 'Modern pedagogical methods',
    'instructor.guarantee_item3': 'Soft skills development alongside physical fitness',
    'instructor.guarantee_item4': 'High-performance competition orientation for talented students',
    'instructor.achievement_note': 'Many students have achieved results in youth and student tournaments in HCMC.',
    'instructor.title': 'Head Instructor',
    'instructor.rank': 'National 5th Dan Black Belt - National Judge',

    // Schedule
    'schedule.title': 'Training Schedule',
    'schedule.subtitle': 'Class timetables at the dojo',
    'schedule.class': 'Taekwondo Class',
    'schedule.mon': 'Mon',
    'schedule.tue': 'Tue',
    'schedule.wed': 'Wed',
    'schedule.thu': 'Thu',
    'schedule.fri': 'Fri',
    'schedule.sat': 'Sat',
    'schedule.sun': 'Sun',

    // Achievements
    'achievements.title': 'Achievements & Events',
    'achievements.subtitle': 'Proud milestones on our development journey',

    // Gallery
    'gallery.title': 'Dojo Moments',
    'gallery.subtitle': 'Training and daily life photos of students',

    // Location
    'location.base1': 'Facility 1',
    'location.base2': 'Facility 2',
    'location.directions': 'Directions',
    'location.directions1': 'Directions to Facility 1',
    'location.directions2': 'Directions to Facility 2',

    // Footer
    'footer.connect': 'Connect with us',
    'footer.copied': 'COPIED',
    'footer.copy_success': 'Phone number copied to clipboard!',
    'footer.call_now': 'Or click to call directly',
    'footer.contactNow': 'Contact Now',

    // CTA
    'cta.trial_register': 'Register for trial now',

    // Countdown
    'countdown.nextClass': 'Next Class',
    'countdown.startsIn': 'Starts in',
    'countdown.ongoing': 'Class is in session',
    'countdown.today': 'Today',
    'countdown.tomorrow': 'Tomorrow',
    'countdown.hours': 'h',
    'countdown.minutes': 'm',
    'countdown.seconds': 's',
  }
};
