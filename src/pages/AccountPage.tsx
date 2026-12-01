import React, { useEffect, useState } from 'react';
import { Check, LogIn, LogOut, UserCheck } from 'lucide-react';
import type { Language } from '../types/agriculture';
import type { Translations } from '../data/translations';
import { useAuth } from '../contexts/AuthContext';
import { subscribeToUserConsultations } from '../lib/consultations';

interface AccountPageProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: Translations;
}

export function AccountPage({ language, onLanguageChange, t }: AccountPageProps) {
  const { user, profile, authReady, signingIn, authError, signIn, signOut, updatePreferences } =
    useAuth();

  const [defaultState, setDefaultState] = useState('');
  const [prefLang, setPrefLang] = useState<Language>(language);
  const [savingPrefs, setSavingPrefs] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    if (profile) {
      setDefaultState(profile.defaultState || '');
      setPrefLang(profile.preferredLanguage);
    }
  }, [profile]);

  useEffect(() => {
    if (!user) {
      setSavedCount(0);
      return;
    }
    return subscribeToUserConsultations(user.uid, (items) => {
      setSavedCount(items.length);
    });
  }, [user]);

  const handleSavePrefs = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPrefs(true);
    setSavedNotice(false);
    try {
      await updatePreferences({ preferredLanguage: prefLang, defaultState });
      onLanguageChange(prefLang);
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2500);
    } finally {
      setSavingPrefs(false);
    }
  };

  if (!authReady) {
    return (
      <div className="max-w-xl mx-auto bg-white border border-[#dce5dd] rounded-2xl p-6 animate-pulse space-y-3">
        <div className="h-6 w-48 bg-[#e4ece5] rounded" />
        <div className="h-4 w-64 bg-[#eef3ee] rounded" />
      </div>
    );
  }

  if (!user) {
    return (
      <section className="max-w-xl mx-auto bg-white border border-[#dce5dd] rounded-2xl p-6 sm:p-8 space-y-5">
        <div>
          <h1 className="text-2xl font-bold text-[#132219]">{t.accountTitle}</h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#4a5d50] leading-relaxed">
            {t.accountSubtitle}
          </p>
        </div>

        {authError && (
          <div className="p-3.5 rounded-xl bg-[#fef2f2] border border-[#fecaca] text-sm text-[#991b1b]">
            {authError}
          </div>
        )}

        <button
          type="button"
          onClick={() => void signIn()}
          disabled={signingIn}
          className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#156d3f] hover:bg-[#115833] text-white font-semibold text-base transition-colors"
        >
          <LogIn className="w-5 h-5" aria-hidden="true" />
          <span>{t.signInBtn} (Google)</span>
        </button>
      </section>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#132219]">{t.accountTitle}</h1>
        <p className="mt-1 text-sm text-[#4a5d50]">{t.accountSubtitle}</p>
      </div>

      <section className="bg-white border border-[#dce5dd] rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[#e8efe9]">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[#e8f4ec] text-[#156d3f] flex items-center justify-center shrink-0">
              <UserCheck className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[#132219]">
                {profile?.displayName || user.displayName || 'Farmer'}
              </h2>
              <p className="text-sm text-[#4a5d50]">{profile?.email || user.email}</p>
            </div>
          </div>

          <div className="text-sm">
            <span className="block text-xs text-[#4a5d50]">{t.totalSavedLabel}</span>
            <span className="text-xl font-bold tabular-nums text-[#132219]">{savedCount}</span>
          </div>
        </div>

        <form onSubmit={handleSavePrefs} className="space-y-4">
          <div>
            <label
              htmlFor="default-state-input"
              className="block text-sm font-semibold text-[#1d3225] mb-1.5"
            >
              {t.defaultStateLabel}
            </label>
            <input
              id="default-state-input"
              type="text"
              value={defaultState}
              onChange={(e) => setDefaultState(e.target.value)}
              placeholder={t.statePlaceholder}
              maxLength={100}
              className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#fafcfa] border border-[#cdd9cf] rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#156d3f]"
            />
          </div>

          <div>
            <span className="block text-sm font-semibold text-[#1d3225] mb-1.5">
              {t.languageLabel}
            </span>
            <div className="inline-flex p-1 bg-[#eef3ee] rounded-xl border border-[#dce5dd]">
              <button
                type="button"
                onClick={() => setPrefLang('en')}
                aria-pressed={prefLang === 'en'}
                className={`min-h-[38px] px-4 py-1.5 text-sm font-semibold rounded-lg transition-colors ${
                  prefLang === 'en' ? 'bg-white text-[#132219] shadow-xs' : 'text-[#4a5d50]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setPrefLang('hi')}
                aria-pressed={prefLang === 'hi'}
                className={`min-h-[38px] px-4 py-1.5 text-sm font-semibold rounded-lg transition-colors ${
                  prefLang === 'hi' ? 'bg-white text-[#132219] shadow-xs' : 'text-[#4a5d50]'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={savingPrefs}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-[#156d3f] hover:bg-[#115833] text-white text-sm font-semibold transition-colors"
              >
                {t.savePrefsBtn}
              </button>
              {savedNotice && (
                <span className="inline-flex items-center gap-1 text-sm font-medium text-[#156d3f]">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>{t.savedPrefsMsg}</span>
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => void signOut()}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#cdd9cf] hover:bg-[#f2f6f2] text-sm font-semibold text-[#1d3225] transition-colors"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>{t.signOutBtn}</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
