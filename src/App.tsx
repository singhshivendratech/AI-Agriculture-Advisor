import React, { useEffect, useState } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom';
import { BookOpen, History, ShieldCheck, Sprout, User } from 'lucide-react';
import type { FarmInput, Language } from './types/agriculture';
import { UI_TEXT } from './data/translations';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AdvisorPage } from './pages/AdvisorPage';
import { HistoryPage } from './pages/HistoryPage';
import { CropGuidePage } from './pages/CropGuidePage';
import { KvkHelpPage } from './pages/KvkHelpPage';
import { AccountPage } from './pages/AccountPage';

function AppShell() {
  const { user, profile, authReady, signingIn, signIn } = useAuth();
  const [language, setLanguage] = useState<Language>('en');
  const [prefillInput, setPrefillInput] = useState<Partial<FarmInput> | null>(null);

  useEffect(() => {
    if (profile?.preferredLanguage) {
      setLanguage(profile.preferredLanguage);
    }
  }, [profile?.preferredLanguage]);

  const t = UI_TEXT[language];
  const firstName = (profile?.displayName || user?.displayName || '').split(' ')[0];

  const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap shrink-0 transition-colors underline-offset-4 ${
      isActive
        ? 'text-[#156d3f] font-semibold underline'
        : 'text-[#4a5d50] hover:text-[#132219] hover:underline'
    }`;

  const mobileTabClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center justify-center min-h-[44px] py-1 text-[11px] font-medium transition-colors ${
      isActive ? 'text-[#156d3f] font-semibold' : 'text-[#4a5d50]'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f8f5] text-[#132219]">
      {/* Top Bar Contract: strictly 3 zones separated by gap-8 */}
      <header className="bg-white border-b border-[#dce5dd]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="text-lg font-bold tracking-tight text-[#132219] whitespace-nowrap shrink-0"
          >
            {t.brandName}
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            <NavLink to="/" end className={desktopLinkClass}>
              {t.navAdvisor}
            </NavLink>
            <NavLink to="/history" className={desktopLinkClass}>
              {t.navHistory}
            </NavLink>
            <NavLink to="/guide" className={desktopLinkClass}>
              {t.navGuide}
            </NavLink>
            <NavLink to="/kvk" className={desktopLinkClass}>
              {t.navKvk}
            </NavLink>
          </nav>

          <div className="shrink-0">
            {!authReady ? (
              <div className="h-10 w-24 rounded-xl bg-[#eef3ee] animate-pulse" />
            ) : user ? (
              <Link
                to="/account"
                className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#132219] bg-[#eef4ef] hover:bg-[#e1ebe3] border border-[#cdd9cf] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <User className="w-4 h-4 text-[#156d3f]" aria-hidden="true" />
                <span className="max-w-[120px] truncate">{firstName || t.accountBtn}</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => void signIn()}
                disabled={signingIn}
                className="min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#132219] hover:bg-[#233d2d] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                {t.signInBtn}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 md:pb-8">
        <Routes>
          <Route
            path="/"
            element={
              <AdvisorPage
                language={language}
                onLanguageChange={setLanguage}
                t={t}
                prefillInput={prefillInput}
                onClearPrefill={() => setPrefillInput(null)}
              />
            }
          />
          <Route path="/history" element={<HistoryPage language={language} t={t} />} />
          <Route
            path="/guide"
            element={
              <CropGuidePage
                language={language}
                t={t}
                onUseInAdvisor={(prefill) => setPrefillInput(prefill)}
              />
            }
          />
          <Route path="/kvk" element={<KvkHelpPage language={language} t={t} />} />
          <Route
            path="/account"
            element={
              <AccountPage language={language} onLanguageChange={setLanguage} t={t} />
            }
          />
        </Routes>
      </main>

      <footer className="border-t border-[#dce5dd] bg-white py-5 px-4 sm:px-6 lg:px-8 mb-14 md:mb-0">
        <div className="max-w-7xl mx-auto text-xs sm:text-sm text-[#4a5d50]">{t.footerNote}</div>
      </footer>

      {/* Mobile Bottom Navigation Bar (56px height, <15% viewport cap) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-[#dce5dd] grid grid-cols-5 items-center no-print"
      >
        <NavLink to="/" end className={mobileTabClass}>
          <Sprout className="w-5 h-5" aria-hidden="true" />
          <span className="truncate max-w-[68px]">{t.navAdvisor}</span>
        </NavLink>
        <NavLink to="/history" className={mobileTabClass}>
          <History className="w-5 h-5" aria-hidden="true" />
          <span className="truncate max-w-[68px]">{t.navHistory}</span>
        </NavLink>
        <NavLink to="/guide" className={mobileTabClass}>
          <BookOpen className="w-5 h-5" aria-hidden="true" />
          <span className="truncate max-w-[68px]">{t.navGuide}</span>
        </NavLink>
        <NavLink to="/kvk" className={mobileTabClass}>
          <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          <span className="truncate max-w-[68px]">{t.navKvk}</span>
        </NavLink>
        <NavLink to="/account" className={mobileTabClass}>
          <User className="w-5 h-5" aria-hidden="true" />
          <span className="truncate max-w-[68px]">{user ? t.accountBtn : t.signInBtn}</span>
        </NavLink>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}
