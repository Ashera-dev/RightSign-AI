import type {
  ChatResponse,
  ClauseExplanationResponse,
  ContractAnalysis,
  NegotiationAdviceResponse,
  UploadContractResult,
} from "@/types/contract";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://rightsign-ai.onrender.com";

export class ApiClientError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
  }
}

export function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }
  return fallback;
}

async function parseResponseJson<T>(response: Response): Promise<T> {
  const rawText = await response.text();

  if (!response.ok) {
    let detail = `Request failed with status ${response.status}.`;
    if (rawText) {
      try {
        const parsed = JSON.parse(rawText) as { detail?: unknown; message?: unknown };
        if (typeof parsed.detail === "string" && parsed.detail.trim()) {
          detail = parsed.detail;
        } else if (typeof parsed.message === "string" && parsed.message.trim()) {
          detail = parsed.message;
        }
      } catch {
        // Keep status-based fallback message when error body is not JSON.
      }
    }
    throw new ApiClientError(detail, response.status);
  }

  if (!rawText.trim()) {
    throw new ApiClientError("Server returned an empty response.", response.status);
  }

  try {
    return JSON.parse(rawText) as T;
  } catch {
    throw new ApiClientError("Server returned invalid JSON.", response.status);
  }
}

async function requestJson<T>(
  path: string,
  init: RequestInit,
  networkErrorMessage: string
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, init);
  } catch {
    throw new ApiClientError(networkErrorMessage);
  }

  return parseResponseJson<T>(response);
}

function normalizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);
}

function stripJsonCodeFences(text: string): string {
  const trimmed = text.trim();
  const fenceMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fenceMatch && fenceMatch[1]) {
    return fenceMatch[1].trim();
  }
  return trimmed;
}

/**
 * Parses and validates the `analysis` payload returned by `/upload`.
 * Handles raw JSON strings, fenced markdown JSON blocks, and missing optional fields.
 */
export function parseContractAnalysis(rawAnalysis: unknown): ContractAnalysis {
  let parsed: unknown = rawAnalysis;

  if (typeof rawAnalysis === "string") {
    const cleaned = stripJsonCodeFences(rawAnalysis);
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      const firstBrace = cleaned.indexOf("{");
      const lastBrace = cleaned.lastIndexOf("}");
      if (firstBrace !== -1 && lastBrace > firstBrace) {
        try {
          parsed = JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
        } catch {
          throw new ApiClientError(
            "Unable to parse the contract analysis returned by the server."
          );
        }
      } else {
        throw new ApiClientError(
          "Unable to parse the contract analysis returned by the server."
        );
      }
    }
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new ApiClientError("Contract analysis payload had an unexpected format.");
  }

  const record = parsed as Record<string, unknown>;

  return {
    summary:
      typeof record.summary === "string" && record.summary.trim()
        ? record.summary.trim()
        : "No summary was provided for this contract.",
    risk_score:
      typeof record.risk_score === "string" && record.risk_score.trim()
        ? record.risk_score.trim()
        : "Unknown",
    risks: normalizeStringArray(record.risks),
    rights: normalizeStringArray(record.rights),
    questions: normalizeStringArray(record.questions),
  };
}

export async function uploadContract(file: File): Promise<UploadContractResult> {
  const formData = new FormData();
  formData.append("file", file);

  const data = await requestJson<{
    filename?: unknown;
    analysis?: unknown;
    disclaimer?: unknown;
  }>(
    "/upload",
    {
      method: "POST",
      body: formData,
    },
    "Could not reach the analysis service. Please check your connection and try again."
  );

  return {
    filename:
      typeof data.filename === "string" && data.filename.trim()
        ? data.filename
        : file.name,
    analysis: parseContractAnalysis(data.analysis),
    disclaimer:
      typeof data.disclaimer === "string" && data.disclaimer.trim()
        ? data.disclaimer
        : "This information is educational and not legal advice.",
  };
}

export async function askContractQuestion(question: string): Promise<ChatResponse> {
  const data = await requestJson<{ answer?: unknown }>(
    "/chat",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question }),
    },
    "Could not reach the chat service. Please check your connection and try again."
  );

  if (typeof data.answer !== "string" || !data.answer.trim()) {
    throw new ApiClientError("The server did not return an answer.");
  }

  return { answer: data.answer };
}

export async function explainContractClause(
  clause: string
): Promise<ClauseExplanationResponse> {
  const data = await requestJson<{ explanation?: unknown }>(
    "/explain-clause",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ clause }),
    },
    "Could not reach the clause explainer service. Please check your connection and try again."
  );

  if (typeof data.explanation !== "string" || !data.explanation.trim()) {
    throw new ApiClientError("The server did not return a clause explanation.");
  }

  return { explanation: data.explanation };
}

export async function getNegotiationAdvice(): Promise<NegotiationAdviceResponse> {
  const data = await requestJson<{ advice?: unknown }>(
    "/negotiation-coach",
    {
      method: "POST",
    },
    "Could not reach the negotiation coach service. Please check your connection and try again."
  );

  if (typeof data.advice !== "string" || !data.advice.trim()) {
    throw new ApiClientError("The server did not return negotiation advice.");
  }

  return { advice: data.advice };
}
