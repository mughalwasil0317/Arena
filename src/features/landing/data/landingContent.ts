import { SECTION_IDS } from '@/constants';
import type {
  BookingStep,
  CommunityCard,
  MembershipPlan,
  NavItem,
  RateItem,
  ServiceItem,
  SocialLink,
} from '../types';

export { OFFERS, FEATURED_OFFERS } from './offersContent';

export const BRAND = {
  name: 'ARENA 51',
  tagline: 'PLAY / COMPETE / CONNECT',
  location: 'Hyderabad, Sindh',
  hours: 'Open Daily 10:00 AM – 2:00 AM',
  address:
    'Abdullah Mall Road, Abdullah Sports City, Qasimabad, Hyderabad, Pakistan',
} as const;

export const ARENA_LOCATION = {
  lat: 25.4057,
  lng: 68.3371,
  plusCode: 'C83H+6GP',
  mapsUrl: 'https://maps.app.goo.gl/dBNs3dCLAmXDdsjf7',
  embedUrl:
    'https://www.google.com/maps?q=Arena+51+Gaming+Zone,+Abdullah+Mall+Rd,+Abdullah+Sports+City+Qasimabad,+Hyderabad&z=16&output=embed',
} as const;

const WHATSAPP_BOOKING_MESSAGE = encodeURIComponent(
  "Hi Arena 51! I'd like to book a gaming session.",
);

export const CONTACT = {
  whatsappDisplay: '0335 4570812',
  whatsappE164: '923354570812',
  whatsappUrl: `https://wa.me/923354570812?text=${WHATSAPP_BOOKING_MESSAGE}`,
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', href: `/#${SECTION_IDS.home}` },
  { label: 'GAMES', href: `/#${SECTION_IDS.games}` },
  { label: 'OFFERS', href: `/#${SECTION_IDS.offers}` },
  { label: 'EXPERIENCE', href: `/#${SECTION_IDS.experience}` },
  { label: 'PRICING', href: `/#${SECTION_IDS.pricing}` },
  { label: 'TOURNAMENTS', href: `/#${SECTION_IDS.tournaments}` },
  { label: 'LOCATION', href: `/#${SECTION_IDS.location}` },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'pc',
    title: 'PC Gaming',
    description: '10 high-performance\nPC stations',
    icon: 'monitor',
  },
  {
    id: 'ps5',
    title: 'PS5 Gaming',
    description: '2 PS5 stations\n(with driving rig)',
    icon: 'gamepad',
  },
  {
    id: 'racing',
    title: 'Racing Simulator',
    description: 'Complete setup\nwith one PS5',
    icon: 'steering',
  },
];

export const POPULAR_GAMES = [
  'CS 1.6 / GO / CS2',
  'Dota 2',
  'Valorant',
  'GTA V',
  'FIFA & more',
] as const;

export const STANDARD_RATES: RateItem[] = [
  { id: 'pc-rate', title: 'PC Gaming', price: 'Rs. 300 / hour', icon: 'monitor' },
  { id: 'ps5-rate', title: 'PS5 Gaming', price: 'Rs. 600 / hour', icon: 'gamepad' },
  {
    id: 'racing-rate',
    title: 'Racing Simulator',
    price: 'Rs. 400 / 30 min',
    icon: 'steering',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'member',
    name: 'Arena Member',
    price: 'Rs. 2,000 / month',
    icon: 'star',
    features: [
      'Rs. 700 bonus (35% extra)',
      '2,700 credits',
      'Early tournaments',
      'Priority booking',
    ],
  },
  {
    id: 'elite',
    name: 'Arena Elite',
    price: 'Rs. 4,000 / month',
    icon: 'crown',
    features: [
      'Rs. 1,000 bonus (25%)',
      '5,000 credits',
      'High priority',
      'Invitation / direct selection',
    ],
  },
];

export const COMMUNITY_CARDS: CommunityCard[] = [
  {
    id: 'tournaments',
    title: 'Upcoming Tournaments',
    description: 'CS2 | Valorant | FIFA & more',
    icon: 'trophy',
  },
  {
    id: 'squad',
    title: 'Squad Gaming',
    description: 'Find your team or bring yours',
    icon: 'users',
  },
  {
    id: 'events',
    title: 'Community Events',
    description: 'Meet. Play. Grow.',
    icon: 'calendar',
  },
];

export const BOOKING_STEPS: BookingStep[] = [
  { id: 'date', step: 1, title: 'Select Date', subtitle: 'Choose your date' },
  {
    id: 'station',
    step: 2,
    title: 'Select Station',
    subtitle: 'PC / PS5 / Racing',
  },
  { id: 'duration', step: 3, title: 'Duration', subtitle: '1 hour or more' },
  { id: 'time', step: 4, title: 'Choose Time', subtitle: 'See available slots' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/arena51gamingzone',
    icon: 'instagram',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    href: 'https://www.tiktok.com/@arena51gamingzone',
    icon: 'tiktok',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1cRTWonjFV/',
    icon: 'facebook',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/',
    icon: 'youtube',
    comingSoon: true,
  },
  {
    id: 'x',
    label: 'X',
    href: 'https://x.com/',
    icon: 'x',
    comingSoon: true,
  },
];
