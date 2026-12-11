// Satellite events of the 14th conference, videos, and CMJ thematic issues.

export type SatelliteEvent = {
  id: string;
  title: string;
  organizer?: string;
  when: string;
  where: string;
  poster: string;
  posterRatio: string; // width / height of the poster image, for layout
  note?: string;
};

// Dates and venues are taken from each event's poster on the old site.
export const satelliteEvents: SatelliteEvent[] = [
  {
    id: 'chgc',
    title: '10th Croatian Human Genetics Conference',
    organizer: 'Croatian Society of Human Genetics',
    when: 'June 14, 2026',
    where: 'Hotel Dubrovnik Palace, Dubrovnik',
    poster: '/img/satellite/chgs.webp',
    posterRatio: '900 / 1200',
  },
  {
    id: 'cppmc',
    title: '3rd Croatian Personalized (Precision) Medicine Conference',
    organizer: 'Croatian Society for Precision and Personalized Medicine',
    when: 'June 14, 2026',
    where: 'Hotel Dubrovnik Palace, Dubrovnik',
    poster: '/img/satellite/cspm.webp',
    posterRatio: '900 / 1297',
  },
  {
    id: 'eoc',
    title: 'European Olympic Committees Medical and Antidoping Commission Meeting',
    organizer: 'European Olympic Committees',
    when: 'June 14, 2026',
    where: 'Hotel Dubrovnik Palace, Dubrovnik',
    poster: '/img/satellite/eoc.webp',
    posterRatio: '900 / 1297',
  },
  {
    id: 'iarmes',
    title: 'The Second Conference of the International Regenerative Medicine Experts Society (IARMES)',
    organizer: 'International Regenerative Medicine Experts Society',
    when: 'June 18, 2026',
    where: 'Hotel Dubrovnik Palace, Dubrovnik',
    poster: '/img/satellite/iarmes.webp',
    posterRatio: '900 / 1297',
  },
  {
    id: 'inflammaging',
    title: 'Inflammaging in Clinical Practice',
    organizer: 'GlycanAge',
    when: 'June 20, 2026',
    where: 'Dubrovnik',
    poster: '/img/satellite/inflammaging.webp',
    posterRatio: '768 / 1024',
  },
];

export type Video = { id: string; title: string };

export const nobelSpiritVideos: { edition: string; video: Video }[] = [
  { edition: '14th Conference (2026)', video: { id: '6YRLGWyclgU', title: '14th Conference Nobel Spirit' } },
  { edition: '13th Conference (2024)', video: { id: 'LPLaM7-jJsg', title: '13th Conference Nobel Spirit' } },
  { edition: '12th Conference (2022)', video: { id: 'brXr3VHvtvs', title: '12th Conference Nobel Spirit' } },
  { edition: '11th Conference (2019)', video: { id: '0mJV2ya7tcA', title: '11th ISABS Conference – Nobel Spirit' } },
  { edition: '10th Conference (2017)', video: { id: 'dXMX-2_lnxc', title: '10th ISABS Conference – Nobel Spirit' } },
];

// Videos from the old Press page.
export const pressVideos: Video[] = [
  { id: 'CiYBn57EO3M', title: 'HRT – Dragan Primorac about the 13th ISABS and Mayo Clinic Conference' },
  { id: 'vZdTmiOJR1s', title: 'ISABS – Dream no small dreams' },
  { id: 'uC-zl3ZaBtM', title: '10th ISABS Conference announcements' },
  { id: 'WiG7T9N5ob4', title: 'HRT (Croatian Radiotelevision)' },
  { id: 'Mn7aguC8-vk', title: 'BiT TV (Bulgarian International Television)' },
  { id: '3CxKLmulZSo', title: '9th ISABS Conference' },
  { id: '0VQcKPqKK6o', title: '7th ISABS Conference' },
  { id: 'dfIE_fN_lK0', title: '6th ISABS Conference' },
  { id: 'W_KVXIj9mDs', title: '5th ISABS Conference' },
  { id: 'O6_KRznB3mg', title: '4th ISABS Conference' },
];

export const cmjIssues = [
  { label: '2001, June, No. 3', href: 'http://www.cmj.hr/default.aspx?id=115&issue=yes' },
  { label: '2001, August, No. 4', href: 'http://www.cmj.hr/default.aspx?id=116&issue=yes' },
  { label: '2003, June, No. 3', href: 'http://www.cmj.hr/default.aspx?id=103&issue=yes' },
  { label: '2003, August, No. 4', href: 'http://www.cmj.hr/default.aspx?id=104&issue=yes' },
  { label: '2005, August, No. 4', href: 'http://www.cmj.hr/default.aspx?id=92&issue=yes' },
  { label: '2007, August, No. 4', href: 'http://www.cmj.hr/default.aspx?id=80&issue=yes' },
  { label: '2009, June, No. 3', href: 'http://www.cmj.hr/default.aspx?id=67&issue=yes' },
  { label: '2011, June, No. 3', href: 'http://www.cmj.hr/default.aspx?id=11739&issue=yes' },
  { label: '2013, June, No. 3', href: 'http://www.cmj.hr/default.aspx?id=12165&issue=yes' },
  { label: '2015, June, No. 3', href: 'http://www.cmj.hr/default.aspx?id=12506&issue=yes' },
  { label: '2017, June, No. 3', href: 'http://www.cmj.hr/default.aspx?id=12790&issue=yes' },
  { label: '2019, June, No. 3', href: 'http://www.cmj.hr/default.aspx?id=13004&issue=yes' },
  { label: '2022, June, No. 3', href: 'http://www.cmj.hr/default.aspx?id=13490&issue=yes' },
  { label: '2024, June, No. 3', href: 'https://www.cmj.hr/default.aspx?id=13733&issue=yes' },
].reverse();
