import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Copy, Mail, Rss } from 'lucide-react';
import { noWidow } from '../utils/typography';

const EDITORIAL_EMAIL = 'editorial@sencium.org';
const LIFE_RSS_URL = 'https://life.sencium.org/rss.xml';

const EDITORIAL_BELIEFS = [
  {
    title: '讲清机制',
    desc: '不靠情绪代替分析。面对政策转向、技术冲击与物价起伏，耐着性子把制度来路、利益分配与事实证据摊开讲透。',
  },
  {
    title: '看见具体',
    desc: '宏大变局最终都会落回一张家庭账单、一份最初的工作、一间安身的屋子与病床前的夜班。我们关心数字背后的具体处境。',
  },
  {
    title: '留出时差',
    desc: '在信息按秒刷新的年代选择按季出刊，是为了等一时的喧嚣凉下来，把篇幅留给过半年、过几年再翻开依然站得住的长文。',
  },
  {
    title: '清醒温和',
    desc: '看清现实的约束，不是为了滑向冷漠或犬儒；不替读者下武断的生活宣判，在复杂的世界里守住平实的常识与善意。',
  },
];

export function AboutPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedRss, setCopiedRss] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EDITORIAL_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  const handleCopyRss = async () => {
    try {
      await navigator.clipboard.writeText(LIFE_RSS_URL);
      setCopiedRss(true);
      window.setTimeout(() => setCopiedRss(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  return (
    <div className="bg-white text-[#1D1D1F] pt-28 pb-24">
      <div className="max-w-[960px] mx-auto px-6 sm:px-10 space-y-16">
        {/* Header & Mission */}
        <header className="space-y-6 pb-10 border-b border-black/[0.08]">
          <div className="text-[13.5px] font-semibold text-[#1F4E5F]">
            关于《申椿生活季刊》
          </div>
          <h1 className="font-editorial text-[36px] sm:text-[48px] font-bold leading-[1.14] tracking-[-0.025em]">
            在这里，好好生活。
          </h1>
          <div className="space-y-4 text-[16.5px] sm:text-[17.5px] leading-[1.88] text-[#515154] max-w-2xl">
            <p>
              {noWidow(
                '在即时资讯按秒刷新的年代，我们每天都被推着看遍远方的风浪，却常常来不及看清那些变化怎样一步步走进自己的日常。',
              )}
            </p>
            <p>
              {noWidow(
                '《申椿生活季刊》是一本按春、夏、秋、冬出版的深度读物。我们试着用平实而耐心的长文，把制度、技术、经济与普通人的衣食住行连接起来，陪认真生活的人把世界看明白，把眼前的日子过踏实。',
              )}
            </p>
          </div>
          <div className="pt-1">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#1F4E5F] hover:text-[#163A47] no-underline"
            >
              <span>翻阅当期季刊</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </header>

        {/* Section 1: Editorial Beliefs */}
        <section className="space-y-8">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-[-0.02em]">
            办刊理念
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {EDITORIAL_BELIEFS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#F5F5F7] p-6 sm:p-7 space-y-2.5"
              >
                <h3 className="font-editorial text-[20px] font-bold text-[#1D1D1F]">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.82] text-[#515154]">{noWidow(item.desc)}</p>
              </div>
            ))}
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
                {noWidow(
                  '欢迎向编辑部来信讨论文章观点、指正事实细节，或提供值得深入追问的公共选题与一线生活线索；若有投稿或专题合作意向，亦可通过此邮箱联系。',
                )}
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
                onClick={handleCopyEmail}
                className="press-scale inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#1D1D1F] hover:bg-[#EBEBF0] ring-1 ring-black/[0.08] text-[14px] font-medium transition-colors cursor-pointer"
              >
                {copiedEmail ? (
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
        </section>

        {/* Section 3: RSS Subscription */}
        <section id="rss" className="scroll-mt-24 space-y-6">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-[-0.02em]">
            RSS 订阅
          </h2>

          <div className="rounded-2xl bg-[#F5F5F7] p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <div className="font-mono-tab text-[17px] sm:text-[19px] font-semibold text-[#1D1D1F] break-all select-all">
                {LIFE_RSS_URL}
              </div>
              <p className="text-[15px] leading-[1.85] text-[#515154] max-w-2xl">
                {noWidow('在任意 RSS 阅读器中添加此地址，即可接收每期新文章的导语摘要、栏目信息与原文链接。')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyRss}
                className="press-scale inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1F4E5F] text-white hover:bg-[#163A47] text-[14px] font-medium transition-colors cursor-pointer"
              >
                {copiedRss ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>已复制订阅地址</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>复制订阅地址</span>
                  </>
                )}
              </button>

              <a
                href="/rss.xml"
                target="_blank"
                rel="noreferrer"
                className="press-scale inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#1D1D1F] hover:bg-[#EBEBF0] ring-1 ring-black/[0.08] text-[14px] font-medium transition-colors no-underline"
              >
                <Rss className="w-4 h-4 text-[#1F4E5F]" aria-hidden="true" />
                <span>查看 RSS 源</span>
              </a>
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
