import React from 'react';
import { Phone, ShieldCheck, Sprout } from 'lucide-react';
import type { Language } from '../types/agriculture';
import type { Translations } from '../data/translations';

interface KvkHelpPageProps {
  language: Language;
  t: Translations;
}

export function KvkHelpPage({ language, t }: KvkHelpPageProps) {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#132219]">{t.kvkTitle}</h1>
        <p className="mt-1.5 text-sm sm:text-base text-[#4a5d50]">{t.kvkSubtitle}</p>
      </div>

      <section className="bg-white border border-[#dce5dd] rounded-2xl p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2 text-[#156d3f]">
          <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-[#132219]">
            {language === 'hi'
              ? 'AI सलाह के सुरक्षा नियम'
              : 'Safety Principles Behind This Advisor'}
          </h2>
        </div>
        <ul className="space-y-2.5 text-sm sm:text-base text-[#2d3f33] list-disc pl-5 leading-relaxed">
          <li>
            {language === 'hi'
              ? 'यह ऐप कभी भी कीटनाशक या रासायनिक दवा की सटीक मात्रा (ml या ग्राम) नहीं बताता, क्योंकि गलत मात्रा फसल और मिट्टी को नुकसान पहुंचा सकती है।'
              : 'This tool never guesses exact chemical or pesticide dosages (ml/litre or grams/acre), because wrong concentrations can harm crops, soil, and health.'}
          </li>
          <li>
            {language === 'hi'
              ? 'यदि आपके खेत की ज़रूरी जानकारी अधूरी हो, तो यह अनुमान लगाने के बजाय आपसे एक छोटा सवाल पूछता है।'
              : 'If important field details are missing, the advisor asks one short follow-up question instead of guessing.'}
          </li>
          <li>
            {language === 'hi'
              ? 'जैविक विकल्प (कम्पोस्ट, गोबर खाद, नीम-आधारित रोकथाम) और पानी बचाने पर विशेष ध्यान दिया जाता है।'
              : 'Practical organic options (compost, farmyard manure, neem-based prevention) and water conservation are highlighted first.'}
          </li>
        </ul>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="bg-white border border-[#dce5dd] rounded-2xl p-5 sm:p-6 space-y-2.5">
          <div className="flex items-center gap-2 text-[#156d3f]">
            <Phone className="w-5 h-5" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-[#132219]">
              {language === 'hi' ? 'किसान कॉल सेंटर (निःशुल्क)' : 'Kisan Call Centre (Toll-Free)'}
            </h2>
          </div>
          <p className="text-2xl font-bold tabular-nums text-[#156d3f]">1800-180-1551</p>
          <p className="text-sm text-[#4a5d50] leading-relaxed">
            {language === 'hi'
              ? 'भारत भर में किसान अपनी स्थानीय भाषा में कृषि विशेषज्ञों से सीधे बात करने के लिए सुबह 6 बजे से रात 10 बजे तक कॉल कर सकते हैं।'
              : 'Farmers across India can call daily from 6:00 AM to 10:00 PM to speak with trained agriculture experts in their local language.'}
          </p>
        </section>

        <section className="bg-white border border-[#dce5dd] rounded-2xl p-5 sm:p-6 space-y-2.5">
          <div className="flex items-center gap-2 text-[#156d3f]">
            <Sprout className="w-5 h-5" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-[#132219]">
              {language === 'hi'
                ? 'मिट्टी स्वास्थ्य कार्ड (Soil Health Card)'
                : 'Soil Health Card Testing'}
            </h2>
          </div>
          <p className="text-sm text-[#2d3f33] leading-relaxed">
            {language === 'hi'
              ? 'हर 2 साल में अपने नजदीकी कृषि विज्ञान केंद्र (KVK) या ब्लॉक कृषि कार्यालय में मिट्टी की जांच कराएं ताकि सही खाद की मात्रा का पता चल सके।'
              : 'Get a soil sample tested every 2 years at your district Krishi Vigyan Kendra (KVK) or agriculture office so you apply only the nutrients your field actually needs.'}
          </p>
        </section>
      </div>
    </div>
  );
}
