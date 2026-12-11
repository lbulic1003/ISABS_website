// Nobel Spirit videos and CMJ thematic issues.

export type Video = { id: string; title: string };

export const nobelSpiritVideos: { edition: string; video: Video }[] = [
  { edition: '14th Conference (2026)', video: { id: '6YRLGWyclgU', title: '14th Conference Nobel Spirit' } },
  { edition: '13th Conference (2024)', video: { id: 'LPLaM7-jJsg', title: '13th Conference Nobel Spirit' } },
  { edition: '12th Conference (2022)', video: { id: 'brXr3VHvtvs', title: '12th Conference Nobel Spirit' } },
  { edition: '11th Conference (2019)', video: { id: '0mJV2ya7tcA', title: '11th ISABS Conference – Nobel Spirit' } },
  { edition: '10th Conference (2017)', video: { id: 'dXMX-2_lnxc', title: '10th ISABS Conference – Nobel Spirit' } },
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
  { label: '2026, June, No. 3', href: 'https://www.cmj.hr/default.aspx?id=13946&issue=yes' },
].reverse();
