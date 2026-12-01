import type { LandUnit, Language, Season, SoilType, WaterSource } from '../types/agriculture';

export interface Translations {
  brandName: string;
  navAdvisor: string;
  navHistory: string;
  navGuide: string;
  navKvk: string;
  signInBtn: string;
  accountBtn: string;
  resetForm: string;
  heroTitle: string;
  heroSubtitle: string;
  languageLabel: string;
  samplesHeading: string;
  samplesSubheading: string;
  formHeading: string;
  formSubheading: string;
  stateLabel: string;
  statePlaceholder: string;
  seasonLabel: string;
  soilLabel: string;
  cropLabel: string;
  cropPlaceholder: string;
  suggestCropsBtn: string;
  suggestCropsActiveNote: string;
  landSizeLabel: string;
  landSizePlaceholder: string;
  waterLabel: string;
  problemLabel: string;
  problemPlaceholder: string;
  submitBtn: string;
  submittingBtn: string;
  loadingTitle: string;
  loadingBody: string;
  errorTitle: string;
  retryBtn: string;
  emptyTitle: string;
  emptyBody: string;
  emptySections: string[];
  followUpHeading: string;
  followUpPlaceholder: string;
  followUpSubmit: string;
  section1Title: string;
  section2Title: string;
  frequencyLabel: string;
  amountLabel: string;
  waterSavingLabel: string;
  section3Title: string;
  soilNoteLabel: string;
  organicLabel: string;
  nutrientsLabel: string;
  section4Title: string;
  risksLabel: string;
  preventionLabel: string;
  section5Title: string;
  checklistSub: string;
  copyAdvice: string;
  copiedAdvice: string;
  printAdvice: string;
  saveAdvice: string;
  savedAdvice: string;
  signInToSave: string;
  disclaimerHeading: string;
  footerNote: string;
  historyTitle: string;
  historySubtitle: string;
  historyEmptyTitle: string;
  historyEmptyBody: string;
  historyGoAdvisor: string;
  historySignInPrompt: string;
  historySearchPlaceholder: string;
  historyDelete: string;
  guideTitle: string;
  guideSubtitle: string;
  guideAskBtn: string;
  kvkTitle: string;
  kvkSubtitle: string;
  accountTitle: string;
  accountSubtitle: string;
  signOutBtn: string;
  defaultStateLabel: string;
  savePrefsBtn: string;
  savedPrefsMsg: string;
  totalSavedLabel: string;
  seasons: Record<Season, { label: string; hint: string }>;
  soils: Record<SoilType, string>;
  units: Record<LandUnit, string>;
  waters: Record<WaterSource, string>;
}

export const UI_TEXT: Record<Language, Translations> = {
  en: {
    brandName: 'AI Agriculture Advisor',
    navAdvisor: 'Advisor',
    navHistory: 'Saved History',
    navGuide: 'Crop Guide',
    navKvk: 'KVK Help',
    signInBtn: 'Sign In',
    accountBtn: 'Account',
    resetForm: 'Reset Form',
    heroTitle: 'Practical farming guidance tailored to your field',
    heroSubtitle:
      'Enter your region, season, soil, water source, and question to get clear step-by-step advice in English or Hindi.',
    languageLabel: 'Language',
    samplesHeading: 'Quick sample test cases',
    samplesSubheading: 'Click any real-world farm scenario to fill the form and test immediately.',
    formHeading: 'Your farm details',
    formSubheading: 'Fill what you know. If anything important is missing, the advisor will ask one short question.',
    stateLabel: 'State / Region',
    statePlaceholder: 'e.g., Uttar Pradesh, Punjab, Maharashtra',
    seasonLabel: 'Cropping Season',
    soilLabel: 'Soil Type',
    cropLabel: 'Crop you grow or want to grow',
    cropPlaceholder: 'e.g., Wheat, Paddy, Cotton, Tomato',
    suggestCropsBtn: 'Suggest crops for me',
    suggestCropsActiveNote: 'AI will recommend 2–3 suitable crops for your season, soil, and water source.',
    landSizeLabel: 'Land Size',
    landSizePlaceholder: 'e.g., 2.5',
    waterLabel: 'Main Water Source',
    problemLabel: 'Your problem or question',
    problemPlaceholder: 'e.g., Yellow leaves on wheat, or low yield last season',
    submitBtn: 'Get Farming Advice',
    submittingBtn: 'Preparing Advice...',
    loadingTitle: 'Preparing practical advice for your field',
    loadingBody: 'Checking season, soil, irrigation needs, and safe preventive steps...',
    errorTitle: 'Could not generate advice',
    retryBtn: 'Try Again',
    emptyTitle: 'Your 5-part farming plan will appear here',
    emptyBody:
      'Fill in your farm details on the left—or pick one of the sample test cases above—to receive practical, easy-to-follow guidance.',
    emptySections: [
      '01. Crop suggestion or crop care tips',
      '02. Irrigation schedule and water-saving tips',
      '03. Soil health and organic + nutrient guidance',
      '04. Common pest & disease risks and safe prevention',
      '05. Simple Next Steps checklist for the next 1–2 weeks',
    ],
    followUpHeading: 'One quick question before finalizing',
    followUpPlaceholder: 'Type your short answer here...',
    followUpSubmit: 'Update Advice',
    section1Title: '01. Crop Suggestion & Care Tips',
    section2Title: '02. Irrigation Advice',
    frequencyLabel: 'How often to water',
    amountLabel: 'How much water',
    waterSavingLabel: 'Water-saving tips',
    section3Title: '03. Soil & Fertilizer Guidance',
    soilNoteLabel: 'Soil condition note',
    organicLabel: 'Organic options',
    nutrientsLabel: 'General nutrient care',
    section4Title: '04. Common Pest & Disease Risks & Prevention',
    risksLabel: 'Common risks to watch for',
    preventionLabel: 'Safe prevention steps',
    section5Title: '05. Simple Next Steps Checklist',
    checklistSub: 'Tick each step as you complete it on your field.',
    copyAdvice: 'Copy Advice',
    copiedAdvice: 'Copied',
    printAdvice: 'Print / PDF',
    saveAdvice: 'Save to History',
    savedAdvice: 'Saved to History',
    signInToSave: 'Sign in to save',
    disclaimerHeading: 'Important KVK Safety Note',
    footerNote:
      'AI Agriculture Advisor · General educational guidance for farmers. Always verify local recommendations with your nearest Krishi Vigyan Kendra (KVK).',
    historyTitle: 'Saved Farm Consultations',
    historySubtitle: 'Review your past advisories and track your completed next-steps checklists.',
    historyEmptyTitle: 'No saved consultations yet',
    historyEmptyBody: 'Generate farming advice on the Advisor page while signed in to save your plans here.',
    historyGoAdvisor: 'Go to Advisor',
    historySignInPrompt: 'Sign in with Google to save your farming advisories and access them on any phone or computer.',
    historySearchPlaceholder: 'Filter by crop, state, or problem...',
    historyDelete: 'Delete',
    guideTitle: 'Indian Crop, Season & Soil Guide',
    guideSubtitle: 'Quick reference on cropping seasons, soil characteristics, and water-saving methods.',
    guideAskBtn: 'Ask Advisor with this',
    kvkTitle: 'Krishi Vigyan Kendra (KVK) & Farmer Safety',
    kvkSubtitle: 'How local agricultural experts support safe, science-backed farming decisions.',
    accountTitle: 'Farmer Account & Preferences',
    accountSubtitle: 'Sign in with Google to save your consultations and keep your default region ready.',
    signOutBtn: 'Sign Out',
    defaultStateLabel: 'Default State / Region',
    savePrefsBtn: 'Save Preferences',
    savedPrefsMsg: 'Preferences saved.',
    totalSavedLabel: 'Saved Consultations',
    seasons: {
      Kharif: { label: 'Kharif', hint: 'Monsoon (Jun–Oct)' },
      Rabi: { label: 'Rabi', hint: 'Winter (Nov–Mar)' },
      Zaid: { label: 'Zaid', hint: 'Summer (Mar–Jun)' },
    },
    soils: {
      Sandy: 'Sandy',
      Clay: 'Clay',
      Loamy: 'Loamy',
      Black: 'Black',
      'Not Sure': 'Not Sure',
    },
    units: {
      Acres: 'Acres',
      Bigha: 'Bigha',
    },
    waters: {
      Rainfall: 'Rainfall',
      Canal: 'Canal',
      Tubewell: 'Tubewell',
      Drip: 'Drip',
    },
  },
  hi: {
    brandName: 'AI Agriculture Advisor',
    navAdvisor: 'सलाहकार',
    navHistory: 'सहेजी सलाह',
    navGuide: 'फसल गाइड',
    navKvk: 'KVK सहायता',
    signInBtn: 'साइन इन',
    accountBtn: 'खाता',
    resetForm: 'फ़ॉर्म साफ़ करें',
    heroTitle: 'आपके खेत के अनुसार सरल और व्यावहारिक खेती सलाह',
    heroSubtitle:
      'अपना राज्य, मौसम, मिट्टी, पानी का स्रोत और समस्या लिखें — हिंदी या अंग्रेज़ी में आसान चरण-दर-चरण सलाह पाएं।',
    languageLabel: 'भाषा',
    samplesHeading: 'त्वरित परीक्षण उदाहरण (Sample Cases)',
    samplesSubheading: 'किसी भी उदाहरण पर क्लिक करें — फ़ॉर्म अपने आप भर जाएगा और आप तुरंत जांच सकते हैं।',
    formHeading: 'अपने खेत की जानकारी भरें',
    formSubheading: 'जो जानकारी आपके पास है वह भरें। यदि कोई ज़रूरी बात कम होगी, तो सलाहकार एक छोटा सवाल पूछेगा।',
    stateLabel: 'राज्य / क्षेत्र',
    statePlaceholder: 'जैसे: उत्तर प्रदेश, पंजाब, महाराष्ट्र',
    seasonLabel: 'फसल का मौसम (Season)',
    soilLabel: 'मिट्टी का प्रकार',
    cropLabel: 'आप कौन सी फसल उगाते हैं या उगाना चाहते हैं',
    cropPlaceholder: 'जैसे: गेहूं, धान, कपास, टमाटर',
    suggestCropsBtn: 'मेरे लिए फसल सुझाएं',
    suggestCropsActiveNote: 'AI आपके मौसम, मिट्टी और पानी के अनुसार 2–3 उपयुक्त फसलें सुझाएगा।',
    landSizeLabel: 'ज़मीन का आकार',
    landSizePlaceholder: 'जैसे: 2.5',
    waterLabel: 'पानी का मुख्य स्रोत',
    problemLabel: 'आपकी समस्या या प्रश्न',
    problemPlaceholder: 'जैसे: गेहूं की पत्तियां पीली पड़ रही हैं, या पिछले साल कम पैदावार हुई',
    submitBtn: 'खेती की सलाह पाएं',
    submittingBtn: 'सलाह तैयार हो रही है...',
    loadingTitle: 'आपके खेत के लिए व्यावहारिक सलाह तैयार की जा रही है',
    loadingBody: 'मौसम, मिट्टी, सिंचाई की ज़रूरत और सुरक्षित बचाव के तरीके देखे जा रहे हैं...',
    errorTitle: 'सलाह प्राप्त नहीं हो सकी',
    retryBtn: 'दोबारा प्रयास करें',
    emptyTitle: 'आपकी 5-भाग वाली खेती योजना यहाँ दिखेगी',
    emptyBody:
      'बाईं ओर अपने खेत का विवरण भरें — या ऊपर दिए गए उदाहरणों में से कोई एक चुनें — और तुरंत आसान सलाह पाएं।',
    emptySections: [
      '01. फसल सुझाव या फसल देखभाल टिप्स',
      '02. सिंचाई सलाह और पानी बचाने के तरीके',
      '03. मिट्टी और खाद मार्गदर्शन (जैविक विकल्प सहित)',
      '04. आम कीट/रोग के खतरे और सुरक्षित रोकथाम',
      '05. अगले 1–2 हफ्तों के लिए आसान कार्य-सूची',
    ],
    followUpHeading: 'बेहतर सलाह के लिए एक छोटा प्रश्न',
    followUpPlaceholder: 'यहाँ अपना छोटा उत्तर लिखें...',
    followUpSubmit: 'सलाह अपडेट करें',
    section1Title: '01. फसल सुझाव और देखभाल टिप्स',
    section2Title: '02. सिंचाई की सलाह',
    frequencyLabel: 'कितनी बार सिंचाई करें',
    amountLabel: 'कितना पानी दें',
    waterSavingLabel: 'पानी बचाने के उपाय',
    section3Title: '03. मिट्टी और खाद मार्गदर्शन',
    soilNoteLabel: 'मिट्टी की स्थिति',
    organicLabel: 'जैविक खाद के विकल्प',
    nutrientsLabel: 'सामान्य पोषण देखभाल',
    section4Title: '04. आम कीट और रोग के खतरे व बचाव',
    risksLabel: 'ध्यान रखने योग्य आम खतरे',
    preventionLabel: 'सुरक्षित बचाव के उपाय',
    section5Title: '05. अगले कदमों की सरल सूची',
    checklistSub: 'खेत में काम पूरा करने के बाद हर कदम पर टिक लगाएं।',
    copyAdvice: 'कॉपी करें',
    copiedAdvice: 'कॉपी हो गया',
    printAdvice: 'प्रिंट / PDF',
    saveAdvice: 'इतिहास में सहेजें',
    savedAdvice: 'सहेजा गया',
    signInToSave: 'सहेजने के लिए साइन इन करें',
    disclaimerHeading: 'कृषि विज्ञान केंद्र (KVK) सुरक्षा सूचना',
    footerNote:
      'AI Agriculture Advisor · किसानों के लिए सामान्य शैक्षिक मार्गदर्शन। स्थानीय सलाह के लिए हमेशा अपने नजदीकी कृषि विज्ञान केंद्र (KVK) से संपर्क करें।',
    historyTitle: 'सहेजी गई खेती सलाह',
    historySubtitle: 'अपनी पिछली सलाह देखें और अगले कदमों की सूची को ट्रैक करें।',
    historyEmptyTitle: 'अभी कोई सहेजी गई सलाह नहीं है',
    historyEmptyBody: 'सलाहकार पेज पर लॉग इन करके सलाह प्राप्त करें — आपकी सभी योजनाएं यहाँ सहेजी जाएंगी।',
    historyGoAdvisor: 'सलाहकार पेज पर जाएं',
    historySignInPrompt: 'अपनी खेती सलाह सहेजने और किसी भी फ़ोन या कंप्यूटर पर देखने के लिए Google से साइन इन करें।',
    historySearchPlaceholder: 'फसल, राज्य या समस्या से खोजें...',
    historyDelete: 'हटाएं',
    guideTitle: 'भारतीय फसल, मौसम और मिट्टी गाइड',
    guideSubtitle: 'फसल के मौसम, मिट्टी के प्रकार और पानी बचाने के तरीकों की त्वरित जानकारी।',
    guideAskBtn: 'इसके बारे में सलाह लें',
    kvkTitle: 'कृषि विज्ञान केंद्र (KVK) और किसान सुरक्षा',
    kvkSubtitle: 'सुरक्षित और वैज्ञानिक खेती के लिए स्थानीय कृषि विशेषज्ञ आपकी मदद कैसे करते हैं।',
    accountTitle: 'किसान खाता और प्राथमिकताएं',
    accountSubtitle: 'अपनी सलाह सहेजने और अपना डिफ़ॉल्ट राज्य सेट करने के लिए Google से साइन इन करें।',
    signOutBtn: 'साइन आउट',
    defaultStateLabel: 'डिफ़ॉल्ट राज्य / क्षेत्र',
    savePrefsBtn: 'प्राथमिकताएं सहेजें',
    savedPrefsMsg: 'प्राथमिकताएं सहेजी गईं।',
    totalSavedLabel: 'सहेजी गई सलाह',
    seasons: {
      Kharif: { label: 'खरीफ', hint: 'मानसून (जून–अक्टूबर)' },
      Rabi: { label: 'रबी', hint: 'सर्दी (नवंबर–मार्च)' },
      Zaid: { label: 'जायद', hint: 'गर्मी (मार्च–जून)' },
    },
    soils: {
      Sandy: 'रेतीली',
      Clay: 'चिकनी',
      Loamy: 'दोमट',
      Black: 'काली',
      'Not Sure': 'पता नहीं',
    },
    units: {
      Acres: 'एकड़',
      Bigha: 'बीघा',
    },
    waters: {
      Rainfall: 'बारिश',
      Canal: 'नहर',
      Tubewell: 'ट्यूबवेल',
      Drip: 'ड्रिप सिंचाई',
    },
  },
};
