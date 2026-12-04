export type Locale = "en" | "ru" | "kk";
export const locales: Locale[] = ["en", "ru", "kk"];
export const localeNames: Record<Locale, string> = {
  en: "English",
  ru: "Русский",
  kk: "Қазақша",
};
export const defaultLocale: Locale = "en";

type Localized = Record<Locale, string>;

export interface Profile {
  name: Localized;
  title: Localized;
  photo: string;
  email: string;
  linkedin: string;
  github: string;
}

export interface NewsItem {
  date: string;
  text: Localized;
}

export interface EducationItem {
  id: string;
  years: string;
  expected?: boolean;
  name: Localized;
  degree?: Localized;
  description: Localized;
}

export interface Course {
  en: string;
  ru: string;
  kk: string;
}

export interface ResearchSection {
  title: Localized;
  text: Localized;
}

export interface ProjectItem {
  id: string;
  title: Localized;
  url: string;
  technologies: string[];
  image: string;
  description: Localized;
}

export interface CommunityItem {
  id: string;
  name: string;
  role: Localized;
  description: Localized;
  logo: string;
}

export interface PlacePhoto {
  src: string;
  caption: Localized;
  alt: Localized;
}

export interface Place {
  id: string;
  name: Localized;
  country: Localized;
  latitude: number;
  longitude: number;
  photos: PlacePhoto[];
}

export interface UiStrings {
  [key: string]: Localized;
}

export interface SiteData {
  profile: Profile;
  organizationLinks: Record<string, string | null>;
  about: Record<Locale, string[]>;
  news: NewsItem[];
  education: EducationItem[];
  courses: Course[];
  research: ResearchSection[];
  projects: ProjectItem[];
  communities: CommunityItem[];
  placesIntro: Localized;
  places: Place[];
  ui: UiStrings;
}
