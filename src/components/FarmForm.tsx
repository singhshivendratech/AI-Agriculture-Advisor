import React from 'react';
import { Loader2, Sparkles, Sprout } from 'lucide-react';
import type { FarmInput, LandUnit, Season, SoilType, WaterSource } from '../types/agriculture';
import type { Translations } from '../data/translations';

interface FarmFormProps {
  form: FarmInput;
  t: Translations;
  loading: boolean;
  onChange: <K extends keyof FarmInput>(field: K, value: FarmInput[K]) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const SEASONS: Season[] = ['Kharif', 'Rabi', 'Zaid'];
const SOILS: SoilType[] = ['Sandy', 'Clay', 'Loamy', 'Black', 'Not Sure'];
const WATER_SOURCES: WaterSource[] = ['Rainfall', 'Canal', 'Tubewell', 'Drip'];
const LAND_UNITS: LandUnit[] = ['Acres', 'Bigha'];

const COMMON_STATES = [
  'Uttar Pradesh',
  'Punjab',
  'Maharashtra',
  'Madhya Pradesh',
  'Bihar',
  'Rajasthan',
  'Haryana',
  'Gujarat',
  'West Bengal',
  'Andhra Pradesh',
  'Tamil Nadu',
  'Karnataka',
];

export function FarmForm({ form, t, loading, onChange, onSubmit }: FarmFormProps) {
  return (
    <section
      id="farm-form"
      aria-labelledby="farm-form-heading"
      className="bg-white border border-[#dce5dd] rounded-2xl p-5 sm:p-6 shadow-xs"
    >
      <div className="pb-4 border-b border-[#e8efe9]">
        <h2 id="farm-form-heading" className="text-xl sm:text-2xl font-semibold text-[#132219]">
          {t.formHeading}
        </h2>
        <p className="mt-1 text-sm text-[#4a5d50] leading-relaxed">{t.formSubheading}</p>
      </div>

      <form onSubmit={onSubmit} className="mt-5 space-y-5">
        {/* 1. State / Region */}
        <div>
          <label htmlFor="state-region" className="block text-sm font-semibold text-[#1d3225] mb-1.5">
            {t.stateLabel}
          </label>
          <input
            id="state-region"
            type="text"
            list="indian-states"
            value={form.stateRegion}
            onChange={(e) => onChange('stateRegion', e.target.value)}
            placeholder={t.statePlaceholder}
            maxLength={100}
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#132219] bg-[#fafcfa] border border-[#cdd9cf] rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#156d3f] focus:border-[#156d3f] transition-colors"
          />
          <datalist id="indian-states">
            {COMMON_STATES.map((st) => (
              <option key={st} value={st} />
            ))}
          </datalist>
        </div>

        {/* 2. Season */}
        <div>
          <span className="block text-sm font-semibold text-[#1d3225] mb-1.5">{t.seasonLabel}</span>
          <div className="grid grid-cols-3 gap-2">
            {SEASONS.map((seasonKey) => {
              const active = form.season === seasonKey;
              return (
                <button
                  key={seasonKey}
                  type="button"
                  onClick={() => onChange('season', seasonKey)}
                  aria-pressed={active}
                  className={`min-h-[48px] px-2.5 py-2 rounded-xl border text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#156d3f] ${
                    active
                      ? 'bg-[#156d3f] border-[#156d3f] text-white'
                      : 'bg-[#fafcfa] border-[#cdd9cf] text-[#1d3225] hover:bg-[#eef4ef]'
                  }`}
                >
                  <span className="block text-sm font-semibold leading-tight">
                    {t.seasons[seasonKey].label}
                  </span>
                  <span
                    className={`block text-[11px] mt-0.5 leading-tight ${
                      active ? 'text-[#d9efe2]' : 'text-[#5a6d60]'
                    }`}
                  >
                    {t.seasons[seasonKey].hint}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Soil Type */}
        <div>
          <span className="block text-sm font-semibold text-[#1d3225] mb-1.5">{t.soilLabel}</span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {SOILS.map((soilKey) => {
              const active = form.soilType === soilKey;
              return (
                <button
                  key={soilKey}
                  type="button"
                  onClick={() => onChange('soilType', soilKey)}
                  aria-pressed={active}
                  className={`min-h-[44px] px-3 py-2 rounded-xl border text-sm font-medium transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#156d3f] ${
                    active
                      ? 'bg-[#156d3f] border-[#156d3f] text-white'
                      : 'bg-[#fafcfa] border-[#cdd9cf] text-[#1d3225] hover:bg-[#eef4ef]'
                  }`}
                >
                  {t.soils[soilKey]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Crop grown or wanted */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <label htmlFor="crop-input" className="text-sm font-semibold text-[#1d3225]">
              {t.cropLabel}
            </label>
            <button
              type="button"
              onClick={() => {
                const nextSuggest = !form.suggestCrop;
                onChange('suggestCrop', nextSuggest);
                if (nextSuggest) {
                  onChange('crop', '');
                }
              }}
              aria-pressed={form.suggestCrop}
              className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#156d3f] ${
                form.suggestCrop
                  ? 'bg-[#e6f4ec] border-[#156d3f] text-[#115732]'
                  : 'bg-[#f4f7f4] border-[#cdd9cf] text-[#2c4234] hover:bg-[#e8efe9]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.suggestCropsBtn}</span>
            </button>
          </div>

          {form.suggestCrop ? (
            <div className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#eef6f1] border border-[#b9d9c5] text-sm text-[#144d2e] flex items-center gap-2">
              <Sprout className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.suggestCropsActiveNote}</span>
            </div>
          ) : (
            <input
              id="crop-input"
              type="text"
              value={form.crop}
              onChange={(e) => onChange('crop', e.target.value)}
              placeholder={t.cropPlaceholder}
              maxLength={100}
              className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#132219] bg-[#fafcfa] border border-[#cdd9cf] rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#156d3f] focus:border-[#156d3f] transition-colors"
            />
          )}
        </div>

        {/* 5. Land Size */}
        <div>
          <label htmlFor="land-size" className="block text-sm font-semibold text-[#1d3225] mb-1.5">
            {t.landSizeLabel}
          </label>
          <div className="flex gap-2">
            <input
              id="land-size"
              type="number"
              min="0.1"
              step="any"
              inputMode="decimal"
              value={form.landSize}
              onChange={(e) => onChange('landSize', e.target.value)}
              placeholder={t.landSizePlaceholder}
              className="flex-1 min-w-0 min-h-[44px] px-3.5 py-2.5 text-sm tabular-nums text-[#132219] bg-[#fafcfa] border border-[#cdd9cf] rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#156d3f] focus:border-[#156d3f] transition-colors"
            />
            <div className="flex p-1 bg-[#eef3ee] rounded-xl border border-[#dce5dd] shrink-0">
              {LAND_UNITS.map((unit) => {
                const active = form.landUnit === unit;
                return (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => onChange('landUnit', unit)}
                    aria-pressed={active}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#156d3f] ${
                      active
                        ? 'bg-white text-[#132219] shadow-xs'
                        : 'text-[#4a5d50] hover:text-[#132219]'
                    }`}
                  >
                    {t.units[unit]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 6. Water Source */}
        <div>
          <span className="block text-sm font-semibold text-[#1d3225] mb-1.5">{t.waterLabel}</span>
          <div className="grid grid-cols-2 gap-2">
            {WATER_SOURCES.map((waterKey) => {
              const active = form.waterSource === waterKey;
              return (
                <button
                  key={waterKey}
                  type="button"
                  onClick={() => onChange('waterSource', waterKey)}
                  aria-pressed={active}
                  className={`min-h-[44px] px-3 py-2 rounded-xl border text-sm font-medium transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#156d3f] ${
                    active
                      ? 'bg-[#156d3f] border-[#156d3f] text-white'
                      : 'bg-[#fafcfa] border-[#cdd9cf] text-[#1d3225] hover:bg-[#eef4ef]'
                  }`}
                >
                  {t.waters[waterKey]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 7. Problem or Question */}
        <div>
          <label htmlFor="problem-text" className="block text-sm font-semibold text-[#1d3225] mb-1.5">
            {t.problemLabel}
          </label>
          <textarea
            id="problem-text"
            rows={3}
            value={form.problemOrQuestion}
            onChange={(e) => onChange('problemOrQuestion', e.target.value)}
            placeholder={t.problemPlaceholder}
            maxLength={600}
            className="w-full px-3.5 py-2.5 text-sm text-[#132219] bg-[#fafcfa] border border-[#cdd9cf] rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#156d3f] focus:border-[#156d3f] transition-colors resize-y"
          />
        </div>

        {/* Primary CTA */}
        <button
          type="submit"
          disabled={loading}
          className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#156d3f] hover:bg-[#115833] disabled:bg-[#7da890] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#156d3f]"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
              <span>{t.submittingBtn}</span>
            </>
          ) : (
            <span>{t.submitBtn}</span>
          )}
        </button>
      </form>
    </section>
  );
}
