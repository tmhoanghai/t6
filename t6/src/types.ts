export interface Instructor {
  name: string;
  title: string;
  rank: string;
  experience: string[];
  schools: { name: string; link: string }[];
  benefits: string[];
}

export interface ScheduleItem {
  days: string;
  time: string;
  className: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
}
