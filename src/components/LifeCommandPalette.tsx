import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { ARTICLES, ISSUES, ISSUE_MAP, SECTION_MAP } from '../data/magazine';

interface LifeCommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface SearchRow {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  to: string;
}

export function LifeCommandPalette({ open, onClose }: LifeCommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const navigate = useNavigate();

  const allItems = useMemo<SearchRow[]>(() => {
    const issueRows: SearchRow[] = ISSUES.map((iss) => ({
      id: 'issue-' + iss.id,
      title: `${iss.issueCode}：${iss.title}`,
      subtitle: iss.subtitle,
      badge: iss.seasonLabel,
      to: `/issues/${iss.id}`,
    }));

    const articleRows: SearchRow[] = ARTICLES.map((art) => {
      const iss = ISSUE_MAP[art.issueId];
      const sec = SECTION_MAP[art.section];
      return {
        id: 'art-' + art.slug,
        title: art.title,
        subtitle: `${iss.issueCode} · ${art.deck}`,
        badge: sec.name,
        to: `/read/${art.slug}`,
      };
    });

    return [...issueRows, ...articleRows];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 10);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.badge.toLowerCase().includes(q),
      )
      .slice(0, 10);
  }, [allItems, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  const handleSelect = (row: SearchRow) => {
    onClose();
    navigate(row.to);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowDown' && filtered.length) {
        e.preventDefault();
        setSelectedIdx((i) => (i + 1) % filtered.length);
      } else if (e.key === 'ArrowUp' && filtered.length) {
        e.preventDefault();
        setSelectedIdx((i) => (i - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        handleSelect(filtered[selectedIdx]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="全刊检索"
      className="fixed inset-0 z-50 bg-black/35 backdrop-blur-md flex items-start justify-center pt-[11vh] px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl bg-white shadow-[0_24px_80px_rgba(0,0,0,0.22)] ring-1 ring-black/[0.08] overflow-hidden"
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-black/[0.07]">
          <Search className="w-4 h-4 text-[#6E6E73] shrink-0" aria-hidden="true" />
          <input
            autoFocus
            type="search"
            aria-label="检索《申椿生活季刊》"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜文章标题、期号、社会、经济、文化、人工智能或日常议题…"
            className="w-full bg-transparent text-[15px] text-[#1D1D1F] placeholder-[#6E6E73] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭搜索"
            className="p-1.5 rounded-full text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto divide-y divide-black/[0.05]">
          {filtered.length === 0 ? (
            <div className="py-14 text-center text-[14px] text-[#6E6E73]">
              没有找到匹配的内容
            </div>
          ) : (
            filtered.map((row, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={row.id}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={() => handleSelect(row)}
                  className={`w-full text-left px-5 py-3.5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    active ? 'bg-[#F5F5F7]' : 'bg-white hover:bg-[#FAFAFC]'
                  }`}
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="font-editorial text-[15.5px] font-bold text-[#1D1D1F] truncate">
                      {row.title}
                    </div>
                    <div className="text-[12.5px] text-[#6E6E73] truncate">
                      {row.subtitle}
                    </div>
                  </div>
                  <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-white text-[#1F4E5F] border border-black/[0.07] font-mono-tab text-[11px] font-medium">
                    {row.badge}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-5 py-2.5 bg-[#F5F5F7] border-t border-black/[0.06] flex items-center justify-between text-[11.5px] text-[#6E6E73] font-mono-tab">
          <span>↑ ↓ 选择 · Enter 打开</span>
          <span>ESC 关闭</span>
        </div>
      </div>
    </div>
  );
}
