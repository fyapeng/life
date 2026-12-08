import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MagazineHeader } from './components/MagazineHeader';
import { MagazineFooter } from './components/MagazineFooter';
import { LifeCommandPalette } from './components/LifeCommandPalette';
import { IssuePage } from './pages/IssuePage';
import { IssuesArchivePage } from './pages/IssuesArchivePage';
import { SectionPage } from './pages/SectionPage';
import { ArticlePage } from './pages/ArticlePage';
import { AboutPage } from './pages/AboutPage';
import {
  ARTICLE_MAP,
  ISSUE_MAP,
  SECTION_MAP,
  getLatestIssue,
  type SectionId,
} from './data/magazine';

function DocumentMetaSync() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (pathname === '/') {
      const latest = getLatestIssue();
      document.title = `申椿生活季刊 · ${latest.issueCode}：${latest.title}`;
      return;
    }
    if (pathname === '/issues') {
      document.title = '往期目录 · 申椿生活季刊';
      return;
    }
    if (pathname === '/about') {
      document.title = '关于本刊 · 申椿生活季刊';
      return;
    }
    const issueMatch = pathname.match(/^\/issues\/([^/]+)$/);
    if (issueMatch && issueMatch[1] in ISSUE_MAP) {
      const iss = ISSUE_MAP[issueMatch[1]];
      document.title = `${iss.issueCode}：${iss.title} · 申椿生活季刊`;
      return;
    }
    const secMatch = pathname.match(/^\/sections\/([^/]+)$/);
    if (secMatch) {
      if (secMatch[1] in SECTION_MAP) {
        const sec = SECTION_MAP[secMatch[1] as SectionId];
        document.title = `${sec.name} · 申椿生活季刊`;
      } else {
        document.title = '未找到栏目 · 申椿生活季刊';
      }
      return;
    }
    const readMatch = pathname.match(/^\/read\/([^/]+)$/);
    if (readMatch && readMatch[1] in ARTICLE_MAP) {
      const art = ARTICLE_MAP[readMatch[1]];
      document.title = `${art.title} · 申椿生活季刊`;
      return;
    }
    document.title = '申椿生活季刊 · Sencium Life Quarterly';
  }, [pathname]);

  return null;
}

export function App() {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <BrowserRouter>
      <DocumentMetaSync />
      <div className="min-h-screen flex flex-col bg-white text-[#1D1D1F]">
        <MagazineHeader onOpenSearch={() => setSearchOpen(true)} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<IssuePage />} />
            <Route path="/issues" element={<IssuesArchivePage />} />
            <Route path="/issues/:issueId" element={<IssuePage />} />
            <Route path="/sections/life" element={<Navigate to="/sections/living" replace />} />
            <Route path="/sections/:sectionId" element={<SectionPage />} />
            <Route path="/read/:slug" element={<ArticlePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <MagazineFooter />
        <LifeCommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      </div>
    </BrowserRouter>
  );
}

export default App;
