import { AlertBanner } from "@/components/ui/AlertBanner";
import { Card } from "@/components/ui/Card";
import type { ContractAnalysis, RiskScore } from "@/types/contract";

interface AnalysisOverviewProps {
  filename: string;
  analysis: ContractAnalysis;
  disclaimer: string;
}

function getRiskStyles(riskScore: RiskScore): {
  container: string;
  badge: string;
  text: string;
} {
  const normalized = riskScore.toLowerCase();

  if (normalized.includes("low")) {
    return {
      container: "border-teal/30 bg-teal-soft/60",
      badge: "bg-teal text-white",
      text: "text-teal",
    };
  }

  if (normalized.includes("medium") || normalized.includes("moderate")) {
    return {
      container: "border-gold/40 bg-gold-soft",
      badge: "bg-gold text-navy",
      text: "text-navy",
    };
  }

  if (normalized.includes("high")) {
    return {
      container: "border-red-200 bg-red-50/70",
      badge: "bg-red-700 text-white",
      text: "text-red-700",
    };
  }

  return {
    container: "border-border-subtle bg-surface",
    badge: "bg-navy text-white",
    text: "text-navy",
  };
}

export function AnalysisOverview({
  filename,
  analysis,
  disclaimer,
}: AnalysisOverviewProps) {
  const riskStyles = getRiskStyles(analysis.risk_score);

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-text">
        <span>
          Analysed document:{" "}
          <strong className="font-semibold text-navy">{filename}</strong>
        </span>
      </div>

      <Card>
        <h2 className="text-xl font-semibold text-navy mb-3">Contract Summary</h2>
        <p className="text-navy/90 leading-relaxed">{analysis.summary}</p>
      </Card>

      <Card className={riskStyles.container}>
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-navy">Risk Score</h2>
          <span
            className={`text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full ${riskStyles.badge}`}
          >
            {analysis.risk_score}
          </span>
        </div>
        <p className={`text-3xl font-bold mt-2 ${riskStyles.text}`}>
          {analysis.risk_score}
        </p>
      </Card>

      <Card>
        <h2 className="text-xl font-semibold text-navy mb-3">Potential Risks</h2>
        {analysis.risks.length > 0 ? (
          <ul className="list-disc pl-5 space-y-2 text-navy/90">
            {analysis.risks.map((risk, index) => (
              <li key={index}>{risk}</li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-text">No specific risks highlighted.</p>
        )}
      </Card>

      <Card>
        <h2 className="text-xl font-semibold text-navy mb-3">Employee Rights</h2>
        {analysis.rights.length > 0 ? (
          <ul className="list-disc pl-5 space-y-2 text-navy/90">
            {analysis.rights.map((right, index) => (
              <li key={index}>{right}</li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-text">No employee rights listed.</p>
        )}
      </Card>

      <Card>
        <h2 className="text-xl font-semibold text-navy mb-3">Questions To Ask</h2>
        {analysis.questions.length > 0 ? (
          <ul className="list-disc pl-5 space-y-2 text-navy/90">
            {analysis.questions.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-text">No follow-up questions generated.</p>
        )}
      </Card>

      <AlertBanner variant="info" message={disclaimer} />
    </div>
  );
}
