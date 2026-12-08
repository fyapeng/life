import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import {
  ARTICLE_MAP,
  ISSUE_MAP,
  SECTION_MAP,
  getArticlesForIssue,
} from '../data/magazine';
import {
  extractHeadings,
  loadMarkdownBody,
  slugifyHeading,
} from '../content/markdownLoader';
import { noWidow } from '../utils/typography';

function plainText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(plainText).join('');
  if (node && typeof node === 'object' && 'props' in node) {
    return plainText((node as { props?: { children?: ReactNode } }).props?.children);
  }
  return '';
}

export function ArticlePage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const article = ARTICLE_MAP[slug];

  const [markdownBody, setMarkdownBody] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [progress, setProgress] = useState(0);
  const [activeHeading, setActiveHeading] = useState('');
  const [zoomOpen, setZoomOpen] = useState(false);
  const zoomDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setMarkdownBody('');
    setActiveHeading('');
    loadMarkdownBody(slug).then((body) => {
      if (!active) return;
      setMarkdownBody(body);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  const toc = useMemo(
    () => (markdownBody ? extractHeadings(markdownBody) : []),
    [markdownBody],
  );

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug, loading]);

  useEffect(() => {
    if (!toc.length || loading) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) setActiveHeading(visible.target.id);
      },
      { rootMargin: '-96px 0px -65% 0px' },
    );
    for (const h of toc) {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [toc, loading]);

  useEffect(() => {
    const dialog = zoomDialogRef.current;
    if (!dialog) return;
    if (zoomOpen && !dialog.open) dialog.showModal();
    else if (!zoomOpen && dialog.open) dialog.close();
  }, [zoomOpen]);

  if (!article) {
    return (
      <div className="bg-white text-[#1D1D1F] pt-36 pb-28 px-6 text-center space-y-5">
        <h1 className="font-editorial text-[34px] font-bold">未找到这篇文章</h1>
        <p className="text-[15.5px] text-[#515154]">
          你可以返回当期封面或查看往期目录。
        </p>
        <div className="pt-2 flex items-center justify-center gap-3">
          <Link
            to="/"
            className="press-scale inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-[13.5px] font-medium no-underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> 返回当期封面
          </Link>
        </div>
      </div>
    );
  }

  const parentIssue = ISSUE_MAP[article.issueId];
  const rubric = SECTION_MAP[article.section];
  const siblings = getArticlesForIssue(article.issueId).filter((a) => a.slug !== article.slug);

  return (
    <div className="bg-white text-[#1D1D1F] pt-24 pb-24">
      {/* Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-14 left-0 z-30 h-[2px] bg-[#1F4E5F] transition-[width] duration-75"
        style={{ width: `${Math.round(progress * 100)}%` }}
      />

      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        {/* Breadcrumb */}
        <nav
          aria-label="所属卷期与栏目"
          className="flex flex-wrap items-center gap-2 text-[13px] text-[#6E6E73] mb-10"
        >
          <Link
            to={`/issues/${parentIssue.id}`}
            className="hover:text-[#1D1D1F] transition-colors no-underline text-[#1F4E5F] font-medium"
          >
            {parentIssue.issueCode} · {parentIssue.title}
          </Link>
          <span>/</span>
          <Link
            to={`/sections/${rubric.id}`}
            className="hover:text-[#1D1D1F] transition-colors no-underline"
          >
            {rubric.name}
          </Link>
          <span>/</span>
          <span>{article.topic}</span>
        </nav>

        {/* Article Header */}
        <header className="max-w-3xl space-y-5 pb-10 border-b border-black/[0.08]">
          <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#1F4E5F] font-medium">
            <span>{rubric.name}</span>
            <span className="text-black/25">/</span>
            <span className="text-[#515154]">文 / {article.author || '申椿'}</span>
            <span className="text-black/25">/</span>
            <span className="font-mono-tab text-[#6E6E73] font-normal">{article.date}</span>
            <span className="text-black/25">/</span>
            <span className="font-mono-tab text-[#6E6E73] font-normal">
              {article.readingTime}
            </span>
          </div>

          <h1 className="font-editorial text-[32px] sm:text-[46px] font-bold leading-[1.16] tracking-[-0.025em] [text-wrap:balance]">
            {article.title}
          </h1>

          <p className="text-[17px] leading-[1.85] text-[#515154]">{noWidow(article.deck)}</p>
        </header>

        {/* Curated Lead Photograph or Artwork */}
        <figure className="my-10 max-w-4xl space-y-3">
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label={`放大查看题图：${article.image.alt}`}
            className="group relative flex items-center justify-center aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#F5F5F7] cursor-zoom-in text-left"
          >
            <img
              src={article.image.src}
              alt={article.image.alt}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
            />
            <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm text-white text-[12px]">
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>查看大图</span>
            </span>
          </button>
          <figcaption className="flex flex-wrap items-baseline justify-between gap-2 text-[12.5px] text-[#6E6E73]">
            <span>{article.image.alt}</span>
            <span>{article.image.credit}</span>
          </figcaption>
        </figure>

        {/* Body + Sticky Desktop Outline Rail */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 max-w-[70ch] min-h-[30vh]">
            {loading ? (
              <div className="py-6 space-y-4 animate-pulse" aria-busy="true" aria-label="正在加载正文">
                <div className="h-4 bg-[#F5F5F7] rounded w-11/12" />
                <div className="h-4 bg-[#F5F5F7] rounded w-full" />
                <div className="h-4 bg-[#F5F5F7] rounded w-10/12" />
                <div className="h-4 bg-[#F5F5F7] rounded w-4/5" />
              </div>
            ) : (
              <div className="mag-prose">
                <Markdown
                  remarkPlugins={[remarkGfm, remarkMath]}
                  rehypePlugins={[rehypeKatex]}
                  components={{
                    p: ({ children }) => <p>{noWidow(children)}</p>,
                    h2: ({ children }) => {
                      const id = slugifyHeading(plainText(children));
                      return <h2 id={id}>{children}</h2>;
                    },
                    h3: ({ children }) => {
                      const id = slugifyHeading(plainText(children));
                      return <h3 id={id}>{children}</h3>;
                    },
                    table: ({ children }) => (
                      <div className="overflow-x-auto my-6">
                        <table>{children}</table>
                      </div>
                    ),
                  }}
                >
                  {markdownBody}
                </Markdown>
              </div>
            )}
          </div>

          <aside className="hidden lg:block lg:col-span-4 sticky top-24 space-y-6">
            {toc.length > 0 && (
              <div className="rounded-2xl bg-[#F5F5F7] p-6 space-y-4">
                <div className="text-[12.5px] font-semibold text-[#1D1D1F]">本文目录</div>
                <nav
                  aria-label="本文章节索引"
                  className="space-y-2 text-[13px] max-h-[54vh] overflow-y-auto pr-1"
                >
                  {toc.map((h) => {
                    const active = activeHeading === h.id;
                    return (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        className={`block no-underline transition-colors leading-snug ${
                          h.level === 3 ? 'pl-3.5 text-[12.5px]' : ''
                        } ${
                          active
                            ? 'text-[#1F4E5F] font-semibold'
                            : 'text-[#515154] hover:text-[#1D1D1F]'
                        }`}
                      >
                        {h.text}
                      </a>
                    );
                  })}
                </nav>
              </div>
            )}

            <div className="rounded-2xl bg-[#F5F5F7] p-6 space-y-3.5">
              <div className="text-[12px] font-semibold text-[#1F4E5F]">
                出自{parentIssue.issueCode}
              </div>
              <div className="font-editorial text-[20px] font-bold text-[#1D1D1F]">
                {parentIssue.title}
              </div>
              <p className="text-[13.5px] leading-[1.78] text-[#515154]">
                {noWidow(parentIssue.subtitle)}
              </p>
              <Link
                to={`/issues/${parentIssue.id}`}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1F4E5F] hover:text-[#163A47] no-underline pt-1"
              >
                <span>返回本期目录</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>

        {/* Mobile Issue Context Footer */}
        <div className="lg:hidden mt-12 rounded-2xl bg-[#F5F5F7] p-6 space-y-3">
          <div className="text-[12px] font-semibold text-[#1F4E5F]">
            出自{parentIssue.issueCode}
          </div>
          <div className="font-editorial text-[20px] font-bold text-[#1D1D1F]">
            {parentIssue.title}
          </div>
          <Link
            to={`/issues/${parentIssue.id}`}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1F4E5F] no-underline"
          >
            <span>返回本期目录</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Illustrated Sibling Articles */}
        <section className="mt-20 pt-12 border-t border-black/[0.08] space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-[24px] font-bold">
              同卷选篇 · {parentIssue.issueCode}
            </h2>
            <Link
              to={`/issues/${parentIssue.id}`}
              className="inline-flex items-center gap-1 text-[14px] font-medium text-[#1F4E5F] no-underline"
            >
              <span>返回本期封面</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {siblings.slice(0, 3).map((item) => (
              <Link
                key={item.slug}
                to={`/read/${item.slug}`}
                className="group rounded-2xl bg-[#F5F5F7] hover:bg-[#EBEBF0] transition-colors no-underline overflow-hidden flex flex-col justify-between"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#1D1D1F]">
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <div className="text-[12px] font-medium text-[#1F4E5F]">
                    {SECTION_MAP[item.section].name}
                  </div>
                  <h3 className="font-editorial text-[18px] font-bold text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.7] text-[#515154] line-clamp-2">
                    {noWidow(item.deck)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox Dialog */}
      {zoomOpen && (
        <dialog
          ref={zoomDialogRef}
          aria-label={article.image.alt}
          onClose={() => setZoomOpen(false)}
          onClick={(e) => {
            if (e.target === zoomDialogRef.current) setZoomOpen(false);
          }}
          className="fixed inset-0 m-auto max-w-[min(94vw,1120px)] max-h-[92vh] w-full bg-[#0B0C0E] text-white rounded-2xl p-0 border border-white/10 shadow-2xl backdrop:bg-black/82 backdrop:backdrop-blur-md overflow-hidden"
        >
          <div className="relative flex flex-col max-h-[92vh]">
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="关闭大图"
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/65 text-white hover:bg-black/85 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex-1 overflow-auto p-4 sm:p-8 flex items-center justify-center bg-[#0B0C0E]">
              <img
                src={article.image.src}
                alt={article.image.alt}
                className="max-h-[72vh] w-auto max-w-full object-contain rounded-lg"
              />
            </div>

            <div className="px-6 py-4 bg-[#14161A] border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-[13px]">
              <div className="space-y-0.5">
                <div className="font-editorial font-bold text-white text-[15px]">
                  {article.image.alt}
                </div>
                <div className="text-white/68">
                  {article.image.caption} · {article.image.credit}
                </div>
              </div>
              {article.image.sourceUrl && (
                <a
                  href={article.image.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#7CB7C9] hover:text-white transition-colors"
                >
                  <span>查看原始图档出处</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}
