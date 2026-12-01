import type { Lang } from '../i18n/strings';

/**
 * Çok dilli metin. Panelden ya tek bir metin ("Yoga") ya da dillere göre
 * metinler ({ tr: 'Su topu', en: 'Water polo', ru: 'Водное поло', ... }) girilebilir.
 * Eksik dil için sırayla İngilizce, Türkçe ve ilk bulunan metin gösterilir.
 */
export type LText = string | Partial<Record<Lang, string>>;

export type Hotel = {
  id: string;
  name: string;
  location?: LText;
  order: number;
  receptionPhone?: string;
  coverUrl?: string;
};

/** PDF'teki sütunlar: Saat · Aktivite · Animatör · Sayı · Bilgi */
export type Activity = {
  id: string;
  time: string; // "10:30"
  title: LText;
  place?: LText;
  animatorId?: string;
  animatorName?: string;
  count?: string;
  info?: LText;
};

export type Show = {
  id: string;
  title: LText;
  time: string;
  place: LText;
  posterUrl?: string;
  description?: LText;
};

export type DayProgram = {
  morning: Activity[];
  afternoon: Activity[];
  show: Show | null;
};

export type Story = {
  id: string;
  label: LText;
  caption: LText;
  mediaUrl?: string;
};

export type Post = {
  id: string;
  caption: LText;
  place?: LText;
  mediaUrl?: string;
  likes: number;
  createdAt: number; // ms
  authorName?: string;
  animatorId?: string;
};

export type Animator = {
  id: string;
  hotelId: string;
  name: string;
  role: LText;
  languages: string[];
  specialties: LText[];
  bio?: LText;
  photoUrl?: string;
};

export type Announcement = {
  id: string;
  kind: 'announcement' | 'reminder' | 'daily';
  text: LText;
  createdAt: number; // ms
};

export type GuestProfile = {
  name: string;
  room: string;
  checkout: string; // YYYY-MM-DD
  country: string;
};

export type AnimatorDraft = {
  name: string;
  staffCode: string;
  specialties: string;
  languages: string;
  bio: string;
  photoUri?: string;
  /** Profil ve fotoğrafın misafirlere gösterilmesine açık rıza (KVKK m.5/1, GDPR m.6/1-a) */
  consent: boolean;
};
