import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookmarkCheck,
  BookmarkPlus,
  Check,
  Copy,
  Droplets,
  HelpCircle,
  Leaf,
  LogIn,
  Printer,
  RefreshCw,
  ShieldAlert,
  Sprout,
} from 'lucide-react';
import type { AdvisoryResponse } from '../types/agriculture';
import type { Translations } from '../data/translations';

interface AdvisoryOutputProps {
  advisory: AdvisoryResponse | null;
  loading: boolean;
  error: string | null;
  t: Translations;
  onRetry: () => void;
  onFollowUpSubmit: (answer: string) => void;
  checkedSteps?: boolean[];
  onToggleStep?: (idx: number, nextChecked: boolean[]) => void;
  isSignedIn?: boolean;
  isSaved?: boolean;
  saving?: boolean;
  onSave?: () => void;
  onSignInToSave?: () => void;
}

export function AdvisoryOutput({
  advisory,
  loading,
  error,
  t,
  onRetry,
  onFollowUpSubmit,
  checkedSteps: externalChecked,
  onToggleStep,
  isSignedIn,
  isSaved,
  saving,
  onSave,
  onSignInToSave,
}: AdvisoryOutputProps) {
  const [followUpText, setFollowUpText] = useState('');
  const [localChecked, setLocalChecked] = useState<boolean[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (advisory) {
      setLocalChecked(advisory.nextStepsChecklist.map(() => false));
    }
  }, [advisory]);

  const activeChecked = externalChecked ?? localChecked;

  const toggleStep = (idx: number) => {
    const len = advisory?.nextStepsChecklist.length ?? 0;
    const base = Array.from({ length: len }, (_, i) => Boolean(activeChecked[i]));
    base[idx] = !base[idx];
    if (onToggleStep) {
      onToggleStep(idx, base);
    } else {
      setLocalChecked(base);
    }
  };

  const handleFollowUp = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = followUpText.trim();
    if (!trimmed) return;
    onFollowUpSubmit(trimmed);
    setFollowUpText('');
  };

  const handleCopy = async () => {
    if (!advisory) return;
    const plainText = [
      advisory.summaryLine,
      '',
      `${t.section1Title}: ${advisory.cropGuidance.title}`,
      ...advisory.cropGuidance.points.map((p) => `- ${p}`),
      '',
      `${t.section2Title}`,
      `${t.frequencyLabel}: ${advisory.irrigationAdvice.frequency}`,
      `${t.amountLabel}: ${advisory.irrigationAdvice.amount}`,
      ...advisory.irrigationAdvice.waterSavingTips.map((p) => `- ${p}`),
      '',
      `${t.section3Title}`,
      advisory.soilAndFertilizer.soilNote,
      ...advisory.soilAndFertilizer.organicOptions.map((p) => `- ${p}`),
      ...advisory.soilAndFertilizer.generalNutrientTips.map((p) => `- ${p}`),
      '',
      `${t.section4Title}`,
      ...advisory.pestAndDisease.commonRisks.map((p) => `- ${p}`),
      ...advisory.pestAndDisease.preventionSteps.map((p) => `- ${p}`),
      advisory.pestAndDisease.safetyNote,
      '',
      `${t.section5Title}`,
      ...advisory.nextStepsChecklist.map((p, i) => `${i + 1}. ${p}`),
      '',
      advisory.disclaimer,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be restricted in iframe contexts
    }
  };

  if (loading) {
    return (
      <section
        id="advisory-output"
        aria-live="polite"
        className="bg-white border border-[#dce5dd] rounded-2xl p-5 sm:p-6 shadow-xs space-y-5"
      >
        <div>
          <p className="text-base font-semibold text-[#132219]">{t.loadingTitle}</p>
          <p className="mt-1 text-sm text-[#4a5d50]">{t.loadingBody}</p>
        </div>
        <div className="space-y-4 animate-pulse">
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="pt-4 border-t border-[#e8efe9] space-y-2.5">
              <div className="h-5 w-52 bg-[#e4ece5] rounded" />
              <div className="h-4 w-full bg-[#eef3ee] rounded" />
              <div className="h-4 w-5/6 bg-[#eef3ee] rounded" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section
        id="advisory-output"
        role="alert"
        className="bg-white border border-[#e6c3be] rounded-2xl p-5 sm:p-6 shadow-xs"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[#b91c1c] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-[#7f1d1d]">{t.errorTitle}</h2>
            <p className="mt-1.5 text-sm text-[#4a5d50] leading-relaxed">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#132219] hover:bg-[#1f3628] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>{t.retryBtn}</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!advisory) {
    return (
      <section
        id="advisory-output"
        className="bg-white border border-[#dce5dd] rounded-2xl p-5 sm:p-6 shadow-xs"
      >
        <div className="pb-4 border-b border-[#e8efe9]">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#132219]">{t.emptyTitle}</h2>
          <p className="mt-1.5 text-sm text-[#4a5d50] leading-relaxed">{t.emptyBody}</p>
        </div>

        <ol className="mt-5 divide-y divide-[#edf2ee]">
          {t.emptySections.map((label) => (
            <li key={label} className="py-3.5 text-sm sm:text-base font-medium text-[#283e30]">
              {label}
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section
      id="advisory-output"
      aria-live="polite"
      className="bg-white border border-[#dce5dd] rounded-2xl p-5 sm:p-7 shadow-xs space-y-6"
    >
      {/* Top summary + utility actions */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-5 border-b border-[#e4ece5]">
        <div>
          <p className="text-base sm:text-lg font-semibold text-[#132219] leading-snug">
            {advisory.summaryLine}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
          {isSignedIn ? (
            onSave && (
              <button
                type="button"
                onClick={onSave}
                disabled={isSaved || saving}
                className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isSaved
                    ? 'bg-[#e8f4ec] border-[#156d3f] text-[#115732]'
                    : 'bg-[#156d3f] border-[#156d3f] text-white hover:bg-[#115833]'
                }`}
              >
                {isSaved ? (
                  <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{isSaved ? t.savedAdvice : t.saveAdvice}</span>
              </button>
            )
          ) : (
            onSignInToSave && (
              <button
                type="button"
                onClick={onSignInToSave}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#cdd9cf] bg-[#fafcfa] hover:bg-[#eef4ef] text-xs font-semibold text-[#1d3225] transition-colors whitespace-nowrap shrink-0"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.signInToSave}</span>
              </button>
            )
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#cdd9cf] bg-[#fafcfa] hover:bg-[#eef4ef] text-xs font-semibold text-[#1d3225] transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[#156d3f]" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{copied ? t.copiedAdvice : t.copyAdvice}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#cdd9cf] bg-[#fafcfa] hover:bg-[#eef4ef] text-xs font-semibold text-[#1d3225] transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.printAdvice}</span>
          </button>
        </div>
      </div>

      {/* Follow-up question prompt if info was missing */}
      {advisory.needsFollowUp && advisory.followUpQuestion && (
        <div className="p-4 sm:p-5 rounded-xl bg-[#fef9ee] border border-[#ebd49c] space-y-3 no-print">
          <div className="flex items-start gap-2.5">
            <HelpCircle className="w-5 h-5 text-[#b45309] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-semibold text-[#78350f]">{t.followUpHeading}</h3>
              <p className="mt-1 text-sm sm:text-base text-[#3b2710] font-medium">
                {advisory.followUpQuestion}
              </p>
            </div>
          </div>

          <form onSubmit={handleFollowUp} className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={followUpText}
              onChange={(e) => setFollowUpText(e.target.value)}
              placeholder={t.followUpPlaceholder}
              maxLength={300}
              className="flex-1 min-h-[44px] px-3.5 py-2 text-sm bg-white border border-[#dec07c] rounded-xl text-[#132219] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309]"
            />
            <button
              type="submit"
              disabled={!followUpText.trim()}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[#b45309] hover:bg-[#92400e] disabled:opacity-50 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              {t.followUpSubmit}
            </button>
          </form>
        </div>
      )}

      {/* Section 1: Crop suggestion or crop care tips */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-[#156d3f]">
          <Sprout className="w-5 h-5 shrink-0" aria-hidden="true" />
          <h3 className="text-lg font-semibold text-[#132219]">{t.section1Title}</h3>
        </div>
        <p className="text-sm font-semibold text-[#1d3225]">{advisory.cropGuidance.title}</p>
        <ul className="space-y-2 text-sm sm:text-base text-[#2d3f33] leading-relaxed list-disc pl-5">
          {advisory.cropGuidance.points.map((pt, i) => (
            <li key={i}>{pt}</li>
          ))}
        </ul>
      </div>

      {/* Section 2: Irrigation Advice */}
      <div className="pt-6 border-t border-[#e8efe9] space-y-3">
        <div className="flex items-center gap-2 text-[#156d3f]">
          <Droplets className="w-5 h-5 shrink-0" aria-hidden="true" />
          <h3 className="text-lg font-semibold text-[#132219]">{t.section2Title}</h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-3 text-sm bg-[#f5f8f5] border border-[#e0e8e1] rounded-xl p-4">
          <div>
            <span className="block text-xs font-semibold text-[#4a5d50]">{t.frequencyLabel}</span>
            <span className="mt-1 block text-sm font-medium text-[#132219]">
              {advisory.irrigationAdvice.frequency}
            </span>
          </div>
          <div>
            <span className="block text-xs font-semibold text-[#4a5d50]">{t.amountLabel}</span>
            <span className="mt-1 block text-sm font-medium text-[#132219]">
              {advisory.irrigationAdvice.amount}
            </span>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold text-[#4a5d50] mb-1.5">{t.waterSavingLabel}</p>
          <ul className="space-y-2 text-sm sm:text-base text-[#2d3f33] leading-relaxed list-disc pl-5">
            {advisory.irrigationAdvice.waterSavingTips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Section 3: Soil and Fertilizer Guidance */}
      <div className="pt-6 border-t border-[#e8efe9] space-y-3">
        <div className="flex items-center gap-2 text-[#156d3f]">
          <Leaf className="w-5 h-5 shrink-0" aria-hidden="true" />
          <h3 className="text-lg font-semibold text-[#132219]">{t.section3Title}</h3>
        </div>
        <p className="text-sm sm:text-base text-[#2d3f33] leading-relaxed">
          <span className="font-semibold text-[#132219]">{t.soilNoteLabel}: </span>
          {advisory.soilAndFertilizer.soilNote}
        </p>
        <div className="grid sm:grid-cols-2 gap-5 pt-1">
          <div>
            <p className="text-xs font-semibold text-[#4a5d50] mb-1.5">{t.organicLabel}</p>
            <ul className="space-y-2 text-sm text-[#2d3f33] leading-relaxed list-disc pl-5">
              {advisory.soilAndFertilizer.organicOptions.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#4a5d50] mb-1.5">{t.nutrientsLabel}</p>
            <ul className="space-y-2 text-sm text-[#2d3f33] leading-relaxed list-disc pl-5">
              {advisory.soilAndFertilizer.generalNutrientTips.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Section 4: Common Pest/Disease Risks & Prevention */}
      <div className="pt-6 border-t border-[#e8efe9] space-y-3">
        <div className="flex items-center gap-2 text-[#156d3f]">
          <ShieldAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
          <h3 className="text-lg font-semibold text-[#132219]">{t.section4Title}</h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <p className="text-xs font-semibold text-[#4a5d50] mb-1.5">{t.risksLabel}</p>
            <ul className="space-y-2 text-sm text-[#2d3f33] leading-relaxed list-disc pl-5">
              {advisory.pestAndDisease.commonRisks.map((risk, i) => (
                <li key={i}>{risk}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#4a5d50] mb-1.5">{t.preventionLabel}</p>
            <ul className="space-y-2 text-sm text-[#2d3f33] leading-relaxed list-disc pl-5">
              {advisory.pestAndDisease.preventionSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="text-sm text-[#4a5d50] bg-[#f5f8f5] border border-[#e0e8e1] rounded-xl px-4 py-3">
          {advisory.pestAndDisease.safetyNote}
        </p>
      </div>

      {/* Section 5: Simple 'Next steps' checklist */}
      <div className="pt-6 border-t border-[#e8efe9] space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-[#132219]">{t.section5Title}</h3>
          <p className="text-xs text-[#4a5d50] mt-0.5">{t.checklistSub}</p>
        </div>
        <ul className="divide-y divide-[#edf2ee] border border-[#e0e8e1] rounded-xl overflow-hidden">
          {advisory.nextStepsChecklist.map((step, idx) => {
            const done = Boolean(activeChecked[idx]);
            return (
              <li key={idx}>
                <button
                  type="button"
                  onClick={() => toggleStep(idx)}
                  aria-pressed={done}
                  className={`w-full min-h-[48px] px-4 py-3 text-left flex items-start gap-3 transition-colors ${
                    done ? 'bg-[#eef6f1] text-[#355441]' : 'bg-white hover:bg-[#f8faf8] text-[#132219]'
                  }`}
                >
                  <span
                    className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      done
                        ? 'bg-[#156d3f] border-[#156d3f] text-white'
                        : 'bg-white border-[#b7c7ba]'
                    }`}
                  >
                    {done && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  </span>
                  <span className={`text-sm sm:text-base leading-relaxed ${done ? 'line-through' : ''}`}>
                    <span className="font-semibold tabular-nums mr-1.5">{idx + 1}.</span>
                    {step}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mandatory Disclaimer */}
      <div
        id="kvk-notice"
        className="p-4 rounded-xl bg-[#f3f6f4] border border-[#d6e0d8] text-sm text-[#283c30]"
      >
        <p className="font-semibold text-[#132219]">{t.disclaimerHeading}</p>
        <p className="mt-1 leading-relaxed">{advisory.disclaimer}</p>
      </div>
    </section>
  );
}
