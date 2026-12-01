import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { AdvisoryResponse, FarmInput, Language } from '../types/agriculture';
import type { Translations } from '../data/translations';
import { SAMPLE_CASES, type SampleCase } from '../data/sampleCases';
import { FarmForm } from '../components/FarmForm';
import { AdvisoryOutput } from '../components/AdvisoryOutput';
import { useAuth } from '../contexts/AuthContext';
import { saveConsultation, updateConsultationChecklist } from '../lib/consultations';

interface AdvisorPageProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: Translations;
  prefillInput?: Partial<FarmInput> | null;
  onClearPrefill?: () => void;
}

const INITIAL_FORM: FarmInput = {
  stateRegion: '',
  season: 'Rabi',
  soilType: 'Loamy',
  crop: '',
  suggestCrop: false,
  landSize: '',
  landUnit: 'Acres',
  waterSource: 'Tubewell',
  problemOrQuestion: '',
  language: 'en',
};

export function AdvisorPage({
  language,
  onLanguageChange,
  t,
  prefillInput,
  onClearPrefill,
}: AdvisorPageProps) {
  const { user, profile, signIn } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState<FarmInput>(() => ({
    ...INITIAL_FORM,
    stateRegion: profile?.defaultState || '',
    language,
  }));
  const [advisory, setAdvisory] = useState<AdvisoryResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [heroImageError, setHeroImageError] = useState(false);
  const [activeSampleId, setActiveSampleId] = useState<string | null>(null);

  const [savedDocId, setSavedDocId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<boolean[] | undefined>(undefined);

  useEffect(() => {
    if (profile?.defaultState && !form.stateRegion) {
      setForm((prev) => ({ ...prev, stateRegion: profile.defaultState || '' }));
    }
  }, [profile?.defaultState, form.stateRegion]);

  useEffect(() => {
    if (prefillInput) {
      setForm((prev) => ({
        ...prev,
        ...prefillInput,
        language,
      }));
      onClearPrefill?.();
    }
  }, [prefillInput, language, onClearPrefill]);

  const handleFieldChange = <K extends keyof FarmInput>(field: K, value: FarmInput[K]) => {
    setActiveSampleId(null);
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleReset = () => {
    setForm({
      ...INITIAL_FORM,
      stateRegion: profile?.defaultState || '',
      language,
    });
    setAdvisory(null);
    setError(null);
    setActiveSampleId(null);
    setSavedDocId(null);
    setCheckedSteps(undefined);
  };

  const requestAdvice = async (payload: FarmInput) => {
    setLoading(true);
    setError(null);
    setSavedDocId(null);
    setCheckedSteps(undefined);

    try {
      const res = await fetch('/api/advise', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || t.errorTitle);
      }

      const adv = data as AdvisoryResponse;
      setAdvisory(adv);
      setCheckedSteps(adv.nextStepsChecklist.map(() => false));

      if (user) {
        try {
          setSaving(true);
          const id = await saveConsultation(user.uid, payload, adv);
          setSavedDocId(id);
        } catch (saveErr) {
          console.error('Could not auto-save consultation:', saveErr);
        } finally {
          setSaving(false);
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : t.errorTitle;
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: FarmInput = {
      ...form,
      language,
      followUpAnswer: undefined,
      previousFollowUpQuestion: undefined,
    };
    void requestAdvice(payload);
  };

  const handleFollowUpSubmit = (answer: string) => {
    if (!advisory?.followUpQuestion) return;
    const payload: FarmInput = {
      ...form,
      language,
      previousFollowUpQuestion: advisory.followUpQuestion,
      followUpAnswer: answer,
    };
    void requestAdvice(payload);
  };

  const handleSampleClick = (sample: SampleCase) => {
    const nextForm: FarmInput = {
      ...sample.input,
      language,
    };
    setForm(nextForm);
    setActiveSampleId(sample.id);
    setError(null);
    void requestAdvice(nextForm);
  };

  const handleManualSave = async () => {
    if (!user || !advisory || savedDocId) return;
    setSaving(true);
    try {
      const id = await saveConsultation(user.uid, { ...form, language }, advisory);
      setSavedDocId(id);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStep = async (_idx: number, nextChecked: boolean[]) => {
    setCheckedSteps(nextChecked);
    if (user && savedDocId) {
      await updateConsultationChecklist(savedDocId, nextChecked);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Banner + Workspace Language Toggle */}
      <section className="relative overflow-hidden rounded-2xl border border-[#cfdcd1] bg-[#132a1c] text-white">
        {!heroImageError && (
          <img
            src="/src/assets/images/indian_farmland_sunrise_1796112465424.jpg"
            alt="Green wheat and mustard fields in India at sunrise"
            referrerPolicy="no-referrer"
            onError={() => setHeroImageError(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0d2015]/92 via-[#0d2015]/78 to-[#0d2015]/45"
        />

        <div className="relative z-10 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              {t.heroTitle}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#e3ede6] leading-relaxed max-w-xl">
              {t.heroSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-end no-print">
            <span className="text-xs font-medium text-[#d5e5da]">{t.languageLabel}:</span>
            <div
              role="group"
              aria-label={t.languageLabel}
              className="inline-flex p-1 rounded-xl bg-white/15 backdrop-blur-xs border border-white/25"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={language === 'en'}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  language === 'en' ? 'bg-white text-[#132219]' : 'text-white hover:bg-white/10'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('hi')}
                aria-pressed={language === 'hi'}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  language === 'hi' ? 'bg-white text-[#132219]' : 'text-white hover:bg-white/10'
                }`}
              >
                हिन्दी
              </button>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[40px] px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 transition-colors whitespace-nowrap shrink-0"
            >
              {t.resetForm}
            </button>
          </div>
        </div>
      </section>

      {/* 5 Sample Test Cases Strip */}
      <section id="sample-cases" className="space-y-3 no-print">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
          <h2 className="text-base sm:text-lg font-semibold text-[#132219]">{t.samplesHeading}</h2>
          <p className="text-xs sm:text-sm text-[#4a5d50]">{t.samplesSubheading}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {SAMPLE_CASES.map((sample) => {
            const isSelected = activeSampleId === sample.id;
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleSampleClick(sample)}
                disabled={loading}
                className={`min-h-[60px] p-3.5 rounded-xl border text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#156d3f] ${
                  isSelected
                    ? 'bg-[#e8f4ec] border-[#156d3f] text-[#114f2e]'
                    : 'bg-white border-[#dce5dd] hover:border-[#9eb9a5] text-[#132219]'
                }`}
              >
                <span className="block text-sm font-semibold leading-snug">
                  {language === 'hi' ? sample.titleHi : sample.titleEn}
                </span>
                <span className="mt-1 block text-xs text-[#4a5d50] tabular-nums">
                  {language === 'hi' ? sample.subtitleHi : sample.subtitleEn}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-5">
          <FarmForm
            form={form}
            t={t}
            loading={loading}
            onChange={handleFieldChange}
            onSubmit={handleSubmit}
          />
        </div>

        <div className="lg:col-span-7">
          <AdvisoryOutput
            advisory={advisory}
            loading={loading}
            error={error}
            t={t}
            onRetry={() => void requestAdvice({ ...form, language })}
            onFollowUpSubmit={handleFollowUpSubmit}
            checkedSteps={checkedSteps}
            onToggleStep={handleToggleStep}
            isSignedIn={Boolean(user)}
            isSaved={Boolean(savedDocId)}
            saving={saving}
            onSave={handleManualSave}
            onSignInToSave={() => {
              void signIn().then(() => {
                if (advisory) navigate('/history');
              });
            }}
          />
        </div>
      </div>
    </div>
  );
}
