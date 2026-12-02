export type AccentTone = 'neon' | 'purple' | 'muted';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'monitor' | 'gamepad' | 'steering';
}

export type OfferCategory =
  | 'student'
  | 'launch'
  | 'referral'
  | 'squad'
  | 'happy-hour'
  | 'weekend'
  | 'membership';

export interface OfferItem {
  id: string;
  label: string;
  title: string;
  description: string;
  imageSrc: string;
  tone: AccentTone;
  category: OfferCategory;
  featured?: boolean;
}

export interface RateItem {
  id: string;
  title: string;
  price: string;
  icon: 'monitor' | 'gamepad' | 'steering';
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  icon: 'star' | 'crown';
  features: string[];
}

export interface CommunityCard {
  id: string;
  title: string;
  description: string;
  icon: 'trophy' | 'users' | 'calendar';
}

export interface BookingStep {
  id: string;
  step: number;
  title: string;
  subtitle: string;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: 'instagram' | 'tiktok' | 'facebook' | 'youtube' | 'x';
  comingSoon?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
}

export interface CommunityEventItem {
  id: string;
  title: string;
  game: string;
  date: string;
  time: string;
  prize: string;
  kind: 'tournament' | 'squad' | 'community';
}
