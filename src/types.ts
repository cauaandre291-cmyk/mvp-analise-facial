export interface FacialFeatures {
  eyeSymmetry: number;
  noseHarmony: number;
  lipProportion: number;
  jawlineDefinition: number;
  cheekboneStructure: number;
  foreheadBalance: number;
}

export interface Recommendation {
  category: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  invasive: boolean;
}

export interface HairstyleSuggestion {
  name: string;
  description: string;
  suitability: number;
}

export interface PotentialInsights {
  currentLevel: 'iniciante' | 'intermediário' | 'avançado' | 'expert';
  improvementAreas: string[];
  strengths: string[];
  nextSteps: string[];
  estimatedGrowth: number;
}

export interface FaceAnalysis {
  beautyScore: number;
  symmetryScore: number;
  proportionScore: number;
  harmonyScore: number;
  potentialScore: number;
  faceShape: 'oval' | 'round' | 'square' | 'heart' | 'diamond' | 'oblong';
  recommendations: Recommendation[];
  hairstyleSuggestions: HairstyleSuggestion[];
  facialFeatures: FacialFeatures;
  potentialInsights: PotentialInsights;
}

export interface AnalysisState {
  status: 'idle' | 'uploading' | 'analyzing' | 'complete';
  imageUrl: string | null;
  analysis: FaceAnalysis | null;
  error: string | null;
}
