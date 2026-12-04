import { RiskAssessmentCard } from "@/components/RiskAssessmentCard";
import { AlertBanner } from "@/components/ui/AlertBanner";
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  FilePdfIcon,
  HelpCircleIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";
import type { ContractAnalysis } from "@/types/contract";

interface AnalysisOverviewProps {
  filename: string;
  analysis: ContractAnalysis;
  disclaimer: string;
  onSelectQuestion: (question: string) => void;
}

export function AnalysisOverview({
  filename,
  analysis,
  disclaimer,
  onSelectQuestion,
}: AnalysisOverviewProps) {
  const safeFilename = filename.trim() || "Uploaded Contract.pdf";
  const safeSummary =
    analysis.summary?.trim() || "No summary was provided for this contract.";
  const risks = Array.isArray(analysis.risks) ? analysis.risks : [];
  const rights = Array.isArray(analysis.rights) ? analysis.rights : [];
  const questions = Array.isArray(analysis.questions) ? analysis.questions : [];
  const safeDisclaimer =
    disclaimer?.trim() ||
    "This information is educational and not legal advice.";
  const summaryParagraphs = safeSummary
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <div className="space-y-8">
      {/* Top Intelligence Grid: Executive Summary + Risk Assessment */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Executive Contract Overview */}
        <section
          aria-labelledby="contract-summary-heading"
          className="lg:col-span-8 bg-surface border border-border-subtle rounded-2xl shadow-xs p-6 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <div className="flex flex-wrap items-start sm:items-center justify-between gap-3 pb-5 border-b border-border-subtle">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-gold-soft text-navy border border-gold/30 shrink-0">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-gold"
                  aria-hidden="true"
                />
                Contract Intelligence Report
              </span>

              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-muted border border-border-subtle max-w-full"
                title={safeFilename}
              >
                <FilePdfIcon className="w-4 h-4 text-teal shrink-0" />
                <span className="text-xs font-medium text-navy [overflow-wrap:anywhere] leading-snug">
                  {safeFilename}
                </span>
                <span className="text-[11px] font-semibold text-teal bg-teal-soft px-2 py-0.5 rounded-full shrink-0">
                  Analysed
                </span>
              </div>
            </div>

            <div className="mt-6 pb-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-text">
                Executive Summary
              </p>
              <h2
                id="contract-summary-heading"
                className="text-xl sm:text-2xl font-semibold tracking-tight text-navy mt-1"
              >
                Contract Overview
              </h2>
              <div className="mt-4 max-w-[68ch] space-y-3 text-[15px] sm:text-base text-navy/90 leading-[1.75]">
                {summaryParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Factual Document Metadata Strip */}
          <dl className="mt-6 pt-5 border-t border-border-subtle grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="sm:col-span-2 rounded-xl bg-background/80 border border-border-subtle px-4 py-3">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-text">
                Document Filename
              </dt>
              <dd
                className="mt-1 text-sm font-semibold text-navy [overflow-wrap:anywhere] leading-snug"
                title={safeFilename}
              >
                {safeFilename}
              </dd>
            </div>

            <div className="rounded-xl bg-background/80 border border-border-subtle px-4 py-3">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-text">
                Format &amp; Scope
              </dt>
              <dd className="mt-1 text-sm font-semibold text-navy">
                PDF · First 3,000 chars
              </dd>
            </div>

            <div className="rounded-xl bg-background/80 border border-border-subtle px-4 py-3">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-text">
                Follow-Up Prompts
              </dt>
              <dd className="mt-1 text-sm font-semibold text-teal">
                {questions.length}{" "}
                {questions.length === 1 ? "question ready" : "questions ready"}
              </dd>
            </div>
          </dl>
        </section>

        {/* Semantic Risk Assessment Gauge */}
        <div className="lg:col-span-4">
          <RiskAssessmentCard
            riskScore={analysis.risk_score}
            riskCount={risks.length}
            rightsCount={rights.length}
          />
        </div>
      </div>

      {/* Potential Risks Section */}
      <section aria-labelledby="potential-risks-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-[#9A742B] border border-gold/35">
              <AlertTriangleIcon className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h2
                  id="potential-risks-heading"
                  className="text-lg sm:text-xl font-semibold tracking-tight text-navy"
                >
                  Potential Risks
                </h2>
                <span className="inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full text-xs font-semibold bg-gold-soft text-navy border border-gold/30">
                  {risks.length}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-text mt-0.5">
                Clauses or obligations that warrant careful attention before you sign.
              </p>
            </div>
          </div>
        </div>

        {risks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {risks.map((risk, index) => (
              <article
                key={index}
                className="bg-surface border border-border-subtle rounded-xl shadow-xs p-4 sm:p-5 flex items-start gap-3.5 hover:border-gold/50 transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gold-soft text-[#8A6924] border border-gold/35 text-xs font-bold tabular-nums"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8A6924]">
                    <AlertTriangleIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>Risk Item</span>
                  </div>
                  <p className="mt-1.5 text-sm sm:text-[15px] text-navy/90 leading-relaxed">
                    {risk}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-surface border border-border-subtle rounded-xl p-6 text-sm text-slate-text">
            No specific risks were highlighted for this contract.
          </div>
        )}
      </section>

      {/* Employee Rights Section */}
      <section aria-labelledby="employee-rights-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-soft text-teal border border-teal/20">
              <ShieldCheckIcon className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h2
                  id="employee-rights-heading"
                  className="text-lg sm:text-xl font-semibold tracking-tight text-navy"
                >
                  Employee Rights
                </h2>
                <span className="inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full text-xs font-semibold bg-teal-soft text-teal border border-teal/20">
                  {rights.length}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-text mt-0.5">
                Protections, entitlements, and favourable terms identified in your agreement.
              </p>
            </div>
          </div>
        </div>

        {rights.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rights.map((right, index) => (
              <article
                key={index}
                className="bg-surface border border-border-subtle rounded-xl shadow-xs p-4 sm:p-5 flex items-start gap-3.5 hover:border-teal/40 transition-colors"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-soft text-teal border border-teal/20 mt-0.5">
                  <CheckCircleIcon className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-teal">
                    Employee Protection
                  </p>
                  <p className="mt-1.5 text-sm sm:text-[15px] text-navy/90 leading-relaxed">
                    {right}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-surface border border-border-subtle rounded-xl p-6 text-sm text-slate-text">
            No specific employee rights were listed in the analysis.
          </div>
        )}
      </section>

      {/* Interactive Questions to Ask Section */}
      <section aria-labelledby="questions-to-ask-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-navy border border-border-subtle">
              <HelpCircleIcon className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h2
                  id="questions-to-ask-heading"
                  className="text-lg sm:text-xl font-semibold tracking-tight text-navy"
                >
                  Questions to Ask
                </h2>
                <span className="inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full text-xs font-semibold bg-surface-muted text-navy border border-border-subtle">
                  {questions.length}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-text mt-0.5">
                Select a suggested question to prepare it directly in Contract Q&amp;A.
              </p>
            </div>
          </div>
        </div>

        {questions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {questions.map((item, index) => (
              <button
                key={index}
                type="button"
                onClick={() => onSelectQuestion(item)}
                className="group text-left bg-surface border border-border-subtle hover:border-teal/55 hover:bg-teal-soft/15 rounded-xl shadow-xs p-4 sm:p-5 transition-all flex flex-col justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal/40"
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex shrink-0 items-center justify-center px-2 py-0.5 rounded-md bg-surface-muted border border-border-subtle text-[11px] font-semibold text-navy tabular-nums">
                    Q{index + 1}
                  </span>
                  <p className="text-sm sm:text-[15px] font-medium text-navy leading-relaxed">
                    {item}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-1.5 text-xs font-semibold text-teal pt-2 border-t border-border-subtle/70">
                  <span>Ask in Contract Q&amp;A</span>
                  <ArrowRightIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="bg-surface border border-border-subtle rounded-xl p-6 text-sm text-slate-text">
            No follow-up questions were generated for this contract.
          </div>
        )}
      </section>

      {/* Educational Disclaimer */}
      <AlertBanner variant="info" message={safeDisclaimer} />
    </div>
  );
}
