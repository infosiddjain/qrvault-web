// Contact & social details shared across the site.
export const SUPPORT_EMAIL = 'siddharthgauri.apps@outlook.com';
export const DEVELOPER_NAME = 'Siddharth Gauri';
export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.qrvault.com';

export type FollowLinkId =
  | 'x'
  | 'linkedin'
  | 'facebook'
  | 'instagram'
  | 'email'
  | 'play';

export const FOLLOW_LINKS: {
  id: FollowLinkId;
  label: string;
  href: string;
  external: boolean;
}[] = [
  { id: 'x', label: 'X', href: 'https://x.com/infosiddjain', external: true },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/infosiddjain/',
    external: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/infosiddjain',
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/infosiddjain/',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    href: `mailto:${SUPPORT_EMAIL}`,
    external: false,
  },
  {
    id: 'play',
    label: 'Google Play',
    href: 'https://play.google.com/store/apps/developer?id=Siddharth+Gauri',
    external: true,
  },
];

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about-us', label: 'About' },
  { href: '/our-apps', label: 'Our apps' },
  { href: '/contact-us', label: 'Contact' },
];

export const LEGAL_LINKS = [
  { href: '/privacy-policy', label: 'Privacy policy' },
  { href: '/terms-conditions', label: 'Terms & conditions' },
];

// Canonical origin used for metadata, sitemap and structured data.
export const SITE_URL = 'https://qrvault-web.vercel.app';
export const SITE_NAME = 'QR Vault';
