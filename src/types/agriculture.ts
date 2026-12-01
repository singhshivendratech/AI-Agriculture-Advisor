export type Language = 'en' | 'hi';

export type Season = 'Kharif' | 'Rabi' | 'Zaid';

export type SoilType = 'Sandy' | 'Clay' | 'Loamy' | 'Black' | 'Not Sure';

export type LandUnit = 'Acres' | 'Bigha';

export type WaterSource = 'Rainfall' | 'Canal' | 'Tubewell' | 'Drip';

export interface FarmInput {
  stateRegion: string;
  season: Season;
  soilType: SoilType;
  crop: string;
  suggestCrop: boolean;
  landSize: string;
  landUnit: LandUnit;
  waterSource: WaterSource;
  problemOrQuestion: string;
  language: Language;
  followUpAnswer?: string;
  previousFollowUpQuestion?: string;
}

export interface AdvisoryResponse {
  needsFollowUp: boolean;
  followUpQuestion: string | null;
  summaryLine: string;
  cropGuidance: {
    title: string;
    points: string[];
  };
  irrigationAdvice: {
    frequency: string;
    amount: string;
    waterSavingTips: string[];
  };
  soilAndFertilizer: {
    soilNote: string;
    organicOptions: string[];
    generalNutrientTips: string[];
  };
  pestAndDisease: {
    commonRisks: string[];
    preventionSteps: string[];
    safetyNote: string;
  };
  nextStepsChecklist: string[];
  disclaimer: string;
}

export interface SavedConsultation {
  id: string;
  userId: string;
  stateRegion: string;
  season: Season;
  soilType: SoilType;
  crop: string;
  suggestCrop: boolean;
  landSize: string;
  landUnit: LandUnit;
  waterSource: WaterSource;
  problemOrQuestion: string;
  language: Language;
  advisory: AdvisoryResponse;
  checkedSteps: boolean[];
  createdAtMs: number;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  preferredLanguage: Language;
  defaultState?: string;
}
