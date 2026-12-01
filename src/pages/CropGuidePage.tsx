import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Droplets, Layers, Sun } from 'lucide-react';
import type { FarmInput, Language, Season, SoilType } from '../types/agriculture';
import type { Translations } from '../data/translations';

interface CropGuidePageProps {
  language: Language;
  t: Translations;
  onUseInAdvisor: (prefill: Partial<FarmInput>) => void;
}

const SEASON_CARDS: {
  season: Season;
  monthsEn: string;
  monthsHi: string;
  cropsEn: string;
  cropsHi: string;
  tipEn: string;
  tipHi: string;
}[] = [
  {
    season: 'Kharif',
    monthsEn: 'June – October (Monsoon)',
    monthsHi: 'जून – अक्टूबर (मानसून)',
    cropsEn: 'Paddy (Rice), Maize, Cotton, Soybean, Bajra, Tur (Arhar)',
    cropsHi: 'धान, मक्का, कपास, सोयाबीन, बाजरा, अरहर (तूर)',
    tipEn: 'Ensure good field drainage so heavy monsoon rain does not stagnate near roots.',
    tipHi: 'खेत में पानी की निकासी ठीक रखें ताकि तेज बारिश से जड़ों में पानी न भरे।',
  },
  {
    season: 'Rabi',
    monthsEn: 'November – March (Winter)',
    monthsHi: 'नवंबर – मार्च (सर्दी)',
    cropsEn: 'Wheat, Mustard, Chickpea (Chana), Barley, Potato, Peas',
    cropsHi: 'गेहूं, सरसों, चना, जौ, आलू, मटर',
    tipEn: 'Critical irrigation at crown root initiation (around 20–25 days in wheat) boosts yield.',
    tipHi: 'गेहूं में पहली सिंचाई (20–25 दिन पर कल्ले निकलते समय) पैदावार के लिए सबसे ज़रूरी है।',
  },
  {
    season: 'Zaid',
    monthsEn: 'March – June (Summer)',
    monthsHi: 'मार्च – जून (गर्मी)',
    cropsEn: 'Moong, Urad, Watermelon, Muskmelon, Cucumber, Fodder Maize',
    cropsHi: 'मूंग, उड़द, तरबूज, खरबूजा, खीरा, चारा मक्का',
    tipEn: 'Use mulching or drip irrigation to save moisture and protect roots from intense heat.',
    tipHi: 'तेज गर्मी में नमी बचाने के लिए पलवार (मल्चिंग) या ड्रिप सिंचाई का उपयोग करें।',
  },
];

const SOIL_CARDS: {
  soil: SoilType;
  waterEn: string;
  waterHi: string;
  careEn: string;
  careHi: string;
}[] = [
  {
    soil: 'Loamy',
    waterEn: 'Balanced drainage and moisture holding',
    waterHi: 'पानी सोखने और निकासी का संतुलित गुण',
    careEn: 'Ideal for most crops; maintain organic matter with compost or farmyard manure each season.',
    careHi: 'लगभग सभी फसलों के लिए उत्तम; हर मौसम में गोबर खाद या कम्पोस्ट मिलाते रहें।',
  },
  {
    soil: 'Black',
    waterEn: 'High moisture retention; swells when wet',
    waterHi: 'लंबे समय तक नमी रोकने की क्षमता',
    careEn: 'Avoid over-watering and ensure drainage furrows; great for cotton, soybean, and chana.',
    careHi: 'अधिक पानी देने से बचें और नालियां बनाएं; कपास, सोयाबीन और चने के लिए बहुत अच्छी।',
  },
  {
    soil: 'Sandy',
    waterEn: 'Drains water quickly; warms up fast',
    waterHi: 'पानी जल्दी नीचे निकल जाता है',
    careEn: 'Give light, frequent irrigations and add organic manure or vermicompost to hold moisture.',
    careHi: 'हल्की लेकिन जल्दी-जल्दी सिंचाई करें और नमी रोकने के लिए केंचुआ खाद या गोबर खाद डालें।',
  },
  {
    soil: 'Clay',
    waterEn: 'Holds water tightly; slow drainage',
    waterHi: 'पानी को कसकर रोकती है; निकासी धीमी',
    careEn: 'Good for paddy; for wheat or vegetables, add compost and avoid waterlogging.',
    careHi: 'धान के लिए उपयुक्त; गेहूं या सब्जियों के लिए जैविक खाद डालें और जलभराव रोकें।',
  },
];

export function CropGuidePage({ language, t, onUseInAdvisor }: CropGuidePageProps) {
  const navigate = useNavigate();

  const handlePrefill = (prefill: Partial<FarmInput>) => {
    onUseInAdvisor(prefill);
    navigate('/');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#132219]">{t.guideTitle}</h1>
        <p className="mt-1.5 text-sm sm:text-base text-[#4a5d50]">{t.guideSubtitle}</p>
      </div>

      {/* Cropping Seasons */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-[#156d3f]">
          <Sun className="w-5 h-5" aria-hidden="true" />
          <h2 className="text-xl font-semibold text-[#132219]">
            {language === 'hi' ? 'भारत के 3 मुख्य फसल मौसम' : '3 Major Cropping Seasons'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SEASON_CARDS.map((card) => (
            <article
              key={card.season}
              className="bg-white border border-[#dce5dd] rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div>
                  <h3 className="text-lg font-semibold text-[#132219]">
                    {t.seasons[card.season].label}
                  </h3>
                  <p className="text-xs font-medium text-[#4a5d50]">
                    {language === 'hi' ? card.monthsHi : card.monthsEn}
                  </p>
                </div>
                <p className="text-sm text-[#1d3225]">
                  <span className="font-semibold">
                    {language === 'hi' ? 'मुख्य फसलें: ' : 'Key crops: '}
                  </span>
                  {language === 'hi' ? card.cropsHi : card.cropsEn}
                </p>
                <p className="text-sm text-[#4a5d50] leading-relaxed">
                  {language === 'hi' ? card.tipHi : card.tipEn}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handlePrefill({ season: card.season, suggestCrop: true })}
                className="min-h-[44px] w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-[#cdd9cf] bg-[#fafcfa] hover:bg-[#eef4ef] text-sm font-semibold text-[#156d3f] transition-colors"
              >
                <span>{t.guideAskBtn}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Soil Types */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-[#156d3f]">
          <Layers className="w-5 h-5" aria-hidden="true" />
          <h2 className="text-xl font-semibold text-[#132219]">
            {language === 'hi' ? 'मिट्टी के प्रकार और देखभाल' : 'Soil Types & Care'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SOIL_CARDS.map((card) => (
            <article
              key={card.soil}
              className="bg-white border border-[#dce5dd] rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-[#132219]">{t.soils[card.soil]}</h3>
                <p className="text-xs font-medium text-[#4a5d50]">
                  {language === 'hi' ? card.waterHi : card.waterEn}
                </p>
                <p className="text-sm text-[#2d3f33] leading-relaxed">
                  {language === 'hi' ? card.careHi : card.careEn}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handlePrefill({ soilType: card.soil })}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-[#cdd9cf] bg-[#fafcfa] hover:bg-[#eef4ef] text-sm font-semibold text-[#156d3f] transition-colors"
              >
                <span>{t.guideAskBtn}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Water Saving Practices */}
      <section className="bg-white border border-[#dce5dd] rounded-2xl p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2 text-[#156d3f]">
          <Droplets className="w-5 h-5" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-[#132219]">
            {language === 'hi' ? 'पानी बचाने के आसान तरीके' : 'Practical Water-Saving Practices'}
          </h2>
        </div>
        <ul className="space-y-2 text-sm sm:text-base text-[#2d3f33] list-disc pl-5 leading-relaxed">
          <li>
            {language === 'hi'
              ? 'सुबह जल्दी या शाम को सिंचाई करें ताकि धूप में पानी भाप बनकर कम उड़े।'
              : 'Irrigate early morning or late evening to reduce evaporation loss.'}
          </li>
          <li>
            {language === 'hi'
              ? 'फसल के अवशेष या सूखी पत्तियों की पलवार (मल्चिंग) करने से मिट्टी की नमी कई दिन बनी रहती है।'
              : 'Cover bare soil between rows with crop residue or straw (mulching) to lock in moisture.'}
          </li>
          <li>
            {language === 'hi'
              ? 'फव्वारा (स्प्रिंकलर) या ड्रिप सिंचाई से पानी सीधे जड़ों तक जाता है और 30–50% पानी बचता है।'
              : 'Drip or sprinkler irrigation delivers water near roots and can save 30–50% water compared to flood irrigation.'}
          </li>
        </ul>
      </section>
    </div>
  );
}
