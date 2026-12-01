import type { FarmInput } from '../types/agriculture';

export interface SampleCase {
  id: string;
  titleEn: string;
  titleHi: string;
  subtitleEn: string;
  subtitleHi: string;
  input: Omit<FarmInput, 'language'>;
}

export const SAMPLE_CASES: SampleCase[] = [
  {
    id: 'up-wheat',
    titleEn: 'UP · Rabi Wheat (Yellow Leaves)',
    titleHi: 'यूपी · रबी गेहूं (पीली पत्तियां)',
    subtitleEn: '3 Acres · Loamy · Tubewell',
    subtitleHi: '3 एकड़ · दोमट · ट्यूबवेल',
    input: {
      stateRegion: 'Uttar Pradesh',
      season: 'Rabi',
      soilType: 'Loamy',
      crop: 'Wheat',
      suggestCrop: false,
      landSize: '3',
      landUnit: 'Acres',
      waterSource: 'Tubewell',
      problemOrQuestion:
        'Lower leaves of my 35-day-old wheat crop are turning yellow after the first irrigation.',
    },
  },
  {
    id: 'mh-cotton',
    titleEn: 'Maharashtra · Kharif Cotton',
    titleHi: 'महाराष्ट्र · खरीफ कपास',
    subtitleEn: '4 Acres · Black Soil · Rainfall',
    subtitleHi: '4 एकड़ · काली मिट्टी · बारिश',
    input: {
      stateRegion: 'Maharashtra',
      season: 'Kharif',
      soilType: 'Black',
      crop: 'Cotton',
      suggestCrop: false,
      landSize: '4',
      landUnit: 'Acres',
      waterSource: 'Rainfall',
      problemOrQuestion:
        'Looking for ways to conserve soil moisture during dry spells and protect against bollworm and sucking pests.',
    },
  },
  {
    id: 'rj-zaid-suggest',
    titleEn: 'Rajasthan · Zaid Crop Suggestion',
    titleHi: 'राजस्थान · जायद फसल सुझाव',
    subtitleEn: '5 Bigha · Sandy · Drip',
    subtitleHi: '5 बीघा · रेतीली · ड्रिप',
    input: {
      stateRegion: 'Rajasthan',
      season: 'Zaid',
      soilType: 'Sandy',
      crop: '',
      suggestCrop: true,
      landSize: '5',
      landUnit: 'Bigha',
      waterSource: 'Drip',
      problemOrQuestion:
        'Hot summer ahead with limited water. Which short-duration crop can give steady income?',
    },
  },
  {
    id: 'pb-paddy',
    titleEn: 'Punjab · Kharif Paddy',
    titleHi: 'पंजाब · खरीफ धान',
    subtitleEn: '6 Acres · Clay · Canal + Tubewell',
    subtitleHi: '6 एकड़ · चिकनी · नहर',
    input: {
      stateRegion: 'Punjab',
      season: 'Kharif',
      soilType: 'Clay',
      crop: 'Paddy (Rice)',
      suggestCrop: false,
      landSize: '6',
      landUnit: 'Acres',
      waterSource: 'Canal',
      problemOrQuestion:
        'Want to reduce groundwater use and prevent sheath blight or brown spots on paddy leaves.',
    },
  },
  {
    id: 'br-missing-info',
    titleEn: 'Bihar · Missing Soil Test Case',
    titleHi: 'बिहार · अधूरी जानकारी उदाहरण',
    subtitleEn: '2 Bigha · Not Sure Soil · Follow-up Demo',
    subtitleHi: '2 बीघा · मिट्टी पता नहीं · प्रश्न डेमो',
    input: {
      stateRegion: 'Bihar',
      season: 'Rabi',
      soilType: 'Not Sure',
      crop: 'Mustard',
      suggestCrop: false,
      landSize: '2',
      landUnit: 'Bigha',
      waterSource: 'Rainfall',
      problemOrQuestion: 'Plant growth looks slow and weak.',
    },
  },
];
