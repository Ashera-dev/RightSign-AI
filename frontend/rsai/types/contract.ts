export type WorkspaceTab = "overview" | "qa" | "clause" | "negotiation";

export type RiskScore = "Low" | "Medium" | "High" | (string & {});

export interface ContractAnalysis {
  summary: string;
  risk_score: RiskScore;
  risks: string[];
  rights: string[];
  questions: string[];
}

export interface UploadContractResult {
  filename: string;
  analysis: ContractAnalysis;
  disclaimer: string;
}

export interface ChatMessage {
  question: string;
  answer: string;
}

export interface ChatResponse {
  answer: string;
}

export interface ClauseExplanationResponse {
  explanation: string;
}

export interface NegotiationAdviceResponse {
  advice: string;
}
