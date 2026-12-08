import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SECTIONS, getRecentIssues } from '../data/magazine';
import { SenciumMark } from './SenciumMark';
import { noWidow } from '../utils/typography';

export function MagazineFooter() {
  const recentIssues = getRecentIssues(4);

  return (
    <footer className="bg-[#F5F5F7] text-[#1D1D1F] border-t border-black/[0.06]">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-black/[0.08]">
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 no-underline text-[#1D1D1F]">
              <SenciumMark className="h-7 w-7" />
              <div>
                <div className="font-editorial text-[19px] font-bold tracking-[-0.02em]">
                  申椿生活季刊
                </div>
                <div className="font-display-en text-[14px] italic text-[#6E6E73]">
                  Sencium Life Quarterly
                </div>
              </div>
            </Link>

            <div className="space-y-1.5 max-w-md">
              <p className="font-editorial text-[15.5px] font-semibold text-[#1D1D1F]">
                在这里，好好生活。
              </p>
              <p className="text-[13.5px] leading-[1.8] text-[#515154]">
                {noWidow('按季编印，记录时代机制与普通人的日常。')}
              </p>
            </div>

            <div className="text-[13.5px] text-[#515154]">
              <span>编辑部邮箱：</span>
              <a
                href="mailto:editorial@sencium.org"
                className="font-mono-tab text-[#1F4E5F] hover:text-[#163A47] no-underline"
              >
                editorial@sencium.org
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3 text-[13.5px]">
            <div className="text-[12px] font-semibold text-[#1D1D1F]">近期卷号</div>
            <ul className="space-y-2 text-[#515154]">
              {recentIssues.map((iss) => (
                <li key={iss.id}>
                  <Link
                    to={`/issues/${iss.id}`}
                    className="hover:text-[#1D1D1F] transition-colors no-underline"
                  >
                    {iss.issueCode} · {iss.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/issues"
                  className="text-[#1F4E5F] font-medium hover:text-[#163A47] transition-colors no-underline"
                >
                  全部往期目录 →
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3 text-[13.5px]">
            <div className="text-[12px] font-semibold text-[#1D1D1F]">栏目</div>
            <ul className="space-y-2 text-[#515154]">
              {SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <Link
                    to={`/sections/${sec.id}`}
                    className="hover:text-[#1D1D1F] transition-colors no-underline"
                  >
                    {sec.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3 text-[13.5px]">
            <div className="text-[12px] font-semibold text-[#1D1D1F]">关于与联动</div>
            <ul className="space-y-2 text-[#515154]">
              <li>
                <Link to="/about" className="hover:text-[#1D1D1F] transition-colors no-underline">
                  关于生活季刊
                </Link>
              </li>
              <li>
                <Link
                  to="/about#contact"
                  className="hover:text-[#1D1D1F] transition-colors no-underline"
                >
                  联系编辑部
                </Link>
              </li>
              <li>
                <a
                  href="/rss.xml"
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-tab text-[13px] hover:text-[#1D1D1F] transition-colors no-underline"
                >
                  RSS 订阅
                </a>
              </li>
              <li>
                <a
                  href="https://sencium.org/"
                  className="inline-flex items-center gap-1 hover:text-[#1D1D1F] transition-colors no-underline"
                >
                  <span>申椿主站</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-45" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://med.sencium.org/"
                  className="inline-flex items-center gap-1 hover:text-[#1D1D1F] transition-colors no-underline"
                >
                  <span>诊疗手册</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-45" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://sencium.org/projects"
                  className="inline-flex items-center gap-1 hover:text-[#1D1D1F] transition-colors no-underline"
                >
                  <span>全部项目</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-45" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://sencium.org/about"
                  className="inline-flex items-center gap-1 hover:text-[#1D1D1F] transition-colors no-underline"
                >
                  <span>关于申椿</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-45" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#6E6E73]">
          <div>© 2026 申椿生活季刊 · Sencium Life Quarterly</div>
          <div>申椿出版</div>
        </div>
      </div>
    </footer>
  );
}
