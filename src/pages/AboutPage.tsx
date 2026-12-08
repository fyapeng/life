import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { SECTIONS } from '../data/magazine';

const EDITORIAL_EMAIL = 'editorial@sencium.org';

export function AboutPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EDITORIAL_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  return (
    <div className="bg-white text-[#1D1D1F] pt-28 pb-24">
      <div className="max-w-[960px] mx-auto px-6 sm:px-10 space-y-16">
        {/* Header */}
        <header className="space-y-5 pb-10 border-b border-black/[0.08]">
          <h1 className="font-editorial text-[34px] sm:text-[46px] font-bold leading-[1.14] tracking-[-0.025em]">
            关于《申椿生活季刊》
          </h1>
          <p className="text-[16.5px] sm:text-[17.5px] leading-[1.88] text-[#515154] max-w-2xl">
            《申椿生活季刊》按春、夏、秋、冬四季编印，在喧嚣的即时资讯之外，以清醒的机制分析与温和的生活写作，记录科技、社会、经济与普通人的日常。
          </p>
        </header>

        {/* Section 1: Rubrics & Editorial Format */}
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-[-0.02em]">
              栏目与体例
            </h2>
            <p className="text-[15px] leading-[1.82] text-[#515154] max-w-2xl">
              每期围绕一组年度观察设「封面故事」，并设「社会」「经济」「文化」「生活」「特刊」五个常设栏目，采用连续总期号与按年份归档机制，方便随时检索与跨年重读。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {SECTIONS.map((sec) => (
              <Link
                key={sec.id}
                to={`/sections/${sec.id}`}
                className="group rounded-2xl bg-[#F5F5F7] hover:bg-[#EBEBF0] p-6 space-y-2 transition-colors no-underline"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial text-[20px] font-bold text-[#1D1D1F] group-hover:text-[#1F4E5F] transition-colors">
                    {sec.name}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1F4E5F] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-[14px] leading-[1.75] text-[#515154]">{sec.desc}</p>
              </Link>
            ))}
          </div>

          <div className="pt-1">
            <Link
              to="/issues"
              className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#1F4E5F] hover:text-[#163A47] no-underline"
            >
              <span>浏览全部往期目录</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Section 2: Contact Editorial Office */}
        <section id="contact" className="scroll-mt-24 space-y-6">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-[-0.02em]">
            联系编辑部
          </h2>

          <div className="rounded-2xl bg-[#F5F5F7] p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <div className="font-mono-tab text-[19px] sm:text-[22px] font-semibold text-[#1D1D1F] select-all">
                {EDITORIAL_EMAIL}
              </div>
              <p className="text-[15px] leading-[1.85] text-[#515154] max-w-2xl">
                欢迎向编辑部来信讨论文章观点、指正事实细节，或提供值得深入追问的公共选题与一线生活线索；若有投稿或专题合作意向，亦可通过此邮箱联系。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${EDITORIAL_EMAIL}`}
                className="press-scale inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1F4E5F] text-white hover:bg-[#163A47] text-[14px] font-medium transition-colors no-underline"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>写信给编辑部</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="press-scale inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#1D1D1F] hover:bg-[#EBEBF0] ring-1 ring-black/[0.08] text-[14px] font-medium transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#1F4E5F]" aria-hidden="true" />
                    <span>已复制</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#515154]" aria-hidden="true" />
                    <span>复制邮箱</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="pt-2">
            <a
              href="https://sencium.org/about"
              className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#1F4E5F] hover:text-[#163A47] no-underline"
            >
              <span>了解申椿主站与全部项目</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
