import { Link, useParams } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  ARTICLE_MAP,
  ISSUE_MAP,
  RUBRIC_SECTIONS,
  getArticlesForIssue,
  getLatestIssue,
  getRecentIssues,
} from '../data/magazine';
import { noWidow } from '../utils/typography';

export function IssuePage() {
  const { issueId } = useParams<{ issueId?: string }>();
  const issue = (issueId && ISSUE_MAP[issueId]) || getLatestIssue();
  const issueArticles = getArticlesForIssue(issue.id);
  const coverStory = ARTICLE_MAP[issue.coverStorySlug];
  const annualEditorial = issue.newYearEditorial ? ARTICLE_MAP[issue.newYearEditorial.slug] : undefined;
  const recentIssues = getRecentIssues(4);

  const rubricGroups = RUBRIC_SECTIONS.map((sec) => ({
    section: sec,
    articles: issueArticles.filter((a) => a.section === sec.id),
  })).filter((g) => g.articles.length > 0);

  return (
    <div className="bg-white text-[#1D1D1F]">
      {/* Act 1: Full-Bleed Issue Cover Hero */}
      <section className="relative min-h-[84svh] lg:min-h-[92svh] flex items-end overflow-hidden bg-[#0B0C0E] text-white">
        <img
          src={issue.coverImage}
          alt={issue.coverAlt}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: issue.heroOverlayGradient }}
        />

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 pt-28 pb-12 sm:pb-16 space-y-10">
          {/* Top Issue Meta Row */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex flex-wrap items-center gap-3 text-[13px] font-medium text-white/88">
              <span className="font-mono-tab">{issue.issueCode}</span>
              <span className="text-white/35">/</span>
              <span>{issue.seasonLabel}</span>
            </div>

            <Link
              to="/issues"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/16 text-[13px] font-medium text-white hover:bg-white/20 transition-colors no-underline"
            >
              <span>全部往期目录</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Cover Display + Single Cover Story Spotlight */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="font-editorial text-[40px] sm:text-[58px] lg:text-[68px] font-bold leading-[1.06] tracking-[-0.03em] [text-wrap:balance]">
                {issue.title}
              </h1>
              <p className="text-[16px] sm:text-[18px] leading-[1.78] text-white/84 max-w-2xl">
                {noWidow(issue.subtitle)}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                {coverStory && (
                  <Link
                    to={`/read/${coverStory.slug}`}
                    className="press-scale inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#1D1D1F] text-[14px] font-medium hover:bg-[#F5F5F7] transition-colors no-underline"
                  >
                    <span>阅读封面故事</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
                <a
                  href="#issue-toc"
                  className="press-scale inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/12 backdrop-blur-md border border-white/22 text-white text-[14px] font-medium hover:bg-white/20 transition-colors no-underline"
                >
                  <span>本期目录</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {coverStory && (
              <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-white/18 pt-6 lg:pt-0 lg:pl-10">
                <Link
                  to={`/read/${coverStory.slug}`}
                  className="group block space-y-3 no-underline text-white"
                >
                  <div className="flex items-center justify-between text-[12px] text-[#7CB7C9] font-medium">
                    <span>封面故事</span>
                    <span className="font-mono-tab text-white/65">{coverStory.readingTime}</span>
                  </div>
                  <h2 className="font-editorial text-[22px] sm:text-[25px] font-bold leading-snug group-hover:text-[#7CB7C9] transition-colors">
                    {coverStory.title}
                  </h2>
                  <p className="text-[14px] leading-[1.75] text-white/75 line-clamp-3">
                    {noWidow(coverStory.deck)}
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-white pt-1">
                    <span>展开本篇</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Annual New Year Editorial Band (when attached to this issue) */}
      {issue.newYearEditorial && annualEditorial && (
        <section className="bg-[#102A33] text-white border-b border-white/[0.08]">
          <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-10 sm:py-12">
            <Link
              to={`/read/${annualEditorial.slug}`}
              className="group flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12 no-underline text-white"
            >
              <div className="space-y-2.5 max-w-3xl">
                <div className="text-[13px] font-medium text-[#7CB7C9]">
                  {issue.newYearEditorial.label}
                </div>
                <h2 className="font-editorial text-[26px] sm:text-[32px] font-bold leading-snug tracking-[-0.02em] text-white group-hover:text-[#A9D6E5] transition-colors">
                  {annualEditorial.title}
                </h2>
                <p className="text-[15px] sm:text-[15.5px] leading-[1.78] text-white/78">
                  {noWidow(issue.newYearEditorial.pullQuote)}
                </p>
              </div>

              <span className="press-scale inline-flex items-center gap-2 self-start lg:self-center px-6 py-3 rounded-full bg-white text-[#102A33] text-[14px] font-semibold group-hover:bg-[#F5F5F7] transition-colors shrink-0">
                <span>阅读献词</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </div>
        </section>
      )}

      {/* Act 2: Editor's Note + Illustrated Cover Story Lead Spread */}
      <section className="bg-white py-20 sm:py-24 border-b border-black/[0.06]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-1.5">
              <div className="text-[13px] font-semibold text-[#1F4E5F]">卷首语</div>
              <h2 className="font-editorial text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] leading-snug">
                {issue.title}
              </h2>
              <div className="font-mono-tab text-[13px] text-[#6E6E73]">
                {issue.issueCode} · {issue.seasonLabel}
              </div>
            </div>

            <p className="text-[16px] leading-[1.88] text-[#515154]">
              {noWidow(issue.editorsNote)}
            </p>
          </div>

          {coverStory && (
            <Link
              to={`/read/${coverStory.slug}`}
              className="lg:col-span-7 group grid grid-cols-1 sm:grid-cols-12 gap-6 items-center rounded-2xl bg-[#F5F5F7] hover:bg-[#EBEBF0]/75 p-5 sm:p-6 transition-colors no-underline"
            >
              <div className="sm:col-span-6 aspect-[16/11] rounded-xl overflow-hidden bg-[#1D1D1F]">
                <img
                  src={coverStory.image.src}
                  alt={coverStory.image.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              </div>
              <div className="sm:col-span-6 space-y-3">
                <div className="flex items-center justify-between text-[12px] text-[#1F4E5F] font-semibold">
                  <span>封面故事 · {coverStory.topic}</span>
                  <span className="font-mono-tab text-[#6E6E73] font-normal">
                    {coverStory.readingTime}
                  </span>
                </div>
                <h3 className="font-editorial text-[21px] sm:text-[23px] font-bold leading-snug text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors">
                  {coverStory.title}
                </h3>
                <p className="text-[13.5px] leading-[1.75] text-[#515154] line-clamp-3">
                  {noWidow(coverStory.deck)}
                </p>
                <span className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#1F4E5F] pt-1">
                  <span>阅读全文</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* Act 3: Illustrated Rubrics Directory (社会 / 经济 / 文化 / 生活 / 特刊) */}
      <section id="issue-toc" className="bg-white py-20 sm:py-24 scroll-mt-14">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 space-y-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-black/[0.08]">
            <div className="space-y-1.5">
              <h2 className="font-editorial text-[30px] sm:text-[38px] font-bold tracking-[-0.025em]">
                本期目录
              </h2>
              <p className="text-[15.5px] text-[#515154]">
                {noWidow('按「社会」「经济」「文化」「生活」「特刊」分栏编排，每篇均配以纪实影像或馆藏画作。')}
              </p>
            </div>
            <div className="font-mono-tab text-[13px] text-[#6E6E73]">
              {issue.issueCode} · {issue.seasonLabel}
            </div>
          </div>

          <div className="space-y-14">
            {rubricGroups.map(({ section, articles }) => (
              <div
                key={section.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pb-14 border-b border-black/[0.08] last:border-b-0 last:pb-0 items-start"
              >
                <div className="lg:col-span-3 space-y-2 lg:sticky lg:top-24">
                  <div className="flex items-baseline justify-between gap-2">
                    <Link
                      to={`/sections/${section.id}`}
                      className="font-editorial text-[26px] font-bold text-[#1D1D1F] hover:text-[#1F4E5F] transition-colors no-underline"
                    >
                      {section.name}
                    </Link>
                    <Link
                      to={`/sections/${section.id}`}
                      className="text-[13px] font-medium text-[#1F4E5F] hover:text-[#163A47] no-underline"
                    >
                      栏目归档 →
                    </Link>
                  </div>
                  <p className="text-[14px] leading-[1.78] text-[#6E6E73]">
                    {noWidow(section.desc)}
                  </p>
                </div>

                <div className="lg:col-span-9 divide-y divide-black/[0.06] border-t border-black/[0.06] lg:border-t-0">
                  {articles.map((art) => (
                    <Link
                      key={art.slug}
                      to={`/read/${art.slug}`}
                      className="group py-6 first:lg:pt-0 last:pb-0 flex flex-col sm:flex-row gap-5 sm:gap-7 items-start no-underline"
                    >
                      <div className="w-full sm:w-48 shrink-0 aspect-[16/10] rounded-xl overflow-hidden bg-[#F5F5F7]">
                        <img
                          src={art.image.src}
                          alt={art.image.alt}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                        />
                      </div>

                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                          <span className="font-medium text-[#1F4E5F]">{art.topic}</span>
                          <span className="font-mono-tab text-[#6E6E73]">{art.readingTime}</span>
                        </div>
                        <h3 className="font-editorial text-[21px] sm:text-[23px] font-bold leading-snug text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors">
                          {art.title}
                        </h3>
                        <p className="text-[14.5px] leading-[1.78] text-[#515154]">
                          {noWidow(art.deck)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Act 4: Recent Issues Bookshelf */}
      <section className="bg-[#F5F5F7] py-20 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="font-editorial text-[30px] sm:text-[36px] font-bold tracking-[-0.025em]">
                近期卷号
              </h2>
              <p className="text-[15.5px] text-[#515154]">
                按时间顺次收录近期出版的各期季刊。
              </p>
            </div>
            <Link
              to="/issues"
              className="inline-flex items-center gap-1 text-[14px] font-medium text-[#1F4E5F] hover:text-[#163A47] no-underline"
            >
              <span>全部往期目录</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {recentIssues.map((item) => {
              const current = item.id === issue.id;
              return (
                <Link
                  key={item.id}
                  to={`/issues/${item.id}`}
                  className="group block no-underline space-y-3.5"
                >
                  <div
                    className={`relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#1D1D1F] shadow-[0_14px_34px_rgba(0,0,0,0.09)] ${
                      current ? 'ring-2 ring-[#1F4E5F] ring-offset-4 ring-offset-[#F5F5F7]' : ''
                    }`}
                  >
                    <img
                      src={item.coverImage}
                      alt={`${item.issueCode} · ${item.title}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(11,12,14,0.12) 0%, rgba(11,12,14,0.22) 48%, rgba(11,12,14,0.86) 100%)',
                      }}
                    />
                    {current && (
                      <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white text-[#1D1D1F] text-[11.5px] font-semibold">
                        正在阅读
                      </span>
                    )}
                    <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                      <div className="font-mono-tab text-[11.5px] text-white/75">
                        {item.issueCode} · {item.seasonLabel}
                      </div>
                      <div className="font-editorial text-[23px] font-bold leading-tight">
                        {item.title}
                      </div>
                    </div>
                  </div>
                  <p className="text-[13.5px] leading-[1.7] text-[#515154]">
                    {noWidow(item.subtitle)}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
