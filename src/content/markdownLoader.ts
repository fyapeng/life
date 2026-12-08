const markdownLoaders = import.meta.glob('./*.md', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>;

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

function stripFrontmatter(raw: string): string {
  const match = raw.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n([\s\S]*)$/);
  return match ? match[1] : raw;
}

function cleanLaTeXEscapes(md: string): string {
  const segments = md.split(/(\$\$[\s\S]*?\$\$|\$[^\n$]+?\$)/g);
  return segments
    .map((seg, idx) => (idx % 2 === 1 ? seg : seg.replace(/\\%/g, '%')))
    .join('');
}

export async function loadMarkdownBody(slug: string): Promise<string> {
  const loader = markdownLoaders[`./${slug}.md`];
  if (!loader) return '';
  const raw = await loader();
  return cleanLaTeXEscapes(stripFrontmatter(raw)).trim();
}

export function extractHeadings(markdown: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const lines = markdown.split(/\r?\n/);
  let inCode = false;
  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const m = line.match(/^(#{2,3})\s+(.+)$/);
    if (m) {
      const level = m[1].length as 2 | 3;
      const text = m[2].replace(/[*_`]/g, '').trim();
      if (text) {
        headings.push({ id: slugifyHeading(text), text, level });
      }
    }
  }
  return headings;
}
