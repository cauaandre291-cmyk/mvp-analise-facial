export interface FaceAnalysis {
  beautyScore: number;
  symmetryScore: number;
  proportionScore: number;
  harmonyScore: number;
  potentialScore: number; // Novo: medidor de potencial
  faceShape: 'oval' | 'round' | 'square' | 'heart' | 'diamond' | 'oblong';
  recommendations: Recommendation[];
  hairstyleSuggestions: HairstyleSuggestion[];
  facialFeatures: FacialFeatures;
  potentialInsights: PotentialInsights; // Novo: insights de potencial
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
  imageUrl?: string;
  suitability: number;
}

export interface FacialFeatures {
  eyeSymmetry: number;
  noseHarmony: number;
  lipProportion: number;
  jawlineDefinition: number;
  cheekboneStructure: number;
  foreheadBalance: number;
}

export interface PotentialInsights {
  currentLevel: 'iniciante' | 'intermediário' | 'avançado' | 'expert';
  improvementAreas: string[];
  strengths: string[];
  nextSteps: string[];
  estimatedGrowth: number; // Percentual de crescimento possível
}

export interface AnalysisState {
  isAnalyzing: boolean;
  progress: number;
  result: FaceAnalysis | null;
  error: string | null;
}
