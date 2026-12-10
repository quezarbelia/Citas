export interface ThemePalette {
  id: string;
  name: string;
  primary: string; // e.g. #6C0820 or #69363E
  secondary: string; // e.g. #F2AEBC or #E8B5B8
  surface: string; // e.g. #F2DCDB or #F6EAE4
  accent: string; // e.g. #6E8A6F (Sage) or #5A86CB
  accentDark: string; // e.g. #4D654E or #3D5D91
  bg: string; // Warm editorial cream #FAF6EE
  cardBg: string;
  text: string;
}

export interface Memory {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  note: string;
  flowerType?: string;
  imageUrl?: string;
  colorGradient: string;
  iconName: 'sunset' | 'coffee' | 'heart' | 'sparkles' | 'camera' | 'music';
  rotation: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  checked: boolean;
  flower: string;
  iconName: 'smile' | 'wind' | 'battery-charging' | 'heart';
}

export interface MysteryClue {
  id: string;
  clueNumber: number;
  question: string;
  answer: string;
  details: string;
  flowerIcon: string;
  colorTheme: 'rose' | 'sage';
}

export interface CoupleConfig {
  person1: string;
  person2: string;
  initials: string;
  anniversaryDate: string; // e.g. "2026-09-14"
  anniversaryDisplay: string; // e.g. "14 de Septiembre, 2026"
  unlockTargetDate: string; // e.g. "2026-09-13T16:20:00"
  songTitle: string;
  songArtist: string;
  songUrl?: string;
  songCoverUrl?: string;
  songAudioSrc?: string;
}

export type AppRouteId =
  | 'hero'
  | 'sept-14'
  | 'dec-10'
  | 'dec-11'
  | 'dec-12'
  | 'dec-13';

export interface SpecialDatePageInfo {
  dateKey: string; // Format: "MM-DD"
  day: number;
  month: number; // 0-11 (8 = Septiembre, 11 = Diciembre)
  year: number;
  title: string;
  displayDate: string;
  badgeText: string;
  calendarShortLabel: string;
  calendarEmoji: string;
  shortDescription: string;
  routeId: Exclude<AppRouteId, 'hero'>;
}

export type Dec10PackageType = 'consentida' | 'cena';

export type SpaTreatmentType =
  | 'Masaje relajante'
  | 'Masaje descontracturante'
  | 'Facial';

export type DinnerPlaceType = 'Itálico' | "Chili's" | "Italianni's";

export interface Dec10BookingCache {
  packageType: Dec10PackageType | null;
  confirmed: boolean;
  // Consentida options
  spaTreatment: SpaTreatmentType;
  friday11Time: string; // e.g. "12:00 PM" .. "5:00 PM"
  saturday12ManicureTime: string; // e.g. "2:00 PM" .. "5:00 PM"
  sunday13Plan: string; // "Tarde relajante • Jacuzzi, velas y muchos besos"
  // Cena / Velada options
  sunday13DinnerTime: string; // "Domingo 13 a las 3:00 PM"
  restaurantPlace: DinnerPlaceType;
  // Extra note & emails
  loveNote: string;
  primaryEmail: string;
  secondaryEmail: string;
  lastSubmittedAt?: string;
  emailSentStatus?: 'idle' | 'sending' | 'sent' | 'error';
}
