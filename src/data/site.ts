// Site-wide settings: organisation details, navigation, partners.
// Source of truth: the isabs.hr Contacts and About pages (Dec 2026).

export const site = {
  name: 'International Society for Applied Biological Sciences',
  short: 'ISABS',
  url: 'https://isabs.hr',
  archiveUrl: 'https://archive.isabs.hr',
  description:
    'ISABS is a non-profit society promoting research, development and education in molecular biology applied to clinical and molecular medicine, forensic and anthropological genetics, and biotechnology.',
};

export const contact = {
  address: ['Ulica kneza Branimira 71E', '10000 Zagreb', 'Croatia'],
  phone: '+385 1 2867 451',
  phoneHref: 'tel:+38512867451',
  email: 'info@isabs.hr',
  facebook: 'https://www.facebook.com/ISABShr',
};

export const registration = {
  oib: '43511880182',
  mb: '1859382',
  registrationNumber: '21003655',
  registrationDate: 'August 27, 2004',
  founded: '1997',
};

export const bank = {
  beneficiary: 'International Society for Applied Biological Sciences (ISABS)',
  bank: 'Privredna banka Zagreb',
  country: 'Croatia',
  iban: 'HR94 2340 0091 1101 5713 5',
  swift: 'PBZGHR2X',
};

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const nav: NavItem[] = [
  {
    label: 'About',
    href: '/about/',
    children: [
      { label: 'About ISABS', href: '/about/' },
      { label: 'Committee', href: '/committee/' },
      { label: 'Awards', href: '/about/awards/' },
      { label: 'Membership', href: '/membership/' },
      { label: 'Support ISABS', href: '/support/' },
    ],
  },
  {
    label: 'Conferences',
    href: '/conferences/',
    children: [
      { label: '14th Conference (2026)', href: '/conferences/14th/' },
      { label: 'Invited speakers 2026', href: '/conferences/14th/speakers/' },
      { label: '2026 satellite events', href: '/conferences/14th/satellite-events/' },
      { label: 'Past conferences', href: '/conferences/#past' },
    ],
  },
  { label: 'Nobel Spirit', href: '/nobel-spirit/' },
  {
    label: 'News & Media',
    href: '/news/',
    children: [
      { label: 'News', href: '/news/' },
      { label: 'In the media', href: '/press/' },
    ],
  },
  { label: 'CMJ', href: '/croatian-medical-journal/' },
  { label: 'Contact', href: '/contacts/' },
];

// The four institutions shown in the old site header.
export const partners = [
  { name: 'Mayo Clinic', href: 'https://www.mayoclinic.org/', logo: '/img/partners/mayo-clinic.webp' },
  { name: 'St. Catherine Specialty Hospital', href: 'https://www.svkatarina.hr/en', logo: '/img/partners/st-catherine.webp' },
  { name: 'International Center for Applied Biological Research (ICABS)', href: 'https://icabs.eu/', logo: '/img/partners/icabs.webp' },
  { name: 'American Academy of Forensic Sciences (AAFS)', href: 'https://www.aafs.org/', logo: '/img/partners/aafs.webp' },
];

// Headline figures from the old home page.
export const stats = [
  { value: '29', label: 'years of ISABS conferences' },
  { value: '7,040+', label: 'attendees' },
  { value: '934+', label: 'invited speakers' },
  { value: '87', label: 'countries represented' },
];
