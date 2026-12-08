import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { SECTIONS, getIssuesGroupedByYear } from '../data/magazine';
import { SenciumMark } from './SenciumMark';

interface MagazineHeaderProps {
  onOpenSearch: () => void;
}

export function MagazineHeader({ onOpenSearch }: MagazineHeaderProps) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [issuesOpen, setIssuesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const hasDarkHero = pathname === '/' || pathname.startsWith('/issues/');
  const yearGroups = getIssuesGroupedByYear();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setIssuesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!issuesOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIssuesOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIssuesOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [issuesOpen]);

  const overHero = hasDarkHero && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        overHero
          ? 'bg-gradient-to-b from-black/58 via-black/28 to-transparent text-white border-b border-white/10'
          : 'bg-white/90 backdrop-blur-xl backdrop-saturate-150 text-[#1D1D1F] border-b border-black/[0.07]'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        {/* Left: Masthead + 6 Content Rubrics ONLY */}
        <div className="flex items-center gap-6 lg:gap-8">
          <Link
            to="/"
            className={`inline-flex items-center gap-2 shrink-0 no-underline transition-colors ${
              overHero ? 'text-white' : 'text-[#1D1D1F]'
            }`}
          >
            <SenciumMark className="h-6 w-6 shrink-0" />
            <span className="font-editorial text-[17.5px] font-bold tracking-[-0.02em] whitespace-nowrap">
              申椿生活季刊
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="杂志栏目">
            {SECTIONS.map((sec) => {
              const target = `/sections/${sec.id}`;
              const active = pathname === target;
              return (
                <Link
                  key={sec.id}
                  to={target}
                  className={`px-3 py-1.5 rounded-full text-[13.5px] font-medium transition-colors no-underline ${
                    active
                      ? overHero
                        ? 'bg-white/20 text-white'
                        : 'bg-[#1D1D1F] text-white'
                      : overHero
                      ? 'text-white/84 hover:text-white hover:bg-white/10'
                      : 'text-[#515154] hover:text-[#1D1D1F] hover:bg-[#F5F5F7]'
                  }`}
                >
                  {sec.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Separate Issue Archive Selector + Search + Main Site */}
        <div className="flex items-center gap-2">
          {/* Separated Issues Archive Popover */}
          <div ref={dropdownRef} className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setIssuesOpen((v) => !v)}
              aria-expanded={issuesOpen}
              aria-haspopup="true"
              className={`press-scale inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                pathname === '/issues' || pathname.startsWith('/issues/')
                  ? overHero
                    ? 'bg-white/20 text-white'
                    : 'bg-[#F5F5F7] text-[#1D1D1F]'
                  : overHero
                  ? 'text-white/85 hover:text-white hover:bg-white/10'
                  : 'text-[#515154] hover:text-[#1D1D1F] hover:bg-[#F5F5F7]'
              }`}
            >
              <span>往期目录</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  issuesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {issuesOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white text-[#1D1D1F] shadow-[0_24px_64px_rgba(0,0,0,0.16)] ring-1 ring-black/[0.08] overflow-hidden z-50">
                <div className="max-h-[68vh] overflow-y-auto p-4 space-y-4">
                  {yearGroups.map((group) => (
                    <div key={group.year} className="space-y-1.5">
                      <div className="px-2 font-mono-tab text-[11.5px] font-medium text-[#6E6E73]">
                        {group.year} 年
                      </div>
                      <div className="space-y-1">
                        {group.issues.map((iss) => {
                          const current =
                            pathname === `/issues/${iss.id}` ||
                            (pathname === '/' && iss === yearGroups[0].issues[0]);
                          return (
                            <Link
                              key={iss.id}
                              to={`/issues/${iss.id}`}
                              onClick={() => setIssuesOpen(false)}
                              className={`block px-3 py-2.5 rounded-xl no-underline transition-colors ${
                                current
                                  ? 'bg-[#F5F5F7] text-[#1F4E5F]'
                                  : 'hover:bg-[#F5F5F7] text-[#1D1D1F]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 text-[12px] font-mono-tab text-[#6E6E73]">
                                <span>{iss.issueCode}</span>
                                <span>{iss.seasonLabel}</span>
                              </div>
                              <div className="font-editorial text-[15.5px] font-bold mt-0.5">
                                {iss.title}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-black/[0.07] bg-[#F5F5F7] px-4 py-2.5">
                  <Link
                    to="/issues"
                    onClick={() => setIssuesOpen(false)}
                    className="block text-[13px] font-medium text-[#1F4E5F] hover:text-[#163A47] no-underline text-center"
                  >
                    查看全部往期归档 →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="全刊搜索"
            title="全刊搜索 (⌘K / Ctrl+K)"
            className={`press-scale inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
              overHero
                ? 'bg-white/14 text-white hover:bg-white/22'
                : 'bg-[#F5F5F7] text-[#515154] hover:text-[#1D1D1F] hover:bg-[#EBEBF0]'
            }`}
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">检索</span>
            <kbd
              className={`hidden md:inline font-mono-tab text-[11px] px-1.5 py-0.5 rounded ${
                overHero ? 'bg-white/12 text-white/85' : 'bg-white text-[#6E6E73]'
              }`}
            >
              ⌘K
            </kbd>
          </button>

          <Link
            to="/about"
            className={`hidden xl:inline-flex items-center px-2.5 py-1.5 rounded-full text-[13px] font-medium transition-colors no-underline ${
              pathname === '/about'
                ? overHero
                  ? 'bg-white/20 text-white'
                  : 'bg-[#F5F5F7] text-[#1D1D1F]'
                : overHero
                ? 'text-white/85 hover:text-white'
                : 'text-[#515154] hover:text-[#1D1D1F]'
            }`}
          >
            关于本刊
          </Link>

          <a
            href="https://sencium.org/"
            className={`hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[13px] font-medium transition-colors no-underline ${
              overHero
                ? 'text-white/85 hover:text-white'
                : 'text-[#515154] hover:text-[#1D1D1F]'
            }`}
          >
            <span>申椿主站</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-full cursor-pointer press-scale ${
              overHero ? 'bg-white/15 text-white' : 'bg-[#F5F5F7] text-[#1D1D1F]'
            }`}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer: Two Distinct Groups */}
      {mobileOpen && (
        <div className="lg:hidden bg-white text-[#1D1D1F] border-t border-black/[0.06] px-5 py-5 space-y-5 shadow-lg">
          <div className="space-y-2">
            <div className="text-[11.5px] font-medium text-[#6E6E73]">杂志栏目</div>
            <div className="grid grid-cols-3 gap-2">
              {SECTIONS.map((sec) => (
                <Link
                  key={sec.id}
                  to={`/sections/${sec.id}`}
                  className="py-2 px-3 rounded-lg bg-[#F5F5F7] text-[13.5px] font-medium text-center no-underline text-[#1D1D1F]"
                >
                  {sec.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between text-[13.5px]">
            <div className="flex items-center gap-4">
              <Link to="/issues" className="font-medium text-[#1F4E5F] no-underline">
                往期目录 →
              </Link>
              <Link to="/about" className="text-[#515154] hover:text-[#1D1D1F] no-underline">
                关于本刊
              </Link>
            </div>
            <a
              href="https://sencium.org/"
              className="inline-flex items-center gap-1 text-[#515154] no-underline"
            >
              <span>申椿主站</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
