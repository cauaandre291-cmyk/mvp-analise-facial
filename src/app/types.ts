export interface FacialAnalysis {
  overallScore: number; // 0-100
  symmetry: number; // 0-100
  proportion: number; // 0-100
  harmony: number; // 0-100
  faceShape: 'oval' | 'round' | 'square' | 'heart' | 'diamond' | 'oblong';
  skinQuality: number; // 0-100
  features: {
    eyes: number;
    nose: number;
    lips: number;
    jawline: number;
  };
  recommendations: string[];
  hairstyleSuggestions: string[];
}

export interface AnalysisState {
  status: 'idle' | 'uploading' | 'analyzing' | 'complete';
  imageUrl: string | null;
  analysis: FacialAnalysis | null;
  error: string | null;
}
