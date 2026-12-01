import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, LogIn, Search, Trash2 } from 'lucide-react';
import type { Language, SavedConsultation } from '../types/agriculture';
import type { Translations } from '../data/translations';
import { useAuth } from '../contexts/AuthContext';
import {
  deleteConsultation,
  subscribeToUserConsultations,
  updateConsultationChecklist,
} from '../lib/consultations';
import { AdvisoryOutput } from '../components/AdvisoryOutput';

interface HistoryPageProps {
  language: Language;
  t: Translations;
}

export function HistoryPage({ language, t }: HistoryPageProps) {
  const { user, authReady, signIn, signingIn, authError } = useAuth();
  const [items, setItems] = useState<SavedConsultation[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (!authReady || !user) {
      setItems([]);
      return;
    }
    setLoadingList(true);
    setListError(null);
    const unsub = subscribeToUserConsultations(
      user.uid,
      (data) => {
        setItems(data);
        setLoadingList(false);
        if (data.length > 0 && !expandedId) {
          setExpandedId(data[0].id);
        }
      },
      (err) => {
        console.error('History fetch error:', err);
        setListError(
          language === 'hi'
            ? 'सहेजी गई सलाह लोड करने में समस्या आई।'
            : 'Could not load saved consultations.'
        );
        setLoadingList(false);
      }
    );

    return () => unsub();
  }, [authReady, user, language]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const hay = [
        item.stateRegion,
        item.crop,
        item.season,
        item.soilType,
        item.problemOrQuestion,
        item.advisory.summaryLine,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [items, search]);

  if (!authReady) {
    return (
      <div className="bg-white border border-[#dce5dd] rounded-2xl p-6 space-y-3 animate-pulse">
        <div className="h-6 w-48 bg-[#e4ece5] rounded" />
        <div className="h-4 w-72 bg-[#eef3ee] rounded" />
      </div>
    );
  }

  if (!user) {
    return (
      <section className="bg-white border border-[#dce5dd] rounded-2xl p-6 sm:p-10 max-w-2xl mx-auto text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#132219]">{t.historyTitle}</h1>
        <p className="text-sm sm:text-base text-[#4a5d50] leading-relaxed">
          {t.historySignInPrompt}
        </p>
        {authError && (
          <p className="text-sm text-[#b91c1c] bg-[#fef2f2] border border-[#fecaca] rounded-xl p-3">
            {authError}
          </p>
        )}
        <div className="pt-2">
          <button
            type="button"
            onClick={() => void signIn()}
            disabled={signingIn}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#156d3f] hover:bg-[#115833] text-white font-semibold text-sm sm:text-base transition-colors"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            <span>{t.signInBtn} (Google)</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#132219]">{t.historyTitle}</h1>
          <p className="mt-1 text-sm text-[#4a5d50]">{t.historySubtitle}</p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="w-4 h-4 text-[#5a6d60] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.historySearchPlaceholder}
            className="w-full min-h-[44px] pl-10 pr-3.5 py-2 text-sm bg-white border border-[#cdd9cf] rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#156d3f]"
          />
        </div>
      </div>

      {listError && (
        <div className="p-4 rounded-xl bg-[#fef2f2] border border-[#fecaca] text-sm text-[#991b1b]">
          {listError}
        </div>
      )}

      {loadingList ? (
        <div className="space-y-3 animate-pulse">
          {[1, 2].map((i) => (
            <div key={i} className="h-24 bg-white border border-[#dce5dd] rounded-2xl" />
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <section className="bg-white border border-[#dce5dd] rounded-2xl p-6 sm:p-10 text-center space-y-4">
          <h2 className="text-lg font-semibold text-[#132219]">{t.historyEmptyTitle}</h2>
          <p className="text-sm text-[#4a5d50] max-w-md mx-auto">{t.historyEmptyBody}</p>
          <div>
            <Link
              to="/"
              className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-xl bg-[#156d3f] hover:bg-[#115833] text-white text-sm font-semibold transition-colors"
            >
              {t.historyGoAdvisor}
            </Link>
          </div>
        </section>
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item) => {
            const isOpen = expandedId === item.id;
            const dateText = new Date(item.createdAtMs).toLocaleDateString(
              language === 'hi' ? 'hi-IN' : 'en-IN',
              { day: 'numeric', month: 'short', year: 'numeric' }
            );
            const doneCount = item.checkedSteps.filter(Boolean).length;
            const totalCount = item.advisory.nextStepsChecklist.length;

            return (
              <article
                key={item.id}
                className="bg-white border border-[#dce5dd] rounded-2xl overflow-hidden"
              >
                <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="flex-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#156d3f] rounded-lg"
                  >
                    <h2 className="text-base sm:text-lg font-semibold text-[#132219]">
                      {item.suggestCrop
                        ? language === 'hi'
                          ? 'फसल सुझाव'
                          : 'Crop Suggestion'
                        : item.crop || (language === 'hi' ? 'खेत परामर्श' : 'Farm Advisory')}
                      {item.stateRegion ? ` — ${item.stateRegion}` : ''}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#4a5d50] tabular-nums">
                      <span>{dateText}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t.seasons[item.season]?.label || item.season}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t.soils[item.soilType] || item.soilType}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {doneCount}/{totalCount} {language === 'hi' ? 'कदम पूर्ण' : 'steps done'}
                      </span>
                    </div>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => void deleteConsultation(item.id)}
                      aria-label={t.historyDelete}
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#e6c3be] text-xs font-semibold text-[#991b1b] hover:bg-[#fef2f2] transition-colors whitespace-nowrap"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.historyDelete}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : item.id)}
                      aria-label={isOpen ? 'Collapse' : 'Expand'}
                      className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg border border-[#cdd9cf] text-[#1d3225] hover:bg-[#eef4ef] transition-colors"
                    >
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="border-t border-[#e8efe9] p-4 sm:p-5 bg-[#fafcfa]">
                    <AdvisoryOutput
                      advisory={item.advisory}
                      loading={false}
                      error={null}
                      t={t}
                      onRetry={() => {}}
                      onFollowUpSubmit={() => {}}
                      checkedSteps={item.checkedSteps}
                      onToggleStep={(_idx, nextChecked) => {
                        void updateConsultationChecklist(item.id, nextChecked);
                      }}
                    />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
