// News posts live as Markdown files in src/content/news/.
import type { MarkdownInstance } from 'astro';

type Frontmatter = { title: string; date?: string | Date; image?: string; oldPath?: string };

const files = import.meta.glob<MarkdownInstance<Frontmatter>>('../content/news/*.md', { eager: true });

export type NewsItem = {
  slug: string;
  href: string;
  title: string;
  date?: Date;
  dateLabel?: string;
  image?: string;
  Content: MarkdownInstance<Frontmatter>['Content'];
};

const fmt = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export function getNews(): NewsItem[] {
  return Object.entries(files)
    .map(([path, mod]) => {
      const slug = path.split('/').pop()!.replace(/\.md$/, '');
      const d = mod.frontmatter.date ? new Date(mod.frontmatter.date) : undefined;
      return {
        slug,
        href: `/news/${slug}/`,
        title: mod.frontmatter.title,
        date: d,
        dateLabel: d ? fmt.format(d) : undefined,
        image: mod.frontmatter.image,
        Content: mod.Content,
      };
    })
    .sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0));
}
