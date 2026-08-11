import type { StaticImageData } from "next/image";
import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Address {
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface ContactInfo {
  address: Address;
  phone: string;
  email: string;
}

export interface HoursEntry {
  days: string;
  time: string;
}

export type Hours = HoursEntry[];

export interface Geo {
  latitude: number;
  longitude: number;
}

export interface Stat {
  prefix?: string;
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
  target?: number;
}

export interface TrainingArea {
  name: string;
  tagline: string;
  description: string;
  image: StaticImageData;
  icon: LucideIcon;
  intensity: Intensity;
  focus: string;
  equipment: string[];
}

export interface MemberResult {
  name: string;
  initials: string;
  role: string;
  period: string;
  quote: string;
  metrics: {
    label: string;
    before: number;
    after: number;
    unit: string;
    positiveIsUp: boolean;
  }[];
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: LucideIcon;
}

export type Intensity = "Baja" | "Media" | "Alta";

export interface ClassItem {
  title: string;
  description: string;
  image: StaticImageData;
  duration: string;
  intensity: Intensity;
  capacity: number;
  schedule: string;
}

export type BillingPeriod = "Mensual" | "Trimestral" | "Anual";

export interface Plan {
  name: string;
  period: BillingPeriod;
  pricePerMonth: number;
  billedAs: string;
  savings?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

export interface Trainer {
  name: string;
  role: string;
  specialty: string;
  experience: string;
  image: StaticImageData;
  quote: string;
  socials: SocialLink[];
}

export interface Testimonial {
  name: string;
  role: string;
  rating: number;
  quote: string;
  resultLabel: string;
  resultValue: string;
  initials: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GalleryItem {
  src: StaticImageData;
  alt: string;
  caption: string;
  category: string;
}

export interface LeadPayload {
  name: string;
  email: string;
  phone?: string;
  plan?: string;
  message?: string;
}
