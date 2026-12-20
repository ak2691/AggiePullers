/**
 * Site-wide settings: name, navigation, contact, social links.
 * Anything marked TODO must be confirmed by the team before launch. Never guess.
 */
export const site = {
  name: 'Aggie Pullers',
  fullName: 'Texas A&M Aggie Pullers',
  description:
    'Texas A&M Aggie Pullers: students designing, building, and competing with quarter-scale tractors in the ASABE International Quarter Scale Tractor Student Design Competition.',
  affiliation: 'Texas A&M University · ASABE International Quarter Scale Tractor Competition',
  email: 'aggiepullers@gmail.com',
  meetings: 'Tuesday and Thursday, 6–8 pm, AEPM 203',
  donateUrl: '', // TODO: donation link (university giving page?)
  joinFormUrl: '', // TODO: interest form link
  newsletterUrl: '', // TODO: mailing list signup, if any
} as const;

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Engineering', href: '/engineering' },
  { label: 'Competition', href: '/competition' },
  { label: 'Join', href: '/join' },
] as const;

/** Empty entries are hidden. */
export const socials: { label: string; href: string }[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/aggie_pullers/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/groups/14275955/' },
  { label: 'Facebook', href: 'https://www.facebook.com/AggiePullers/' },
  { label: 'YouTube', href: '' },
];
