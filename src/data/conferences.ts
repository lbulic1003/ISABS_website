// ISABS conference series. Titles, places and dates as stated on the old isabs.hr
// conference pages. Where the old site does not state a place or dates clearly,
// only the year is given. Page content lives in src/content/conferences/cNN.md.

export type ConferenceDoc = { label: string; href: string; size: string };

export type PastConference = {
  n: number;
  ordinal: string;
  year: number;
  title: string;
  where?: string; // place and dates, when the source states them
  logo: string;
  href: string; // page on this site
  docs: ConferenceDoc[];
};

const doc = (n: number, kind: 'book-of-abstracts' | 'brochure', size: string): ConferenceDoc => ({
  label: kind === 'brochure' ? 'Conference Brochure' : 'Book of Abstracts',
  href: `/docs/conferences/${String(n).padStart(2, '0')}-${kind}.pdf`,
  size,
});

export const pastConferences: PastConference[] = [
  {
    n: 13, ordinal: '13th', year: 2024,
    title: '13th ISABS Conference on Applied Genetics and Mayo Clinic Lectures in Translational Medicine',
    where: 'Split, June 17–20, 2024',
    logo: '/img/conferences/c13.webp',
    href: '/conferences/13th/', docs: [doc(13, 'book-of-abstracts', '5.5 MB'), doc(13, 'brochure', '5.4 MB')],
  },
  {
    n: 12, ordinal: '12th', year: 2022,
    title: '12th ISABS Conference',
    where: 'Dubrovnik',
    logo: '/img/conferences/c12.webp',
    href: '/conferences/12th/', docs: [doc(12, 'book-of-abstracts', '6.4 MB'), doc(12, 'brochure', '4.1 MB')],
  },
  {
    n: 11, ordinal: '11th', year: 2019,
    title: 'Eleventh ISABS Conference on Forensic and Anthropologic Genetics and Mayo Clinic Lectures in Individualized Medicine',
    where: 'Split, June 17–22, 2019',
    logo: '/img/conferences/c11.webp',
    href: '/conferences/11th/', docs: [doc(11, 'book-of-abstracts', '30 MB'), doc(11, 'brochure', '3.6 MB')],
  },
  {
    n: 10, ordinal: '10th', year: 2017,
    title: 'Tenth ISABS Conference on Forensic and Anthropologic Genetics and Mayo Clinic Lectures in Individualized Medicine',
    where: 'Dubrovnik, June 19–24, 2017',
    logo: '/img/conferences/c10.webp',
    href: '/conferences/10th/', docs: [doc(10, 'book-of-abstracts', '2.3 MB'), doc(10, 'brochure', '4.2 MB')],
  },
  {
    n: 9, ordinal: '9th', year: 2015,
    title: 'Ninth ISABS Conference on Forensic and Anthropologic Genetics and Mayo Clinic Lectures in Individualized Medicine',
    logo: '/img/conferences/c09.webp',
    href: '/conferences/9th/', docs: [doc(9, 'book-of-abstracts', '3.5 MB'), doc(9, 'brochure', '2.8 MB')],
  },
  {
    n: 8, ordinal: '8th', year: 2013,
    title: 'Eighth ISABS Conference on Forensic, Anthropologic and Medical Genetics and Mayo Clinic Lectures in Translational Medicine',
    where: 'Split, June 24–28, 2013',
    logo: '/img/conferences/c08.webp',
    href: '/conferences/8th/', docs: [doc(8, 'book-of-abstracts', '1.8 MB'), doc(8, 'brochure', '3.0 MB')],
  },
  {
    n: 7, ordinal: '7th', year: 2011,
    title: 'Seventh ISABS Conference on Forensic, Anthropologic and Medical Genetics',
    where: 'Bol, Island of Brač, June 20–24, 2011',
    logo: '/img/conferences/c07.webp',
    href: '/conferences/7th/', docs: [doc(7, 'book-of-abstracts', '2.9 MB')],
  },
  {
    n: 6, ordinal: '6th', year: 2009,
    title: 'Sixth ISABS Conference on Human Genome Project Based Applications in Forensic Science, Anthropology and Individualized Medicine',
    where: 'Split, June 1–5, 2009',
    logo: '/img/conferences/c06.webp',
    href: '/conferences/6th/', docs: [doc(6, 'book-of-abstracts', '2.8 MB')],
  },
  {
    n: 5, ordinal: '5th', year: 2007,
    title: 'Fifth ISABS Conference in Forensic Genetics and Molecular Anthropology',
    where: 'Split, September 3–7, 2007',
    logo: '/img/conferences/c05.webp',
    href: '/conferences/5th/', docs: [doc(5, 'book-of-abstracts', '6.9 MB')],
  },
  {
    n: 4, ordinal: '4th', year: 2005,
    title: 'European-American School in Forensic Genetics and Mayo Clinic Course in Advanced Molecular and Cellular Medicine',
    where: 'Dubrovnik, September 5–9, 2005',
    logo: '/img/conferences/c04.webp',
    href: '/conferences/4th/', docs: [doc(4, 'book-of-abstracts', '0.7 MB')],
  },
  {
    n: 3, ordinal: '3rd', year: 2003,
    title: 'European-American School in Forensic Genetics and Mayo Clinic Course in Advanced Molecular and Cellular Medicine',
    where: 'Zagreb, September 1–5, 2003',
    logo: '/img/conferences/c03.webp',
    href: '/conferences/3rd/', docs: [doc(3, 'book-of-abstracts', '1.1 MB')],
  },
  {
    n: 2, ordinal: '2nd', year: 2001,
    title: 'European-American Intensive Course in Clinical and Forensic Testing',
    where: 'Dubrovnik, September 3–14, 2001',
    logo: '/img/conferences/c02.webp',
    href: '/conferences/2nd/', docs: [doc(2, 'book-of-abstracts', '1.0 MB')],
  },
  {
    n: 1, ordinal: '1st', year: 1997,
    title: 'European-American Intensive Course in PCR Based Clinical and Forensic Testing',
    where: 'Split, September 23 – October 3, 1997',
    logo: '/img/conferences/c01.webp',
    href: '/conferences/1st/', docs: [doc(1, 'book-of-abstracts', '2.7 MB')],
  },
];

// The most recent conference.
export const current = {
  ordinal: '14th',
  title: '14th ISABS and Mayo Clinic Conference: Advances in Application of Artificial Intelligence in Precision Medicine',
  shortTitle: 'Advances in Application of Artificial Intelligence in Precision Medicine',
  satellite: 'Moses Schanfield Memorial Symposium on Artificial Intelligence in Forensic and Anthropological Genetics',
  venue: 'Hotel Dubrovnik Palace',
  place: 'Dubrovnik, Croatia',
  dates: 'June 15–19, 2026',
  video: 'pX7geUlgbhk',
  documents: [
    { label: 'Conference Program', href: '/docs/isabs-2026-conference-program.pdf', size: '4.6 MB' },
    { label: 'Book of Abstracts', href: '/docs/isabs-2026-book-of-abstracts.pdf', size: '13.3 MB' },
    { label: 'Conference Layout', href: '/docs/isabs-2026-conference-layout.pdf', size: '0.2 MB' },
    { label: 'Sponsorship guidelines', href: '/docs/isabs-2026-sponsorship-guidelines.pdf', size: '0.7 MB' },
  ],
  topics: {
    main: [
      'AI for Clinical Decision Support',
      'AI-Powered Multi-Omics Integration for Precision Medicine',
      'AI in Precision Oncology',
      'AI-Driven Innovation in Tissue Engineering and Regenerative Therapies',
      'AI Drug Discovery and Development',
      'The Future of AI in Precision Medicine: Ethical, Legal, and Social Implications',
    ],
    satellite: [
      'AI in Forensic Reconstruction',
      'AI-Driven Forensic Genomics',
      'AI for Ancestry Inference',
      'Justice by Design: Ethics of AI in Forensics',
    ],
    note: 'Although AI is the main focus of the conference, abstracts on the same topics that are unrelated to AI were also welcome.',
  },
};
