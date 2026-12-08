import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  ISSUE_MAP,
  SECTIONS,
  SECTION_MAP,
  getArticlesForSection,
  getAvailableYears,
  type SectionId,
} from '../data/magazine';
import { noWidow } from '../utils/typography';

export function SectionPage() {
  const { sectionId } = useParams<{ sectionId: string }>();
  const [yearFilter, setYearFilter] = useState<'all' | number>('all');

  if (!sectionId || !(sectionId in SECTION_MAP)) {
    return (
      <div className="bg-white text-[#1D1D1F] pt-36 pb-28 px-6 text-center space-y-6">
        <div className="space-y-2.5">
          <h1 className="font-editorial text-[34px] font-bold">未找到这个栏目</h1>
          <p className="text-[15.5px] text-[#515154]">
            {noWidow('《申椿生活季刊》设有六个固定栏目，你可以返回当期封面或从下方选择对应栏目。')}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-xl mx-auto">
          {SECTIONS.map((sec) => (
            <Link
              key={sec.id}
              to={`/sections/${sec.id}`}
              className="px-4 py-1.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#EBEBF0] text-[13.5px] font-medium transition-colors no-underline"
            >
              {sec.name}
            </Link>
          ))}
        </div>
        <div className="pt-2">
          <Link
            to="/"
            className="press-scale inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-[13.5px] font-medium no-underline"
          >
            <span>返回当期封面</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  const resolvedSection = sectionId as SectionId;
  const meta = SECTION_MAP[resolvedSection];
  const years = getAvailableYears();

  const articles = getArticlesForSection(resolvedSection).filter((art) => {
    if (yearFilter === 'all') return true;
    const parent = ISSUE_MAP[art.issueId];
    return parent?.year === yearFilter;
  });

  return (
    <div className="bg-white text-[#1D1D1F] pt-24 pb-24">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 space-y-12">
        {/* Header & Section Switcher */}
        <header className="space-y-6 pb-8 border-b border-black/[0.08]">
          <div className="flex flex-wrap gap-2">
            {SECTIONS.map((sec) => {
              const active = sec.id === resolvedSection;
              return (
                <Link
                  key={sec.id}
                  to={`/sections/${sec.id}`}
                  className={`px-4 py-1.5 rounded-full text-[13.5px] font-medium transition-colors no-underline ${
                    active
                      ? 'bg-[#1D1D1F] text-white'
                      : 'bg-[#F5F5F7] text-[#515154] hover:text-[#1D1D1F]'
                  }`}
                >
                  {sec.name}
                </Link>
              );
            })}
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <h1 className="font-editorial text-[36px] sm:text-[48px] font-bold leading-[1.12] tracking-[-0.025em]">
                {meta.name}
              </h1>
              <p className="text-[16px] leading-[1.82] text-[#515154]">{noWidow(meta.desc)}</p>
            </div>

            {years.length > 0 && (
              <div className="inline-flex items-center p-1 rounded-full bg-[#F5F5F7] w-fit">
                <button
                  type="button"
                  onClick={() => setYearFilter('all')}
                  className={`px-3.5 py-1 rounded-full text-[13px] font-medium cursor-pointer transition-colors ${
                    yearFilter === 'all'
                      ? 'bg-white text-[#1D1D1F] shadow-xs'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  全部年份
                </button>
                {years.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setYearFilter(yr)}
                    className={`px-3.5 py-1 rounded-full font-mono-tab text-[13px] font-medium cursor-pointer transition-colors ${
                      yearFilter === yr
                        ? 'bg-white text-[#1D1D1F] shadow-xs'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        <div className="divide-y divide-black/[0.08] border-t border-b border-black/[0.08]">
          {articles.map((art) => {
            const parentIssue = ISSUE_MAP[art.issueId];
            return (
              <Link
                key={art.slug}
                to={`/read/${art.slug}`}
                className="group py-7 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7 items-center hover:bg-[#F5F5F7]/65 px-4 -mx-4 rounded-xl transition-colors no-underline"
              >
                <div className="md:col-span-3 aspect-[16/10] rounded-xl overflow-hidden bg-[#F5F5F7]">
                  <img
                    src={art.image.src}
                    alt={art.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </div>

                <div className="md:col-span-8 space-y-2">
                  <div className="flex flex-wrap items-center gap-3 text-[12.5px]">
                    <span className="font-mono-tab font-medium text-[#1F4E5F]">
                      {parentIssue.issueCode} · {parentIssue.seasonLabel}
                    </span>
                    <span className="text-black/25">/</span>
                    <span className="font-medium text-[#515154]">{art.topic}</span>
                    <span className="text-black/25">/</span>
                    <span className="font-mono-tab text-[#6E6E73]">{art.readingTime}</span>
                  </div>
                  <h2 className="font-editorial text-[22px] sm:text-[24px] font-bold text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors leading-snug">
                    {art.title}
                  </h2>
                  <p className="text-[14.5px] leading-[1.78] text-[#515154]">{noWidow(art.deck)}</p>
                </div>

                <div className="hidden md:flex md:col-span-1 justify-end text-[#6E6E73] group-hover:text-[#1F4E5F]">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
