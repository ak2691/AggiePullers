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
  email: '', // TODO: team contact email
  donateUrl: '', // TODO: donation link (university giving page?)
  joinFormUrl: '', // TODO: interest form link
  newsletterUrl: '', // TODO: mailing list signup, if any
} as const;

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Engineering', href: '/engineering' },
  { label: 'Competition', href: '/competition' },
  { label: 'News', href: '/news' },
  { label: 'Support', href: '/support' },
  { label: 'Join', href: '/join' },
] as const;

/** TODO: fill in confirmed social accounts; empty entries are hidden. */
export const socials: { label: string; href: string }[] = [
  { label: 'Instagram', href: '' },
  { label: 'LinkedIn', href: '' },
  { label: 'Facebook', href: '' },
  { label: 'YouTube', href: '' },
];
