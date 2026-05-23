export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface MatchCollege {
  collegeName: string;
  district: string;
  stream: string;
  suitabilityScore: number;
  rationale: string;
  cutoffRange: string;
  estimatedFees: string;
}

export interface AdmissionResponse {
  predictedMatches: MatchCollege[];
  advisorThoughts: string;
}

export interface DiseaseReport {
  detectedDisease: string;
  confidence: number;
  severity: "NONE" | "MILD" | "MODERATE" | "SEVERE";
  summaryDescription: string;
  organicManagement: string[];
  irrigationIrrregularity: string;
  soilHealthRehabilitation: string;
  marketImpactForecast: string;
}

export interface CropSpecimen {
  id: string;
  name: string;
  cropType: string;
  conditionName: string;
  icon: string;
  color: string;
  sampleImgDescription: string;
}
