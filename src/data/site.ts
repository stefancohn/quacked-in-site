export const SITE = {
  name: 'Quacked In: Study Timer',
  shortName: 'Quacked In',
  url: 'https://quackedin.surge.sh',
  description:
    'Quacked In is a cozy study timer for iPhone. Finish a focus session, let Screen Time shield distracting apps, and earn marshmallows for Ducky\'s pond world.',
  email: 'quackedinfocus@gmail.com',
  waitlistApi: 'https://129.153.30.136.sslip.io/v1/waitlist',
  appStoreUrl: '',
} as const;

export const NAV_LINKS = [
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/features/', label: 'Features' },
  { href: '/blog/', label: 'Blog' },
  { href: '/support/', label: 'Support' },
] as const;
