import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  ARTICLE_MAP,
  RUBRIC_SECTIONS,
  getArticlesForIssue,
  getIssuesGroupedByYear,
} from '../data/magazine';
import { noWidow } from '../utils/typography';

export function IssuesArchivePage() {
  const yearGroups = getIssuesGroupedByYear();

  return (
    <div className="bg-white text-[#1D1D1F] pt-24 pb-24">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 space-y-16">
        <header className="max-w-3xl space-y-4 pb-10 border-b border-black/[0.08]">
          <div className="font-display-en text-[18px] italic text-[#1F4E5F]">
            Sencium Life Quarterly · Archive
          </div>
          <h1 className="font-editorial text-[36px] sm:text-[50px] font-bold leading-[1.12] tracking-[-0.025em]">
            往期目录
          </h1>
          <p className="text-[16.5px] leading-[1.82] text-[#515154]">
            {noWidow('按出版年份与连续总期号整理的历期季刊合订目录，点进任一期封面可浏览当卷完整篇目。')}
          </p>
        </header>

        <div className="space-y-20">
          {yearGroups.map((group) => (
            <section key={group.year} className="space-y-12">
              <div className="flex items-baseline justify-between border-b border-black/[0.10] pb-3">
                <h2 className="font-editorial text-[28px] sm:text-[32px] font-bold tracking-[-0.02em]">
                  {group.year} 年
                </h2>
                <span className="font-mono-tab text-[13px] text-[#6E6E73]">
                  共 {group.issues.length} 期
                </span>
              </div>

              <div className="space-y-16">
                {group.issues.map((issue) => {
                  const coverStory = ARTICLE_MAP[issue.coverStorySlug];
                  const issueArticles = getArticlesForIssue(issue.id);

                  return (
                    <article
                      key={issue.id}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-14 border-b border-black/[0.08] last:border-b-0 items-start"
                    >
                      <div className="lg:col-span-4">
                        <Link
                          to={`/issues/${issue.id}`}
                          className="group relative block aspect-[3/4] rounded-2xl overflow-hidden bg-[#1D1D1F] shadow-[0_16px_40px_rgba(0,0,0,0.09)] no-underline"
                        >
                          <img
                            src={issue.coverImage}
                            alt={`${issue.issueCode} · ${issue.title}`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                          />
                          <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                              background:
                                'linear-gradient(180deg, rgba(11,12,14,0.10) 0%, rgba(11,12,14,0.22) 48%, rgba(11,12,14,0.86) 100%)',
                            }}
                          />
                          <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                            <div className="font-mono-tab text-[12px] text-white/75">
                              {issue.issueCode} · {issue.seasonLabel}
                            </div>
                            <h3 className="font-editorial text-[26px] font-bold leading-tight">
                              {issue.title}
                            </h3>
                          </div>
                        </Link>
                      </div>

                      <div className="lg:col-span-8 space-y-7">
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3 text-[13px]">
                              <span className="font-semibold text-[#1F4E5F]">{issue.issueCode}</span>
                              <span className="font-mono-tab text-[#6E6E73]">{issue.seasonLabel}</span>
                            </div>
                            <Link
                              to={`/issues/${issue.id}`}
                              className="press-scale inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-[13px] font-medium hover:bg-[#333336] transition-colors no-underline"
                            >
                              <span>进入本期封面</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                          <p className="text-[15.5px] leading-[1.85] text-[#515154]">
                            {noWidow(issue.editorsNote)}
                          </p>
                        </div>

                        {coverStory && (
                          <Link
                            to={`/read/${coverStory.slug}`}
                            className="group block py-4 border-t border-b border-black/[0.08] no-underline"
                          >
                            <div className="text-[12px] font-medium text-[#1F4E5F] mb-1">
                              封面故事
                            </div>
                            <div className="flex items-baseline justify-between gap-4">
                              <span className="font-editorial text-[20px] font-bold text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors">
                                {coverStory.title}
                              </span>
                              <span className="font-mono-tab text-[12px] text-[#6E6E73] shrink-0">
                                {coverStory.readingTime}
                              </span>
                            </div>
                          </Link>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                          {RUBRIC_SECTIONS.map((sec) => {
                            const items = issueArticles.filter((a) => a.section === sec.id);
                            if (!items.length) return null;
                            return (
                              <div key={sec.id} className="space-y-2">
                                <div className="text-[12px] font-semibold text-[#6E6E73]">
                                  {sec.name}
                                </div>
                                <ul className="space-y-1.5">
                                  {items.map((art) => (
                                    <li key={art.slug}>
                                      <Link
                                        to={`/read/${art.slug}`}
                                        className="font-editorial text-[15px] font-medium text-[#1D1D1F] hover:text-[#1F4E5F] transition-colors no-underline leading-snug block"
                                      >
                                        {art.title}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
