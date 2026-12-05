"use client";

import { useState } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { CopyButton } from "@/components/ui/CopyButton";
import {
  FilePdfIcon,
  NegotiationIcon,
  SpinnerIcon,
} from "@/components/ui/Icons";
import { StructuredResponse } from "@/components/ui/StructuredResponse";
import { getErrorMessage, getNegotiationAdvice } from "@/lib/api";

interface NegotiationCoachSectionProps {
  advice: string;
  onAdviceGenerated: (advice: string) => void;
  filename?: string;
}

const COACH_PILLARS = [
  {
    step: "01",
    title: "Clauses to Consider",
    detail: "Highlights specific contract provisions worth discussing before signing.",
  },
  {
    step: "02",
    title: "Practical Rationale",
    detail: "Explains why each term matters and where flexibility is common.",
  },
  {
    step: "03",
    title: "Questions to Ask",
    detail: "Frames constructive questions to open a professional dialogue.",
  },
  {
    step: "04",
    title: "Suggested Wording",
    detail: "Provides clear phrasing you can adapt for email or offer calls.",
  },
];

export function NegotiationCoachSection({
  advice,
  onAdviceGenerated,
  filename,
}: NegotiationCoachSectionProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (loading) return;

    setLoading(true);
    setError(null);

    try {
      const data = await getNegotiationAdvice();
      onAdviceGenerated(data.advice);
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          "Unable to generate negotiation advice right now. Please try again."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Coach Introduction & Primary Action Card */}
      <section
        aria-labelledby="negotiation-coach-heading"
        className="bg-surface border border-border-subtle rounded-2xl shadow-xs p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-soft text-teal border border-teal/20">
              <NegotiationIcon className="w-6 h-6" />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-gold-soft text-navy border border-gold/30">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-gold"
                    aria-hidden="true"
                  />
                  Pre-Signature Strategy
                </span>

                {filename && (
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-surface-muted text-navy border border-border-subtle max-w-[240px]"
                    title={filename}
                  >
                    <FilePdfIcon className="w-3 h-3 text-teal shrink-0" />
                    <span className="truncate">{filename}</span>
                  </span>
                )}
              </div>

              <h2
                id="negotiation-coach-heading"
                className="text-xl sm:text-2xl font-semibold tracking-tight text-navy"
              >
                Negotiation Coach
              </h2>
              <p className="text-sm text-slate-text leading-relaxed max-w-2xl">
                Review your uploaded contract for clauses an employee may wish to negotiate, along with clear reasoning, questions to raise, and suggested wording.
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleGenerate}
              disabled={loading}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-teal hover:bg-teal-hover text-white font-semibold text-sm px-6 py-3 rounded-lg shadow-xs transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? (
                <>
                  <SpinnerIcon className="w-4 h-4" />
                  <span>Generating Advice...</span>
                </>
              ) : advice ? (
                <span>Regenerate Advice</span>
              ) : (
                <span>Generate Negotiation Advice</span>
              )}
            </button>
          </div>
        </div>

        {error && <AlertBanner variant="error" message={error} />}

        {!advice && !loading && (
          <div className="pt-5 border-t border-border-subtle grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {COACH_PILLARS.map((pillar) => (
              <div
                key={pillar.step}
                className="rounded-xl bg-background/75 border border-border-subtle p-4"
              >
                <span className="text-[11px] font-bold text-teal tabular-nums">
                  {pillar.step}
                </span>
                <h3 className="text-sm font-semibold text-navy mt-1">
                  {pillar.title}
                </h3>
                <p className="text-xs text-slate-text mt-1 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Loading Panel */}
      {loading && (
        <section
          role="status"
          aria-live="polite"
          className="bg-surface border border-border-subtle rounded-2xl shadow-xs px-6 py-12 text-center flex flex-col items-center justify-center"
        >
          <SpinnerIcon className="w-7 h-7 text-teal mb-3" />
          <p className="text-sm font-semibold text-navy">
            Preparing negotiation recommendations...
          </p>
          <p className="text-xs sm:text-sm text-slate-text mt-1 max-w-md leading-relaxed">
            Evaluating your uploaded contract for negotiable terms, discussion questions, and constructive employee phrasing.
          </p>
        </section>
      )}

      {/* Structured Negotiation Suggestions */}
      {advice && !loading && (
        <section
          aria-labelledby="negotiation-output-heading"
          className="bg-surface border border-border-subtle rounded-2xl shadow-xs p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border-subtle">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-text">
                Tailored Guidance
              </p>
              <h3
                id="negotiation-output-heading"
                className="text-lg sm:text-xl font-semibold text-navy mt-0.5"
              >
                Negotiation Suggestions
              </h3>
            </div>

            <CopyButton
              text={advice}
              label="Copy Advice"
              copiedLabel="Copied"
            />
          </div>

          <StructuredResponse content={advice} variant="cards" />
        </section>
      )}
    </div>
  );
}
