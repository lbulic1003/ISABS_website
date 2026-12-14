// ISABS conference series, newest first. Titles, places and dates as stated on the old
// isabs.hr conference pages and the 14th conference brochure (participant numbers, the 9th's
// place and dates, the 12th's full title and dates). Where the old site does not
// state a place or dates, only what is known is given.
// Page content lives in src/content/conferences/cNN.md; every page uses the same template
// (src/pages/conferences/[ordinal].astro) and the same sections.

export type ConferenceDoc = { label: string; href: string; size: string };

export type Conference = {
  n: number;
  ordinal: string;
  year: number;
  title: string;
  place?: string;
  dates?: string;
  venue?: string;
  participants?: number; // from the 14th conference brochure
  countries?: number;
  logo: string;
  href: string;
  docs: ConferenceDoc[];
  video?: { id: string; poster: string }; // shown at the top of the conference page
};

const f = (n: number, name: string, label: string, size: string): ConferenceDoc => ({
  label,
  href: `/docs/conferences/${String(n).padStart(2, '0')}-${name}.pdf`,
  size,
});
const book = (n: number, size: string) => f(n, 'book-of-abstracts', 'Book of Abstracts', size);
const brochure = (n: number, size: string) => f(n, 'brochure', 'Conference Brochure', size);
const logo = (n: number) => `/img/conferences/c${String(n).padStart(2, '0')}.webp`;
const href = (o: string) => `/conferences/${o}/`;

export const conferences: Conference[] = [
  {
    n: 14, ordinal: '14th', year: 2026,
    title: '14th ISABS and Mayo Clinic Conference: Advances in Application of Artificial Intelligence in Precision Medicine',
    place: 'Dubrovnik', dates: 'June 15–19, 2026', venue: 'Hotel Dubrovnik Palace',
    logo: '/img/conferences/c14.svg', href: href('14th'),
    // Same two documents as the other conferences. The program, layout, technology transfer
    // program and sponsorship guidelines PDFs stay in public/docs/conferences/ because old
    // isabs.hr links redirect to them (and the Support page links the sponsorship guidelines).
    docs: [book(14, '13.3 MB'), brochure(14, '5.6 MB')],
  },
  {
    n: 13, ordinal: '13th', year: 2024,
    participants: 550, countries: 45,
    title: '13th ISABS Conference on Applied Genetics and Mayo Clinic Lectures in Translational Medicine',
    place: 'Split', dates: 'June 17–20, 2024', venue: 'Hotel Radisson Blu Resort & Spa',
    video: { id: '5p8o7jM6TbQ', poster: '/img/hero-13th-group.webp' },
    logo: logo(13), href: href('13th'), docs: [book(13, '5.5 MB'), brochure(13, '5.4 MB')],
  },
  {
    n: 12, ordinal: '12th', year: 2022,
    participants: 500, countries: 40,
    title: '12th ISABS Conference on Forensic and Anthropological Genetics and Mayo Clinic Lectures in Individualized Medicine',
    place: 'Dubrovnik', dates: 'June 22–27, 2022',
    logo: logo(12), href: href('12th'),
    docs: [book(12, '6.4 MB'), brochure(12, '4.1 MB')],
  },
  {
    n: 11, ordinal: '11th', year: 2019,
    participants: 600, countries: 45,
    title: '11th ISABS Conference on Forensic and Anthropologic Genetics and Mayo Clinic Lectures in Individualized Medicine',
    place: 'Split', dates: 'June 17–22, 2019',
    logo: logo(11), href: href('11th'), docs: [book(11, '30 MB'), brochure(11, '3.6 MB')],
  },
  {
    n: 10, ordinal: '10th', year: 2017,
    participants: 550, countries: 40,
    title: '10th ISABS Conference on Forensic and Anthropologic Genetics and Mayo Clinic Lectures in Individualized Medicine',
    place: 'Dubrovnik', dates: 'June 19–24, 2017',
    logo: logo(10), href: href('10th'), docs: [book(10, '2.3 MB'), brochure(10, '4.2 MB')],
  },
  {
    n: 9, ordinal: '9th', year: 2015,
    participants: 425, countries: 35,
    title: '9th ISABS Conference on Forensic and Anthropologic Genetics and Mayo Clinic Lectures in Individualized Medicine',
    place: 'Bol, Island of Brač', dates: 'June 22–26, 2015',
    logo: logo(9), href: href('9th'), docs: [book(9, '3.5 MB'), brochure(9, '2.8 MB')],
  },
  {
    n: 8, ordinal: '8th', year: 2013,
    participants: 550, countries: 45,
    title: '8th ISABS Conference on Forensic, Anthropologic and Medical Genetics and Mayo Clinic Lectures in Translational Medicine',
    place: 'Split', dates: 'June 24–28, 2013',
    logo: logo(8), href: href('8th'), docs: [book(8, '1.8 MB'), brochure(8, '3.0 MB')],
  },
  {
    n: 7, ordinal: '7th', year: 2011,
    participants: 441, countries: 45,
    title: '7th ISABS Conference on Forensic, Anthropologic and Medical Genetics',
    place: 'Bol, Island of Brač', dates: 'June 20–24, 2011',
    logo: logo(7), href: href('7th'), docs: [book(7, '2.9 MB')],
  },
  {
    n: 6, ordinal: '6th', year: 2009,
    participants: 323, countries: 23,
    title: '6th ISABS Conference on Human Genome Project Based Applications in Forensic Science, Anthropology and Individualized Medicine',
    place: 'Split', dates: 'June 1–5, 2009',
    logo: logo(6), href: href('6th'), docs: [book(6, '2.8 MB')],
  },
  {
    n: 5, ordinal: '5th', year: 2007,
    participants: 312, countries: 37,
    title: '5th ISABS Conference in Forensic Genetics and Molecular Anthropology',
    place: 'Split', dates: 'September 3–7, 2007',
    logo: logo(5), href: href('5th'), docs: [book(5, '6.9 MB')],
  },
  {
    n: 4, ordinal: '4th', year: 2005,
    participants: 217, countries: 24,
    title: 'European-American School in Forensic Genetics and Mayo Clinic Course in Advanced Molecular and Cellular Medicine',
    place: 'Dubrovnik', dates: 'September 5–9, 2005',
    logo: logo(4), href: href('4th'), docs: [book(4, '0.7 MB')],
  },
  {
    n: 3, ordinal: '3rd', year: 2003,
    participants: 282, countries: 24,
    title: 'European-American School in Forensic Genetics and Mayo Clinic Course in Advanced Molecular and Cellular Medicine',
    place: 'Zagreb', dates: 'September 1–5, 2003',
    logo: logo(3), href: href('3rd'), docs: [book(3, '1.1 MB')],
  },
  {
    n: 2, ordinal: '2nd', year: 2001,
    participants: 230, countries: 29,
    title: 'European-American Intensive Course in Clinical and Forensic Testing',
    place: 'Dubrovnik', dates: 'September 3–14, 2001',
    logo: logo(2), href: href('2nd'), docs: [book(2, '1.0 MB')],
  },
  {
    n: 1, ordinal: '1st', year: 1997,
    participants: 150, countries: 17,
    title: 'European-American Intensive Course in PCR Based Clinical and Forensic Testing',
    place: 'Split', dates: 'September 23 – October 3, 1997',
    logo: logo(1), href: href('1st'), docs: [book(1, '2.7 MB')],
  },
];

export const latest = conferences[0];

/** "Split, June 17–20, 2024" or "Dubrovnik" or "2015" */
export const whereWhen = (c: Conference) =>
  [c.place, c.dates].filter(Boolean).join(', ') || String(c.year);

// Extras shown only on the latest conference page.
export const latestExtras = {
  shortTitle: 'Advances in Application of Artificial Intelligence in Precision Medicine',
  satellite: 'Moses Schanfield Memorial Symposium on Artificial Intelligence in Forensic and Anthropological Genetics',
  video: 'pX7geUlgbhk',
};
