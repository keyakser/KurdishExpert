
export interface AnalysisResult {
  correctedText: string;
  changesMade: string[];
  alternatives: string[];
  advice: string;
  isValidKurdish: boolean;
}

export interface AnalysisState {
  data: AnalysisResult | null;
  loading: boolean;
  error: string | null;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  originalText: string;
  result: AnalysisResult;
}
