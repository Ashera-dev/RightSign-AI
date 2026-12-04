import type { RiskScore } from "@/types/contract";

interface RiskAssessmentCardProps {
  riskScore: RiskScore;
  riskCount: number;
  rightsCount: number;
}

type RiskTier = "low" | "medium" | "high" | "unknown";

interface RiskTheme {
  tier: RiskTier;
  activeSegments: number;
  arcLength: number;
  strokeHex: string;
  cardBorder: string;
  cardBg: string;
  badgeClasses: string;
  scoreTextClasses: string;
  segmentClasses: string;
  guidance: string;
}

const ARC_RADIUS = 44;
const ARC_CIRCUMFERENCE = Math.PI * ARC_RADIUS; // Semi-circle length (~138.23)

function resolveRiskTheme(riskScore: RiskScore): RiskTheme {
  const normalized = riskScore.trim().toLowerCase();

  if (normalized.includes("low")) {
    return {
      tier: "low",
      activeSegments: 1,
      arcLength: ARC_CIRCUMFERENCE * 0.34,
      strokeHex: "#13877D",
      cardBorder: "border-teal/30",
      cardBg: "bg-surface",
      badgeClasses: "bg-teal-soft text-teal border border-teal/25",
      scoreTextClasses: "text-teal",
      segmentClasses: "bg-teal",
      guidance:
        "Fewer risk indicators were flagged. Continue reviewing individual terms before signing.",
    };
  }

  if (normalized.includes("medium") || normalized.includes("moderate")) {
    return {
      tier: "medium",
      activeSegments: 2,
      arcLength: ARC_CIRCUMFERENCE * 0.67,
      strokeHex: "#C9A45C",
      cardBorder: "border-gold/45",
      cardBg: "bg-surface",
      badgeClasses: "bg-gold-soft text-navy border border-gold/40",
      scoreTextClasses: "text-[#9A742B]",
      segmentClasses: "bg-gold",
      guidance:
        "Moderate contractual risks identified. Clarify flagged provisions with your employer.",
    };
  }

  if (normalized.includes("high")) {
    return {
      tier: "high",
      activeSegments: 3,
      arcLength: ARC_CIRCUMFERENCE,
      strokeHex: "#B91C1C",
      cardBorder: "border-red-200",
      cardBg: "bg-surface",
      badgeClasses: "bg-red-50 text-red-700 border border-red-200",
      scoreTextClasses: "text-red-700",
      segmentClasses: "bg-red-600",
      guidance:
        "Elevated risk areas detected. Review each warning carefully and consider negotiating terms.",
    };
  }

  return {
    tier: "unknown",
    activeSegments: 0,
    arcLength: 0,
    strokeHex: "#64748B",
    cardBorder: "border-border-subtle",
    cardBg: "bg-surface",
    badgeClasses: "bg-surface-muted text-navy border border-border-subtle",
    scoreTextClasses: "text-navy",
    segmentClasses: "bg-slate-400",
    guidance: "Risk rating reported from the uploaded contract analysis.",
  };
}

export function RiskAssessmentCard({
  riskScore,
  riskCount,
  rightsCount,
}: RiskAssessmentCardProps) {
  const theme = resolveRiskTheme(riskScore);
  const displayScore = riskScore.trim() || "Unknown";

  return (
    <section
      aria-labelledby="risk-assessment-heading"
      className={`rounded-2xl border ${theme.cardBorder} ${theme.cardBg} shadow-xs p-6 flex flex-col justify-between h-full`}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-text">
              Risk Assessment
            </p>
            <h2
              id="risk-assessment-heading"
              className="text-lg font-semibold text-navy mt-0.5"
            >
              Overall Risk Profile
            </h2>
          </div>

          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${theme.badgeClasses}`}
          >
            {displayScore}
          </span>
        </div>

        {/* Semi-circular Visual Gauge */}
        <div className="mt-5 flex flex-col items-center justify-center rounded-xl bg-background/80 border border-border-subtle px-4 py-5">
          <div className="relative w-36 h-20 flex items-end justify-center">
            <svg
              viewBox="0 0 120 68"
              className="w-full h-full overflow-visible"
              role="img"
              aria-label={`Risk level gauge showing ${displayScore}`}
            >
              {/* Background Track */}
              <path
                d="M 16 60 A 44 44 0 0 1 104 60"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="10"
                strokeLinecap="round"
              />
              {/* Active Severity Arc */}
              {theme.activeSegments > 0 && (
                <path
                  d="M 16 60 A 44 44 0 0 1 104 60"
                  fill="none"
                  stroke={theme.strokeHex}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${theme.arcLength} ${ARC_CIRCUMFERENCE}`}
                />
              )}
            </svg>
            <span
              className={`absolute bottom-0 text-2xl font-bold tracking-tight ${theme.scoreTextClasses}`}
            >
              {displayScore}
            </span>
          </div>

          {/* 3-Tier Segmented Severity Bar */}
          <div className="w-full max-w-[220px] mt-4">
            <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
              {[1, 2, 3].map((segment) => (
                <div
                  key={segment}
                  className={`h-1.5 rounded-full transition-colors ${
                    segment <= theme.activeSegments
                      ? theme.segmentClasses
                      : "bg-border-subtle"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-text mt-1.5">
              <span>Low</span>
              <span>Medium</span>
              <span>High</span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs sm:text-sm text-slate-text leading-relaxed">
          {theme.guidance}
        </p>
      </div>

      {/* Factual Signal Breakdown */}
      <div className="mt-5 pt-4 border-t border-border-subtle grid grid-cols-2 gap-3 text-center">
        <div className="rounded-lg bg-background/70 border border-border-subtle px-3 py-2">
          <p className="text-lg font-bold text-navy">{riskCount}</p>
          <p className="text-[11px] font-medium text-slate-text">
            {riskCount === 1 ? "Risk Flagged" : "Risks Flagged"}
          </p>
        </div>
        <div className="rounded-lg bg-background/70 border border-border-subtle px-3 py-2">
          <p className="text-lg font-bold text-teal">{rightsCount}</p>
          <p className="text-[11px] font-medium text-slate-text">
            {rightsCount === 1 ? "Right Noted" : "Rights Noted"}
          </p>
        </div>
      </div>
    </section>
  );
}
