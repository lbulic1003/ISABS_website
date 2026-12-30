// Media coverage of ISABS, newest first (simple links). Features with a
// write-up go in src/content/press/*.md instead.
// Add items like: { year: '2027', items: [{ title: 'Article title, Newspaper, Month 2027', url: '/docs/press/file.pdf' }] }
// Put any PDF files in public/docs/press/.
export type PressItem = { title: string; url?: string };
export const pressByYear: { year: string; items: PressItem[] }[] = [];

// YouTube videos about ISABS: { id: 'YouTube video id', title: '...' }
export const pressVideos: { id: string; title: string }[] = [];
