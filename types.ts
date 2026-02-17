export enum AnalysisState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  READY = 'READY', 
  GENERATING = 'GENERATING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}

export const HISTORICAL_ERAS = [
  'Art Deco', 
  'Victorian', 
  'Georgian', 
  'Edwardian', 
  'Rococo', 
  'Retro', 
  'Mid-Century Modern', 
  'Contemporary', 
  'Minimalist', 
  'Avant-Garde',
  'Bohemian',
  'Industrial',
  'Renaissance',
  'Baroque',
  'Gothic Revival',
  'Nouveau',
  'Tribal / Ethnic',
  'Brutalist'
] as const;

export type HistoricalEra = typeof HISTORICAL_ERAS[number] | string;

export type ConceptType = 'PRODUCT' | 'MODEL';

export type AspectRatio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';

export interface ConceptPrompt {
  label: string;
  text: string;
}

export interface AnalysisResult {
  title: string;
  description: string;
  materials: string[];
  gemstones: string[];
  gemstoneCuts?: string[];
  metalPlating?: string;
  historicalInfluence?: HistoricalEra;
  styleTags: string[];
  productConcepts: ConceptPrompt[];
  modelConcepts: ConceptPrompt[];
}

export type GenerationStatus = 'IDLE' | 'LOADING' | 'SUCCESS' | 'ERROR';

export interface GenerationTask {
  id: string;
  label: string;
  prompt: string;
  status: GenerationStatus;
  imageUrl?: string;
  similarityScore?: number;
  error?: string;
  aspectRatio: AspectRatio;
}

export interface AppState {
  originalImage: string | null; 
  analysisResult: AnalysisResult | null;
  generationTasks: GenerationTask[];
  status: AnalysisState;
  activeTab: ConceptType;
  error?: string;
  comparisonImage: string | null;
  aspectRatio: AspectRatio;
}