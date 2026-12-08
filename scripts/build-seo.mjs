import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const origin = 'https://' + (await readFile('CNAME', 'utf8')).trim();
const template = await readFile('dist/index.html', 'utf8');
const magSource = await readFile('src/data/magazine.ts', 'utf8');

const escape = (v) =>
  String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);

const safeCdata = (html) => String(html).replace(/\]\]>/g, ']]]]><![CDATA[>');

const pickField = (block, name) => {
  const m = block.match(new RegExp(`${name}:\\s*'([^']*)'`));
  return m ? m[1] : '';
};

const routes = [
  ['/', '申椿生活季刊 · Sencium Life Quarterly', '在这里，好好生活。《申椿生活季刊》以平实而耐心的长文，记录科技、社会、经济与普通人的日常。'],
  ['/issues', '往期目录 · 申椿生活季刊', '按出版年份与连续总期号整理的《申椿生活季刊》往期目录。'],
  ['/about', '关于本刊 · 申椿生活季刊', '在这里，好好生活。《申椿生活季刊》的办刊宗旨、编辑理念与编辑部联系邮箱 editorial@sencium.org。'],
  ['/sections/cover', '封面故事 · 申椿生活季刊', '聚焦正在改变普通人日常的时代命题，拆解背后的运行机制与个人处境。'],
  ['/sections/society', '社会 · 申椿生活季刊', '观察人群流动、教育分流、城市空间与老龄照护，记录公共制度的真实落点。'],
  ['/sections/economy', '经济 · 申椿生活季刊', '梳理技术周期、就业分化、平台规则与家庭账本，呈现普通人读得懂的经济观察。'],
  ['/sections/culture', '文化 · 申椿生活季刊', '追踪书本、影像、建筑与媒介习惯的转向，在加速的屏幕时代留住慢读与定力。'],
  ['/sections/living', '生活 · 申椿生活季刊', '回到睡眠、饮食、居住、体能与时间秩序，记录诚实而经得起推敲的日常经验。'],
  ['/sections/special', '特刊 · 申椿生活季刊', '收录深度长访谈、专题田野档案与年度长评，为跨领域观察留出从容篇幅。'],
];

const sectionMetaMap = Object.fromEntries(
  [...magSource.matchAll(/id:\s*'([^']+)',\s*\r?\n\s*name:\s*'([^']+)'/g)].map((m) => [m[1], m[2]]),
);

const issueMetaMap = {};
const issueMatches = [
  ...magSource.matchAll(
    /id:\s*'([^']+)',[\s\S]*?issueCode:\s*'([^']+)',[\s\S]*?seasonLabel:\s*'([^']+)',\s*\r?\n\s*title:\s*'([^']+)',\s*\r?\n\s*subtitle:\s*'([^']+)'/g,
  ),
];
for (const m of issueMatches) {
  issueMetaMap[m[1]] = { issueCode: m[2], seasonLabel: m[3], title: m[4] };
  routes.push([`/issues/${m[1]}`, `${m[2]}：${m[4]} · 申椿生活季刊`, m[5]]);
}

const articlesStart = magSource.indexOf('export const ARTICLES');
const articlesBlock = articlesStart >= 0 ? magSource.slice(articlesStart) : magSource;
const parsedArticles = [];

for (const m of articlesBlock.matchAll(/\{\s*slug:\s*'([^']+)'[\s\S]*?image:\s*creditFor\([^)]*\),?\s*\}/g)) {
  const block = m[0];
  const art = {
    slug: m[1],
    issueId: pickField(block, 'issueId'),
    section: pickField(block, 'section'),
    title: pickField(block, 'title'),
    deck: pickField(block, 'deck'),
    topic: pickField(block, 'topic'),
    date: pickField(block, 'date'),
    readingTime: pickField(block, 'readingTime'),
  };
  parsedArticles.push(art);
  routes.push([`/read/${art.slug}`, `${art.title} · 申椿生活季刊`, art.deck]);
}

const urls = [];

for (const [route, title, summary] of routes) {
  const url = origin + (route === '/' ? '/' : route);
  const html = template
    .replace(/<title>.*?<\/title>/s, () => `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, s) => s + escape(summary))
    .replace(/(<meta property="og:(title|description|url)" content=")[^"]*/g, (_, s, k) =>
      s + escape({ title, description: summary, url }[k]))
    .replace(/(<link rel="canonical" href=")[^"]*/, (_, s) => s + escape(url));

  if (route === '/') {
    await writeFile('dist/index.html', html);
  } else {
    const fileHtml = join('dist', route.slice(1) + '.html');
    await mkdir(dirname(fileHtml), { recursive: true });
    await writeFile(fileHtml, html);
    const fileIndex = join('dist', route.slice(1), 'index.html');
    await mkdir(dirname(fileIndex), { recursive: true });
    await writeFile(fileIndex, html);
  }
  urls.push(url);
}

await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sencium.org/schemas/sitemap/0.9">\n'.replace(
    'www.sencium.org/schemas/sitemap/0.9',
    'www.sitemaps.org/schemas/sitemap/0.9',
  ) +
    urls.map((u) => `  <url><loc>${escape(u)}</loc></url>`).join('\n') +
    '\n</urlset>\n',
);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);

const sortedArticles = [...parsedArticles].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
const rssItems = sortedArticles
  .map((art) => {
    const link = `${origin}/read/${encodeURIComponent(art.slug)}`;
    const issueMeta = issueMetaMap[art.issueId] || { issueCode: '', seasonLabel: '' };
    const sectionName = sectionMetaMap[art.section] || '文章';
    const pubDate = art.date ? new Date(`${art.date}T00:00:00Z`).toUTCString() : new Date().toUTCString();
    const metaLine = [
      issueMeta.issueCode ? `${issueMeta.issueCode}（${issueMeta.seasonLabel}）` : '',
      sectionName,
      art.topic,
      art.readingTime,
    ]
      .filter(Boolean)
      .join(' · ');
    const plainDesc = metaLine ? `${metaLine} — ${art.deck}` : art.deck;
    const htmlBody = [
      `<p><strong>${escape(issueMeta.issueCode)} · ${escape(issueMeta.seasonLabel)}</strong>｜${escape(sectionName)}${art.topic ? ` · ${escape(art.topic)}` : ''}｜文 / 申椿｜${escape(art.readingTime)}</p>`,
      `<p>${escape(art.deck)}</p>`,
      `<p><a href="${escape(link)}">阅读原文 →</a></p>`,
    ].join('');

    return [
      '    <item>',
      `      <title>${escape(art.title)}</title>`,
      `      <link>${escape(link)}</link>`,
      `      <guid isPermaLink="true">${escape(link)}</guid>`,
      `      <pubDate>${escape(pubDate)}</pubDate>`,
      `      <category>${escape(sectionName)}</category>`,
      `      <description>${escape(plainDesc)}</description>`,
      `      <content:encoded><![CDATA[${safeCdata(htmlBody)}]]></content:encoded>`,
      '    </item>',
    ].join('\n');
  })
  .join('\n');

const rssXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
  '  <channel>',
  '    <title>申椿生活季刊 · Sencium Life Quarterly</title>',
  `    <link>${origin}/</link>`,
  '    <description>在这里，好好生活。按季编印，记录时代机制与普通人的日常。</description>',
  '    <language>zh-cn</language>',
  `    <atom:link href="${origin}/rss.xml" rel="self" type="application/rss+xml" />`,
  rssItems,
  '  </channel>',
  '</rss>',
  '',
].join('\n');

await writeFile('dist/rss.xml', rssXml);
await writeFile('public/rss.xml', rssXml);

console.log(`Generated ${urls.length} routes and ${sortedArticles.length} RSS items for life.sencium.org`);
