"use client";

import { useState } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { CopyButton } from "@/components/ui/CopyButton";
import { ClauseIcon, SpinnerIcon } from "@/components/ui/Icons";
import { StructuredResponse } from "@/components/ui/StructuredResponse";
import { explainContractClause, getErrorMessage } from "@/lib/api";

const GUIDANCE_POINTS = [
  "Include the complete sentence or paragraph so conditions and exceptions stay intact.",
  "Works well for non-compete, confidentiality, IP ownership, notice period, and bonus terms.",
  "Returns a four-part breakdown: plain meaning, significance, potential risks, and questions to ask.",
];

export function ClauseExplainerSection() {
  const [clause, setClause] = useState("");
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExplain = async () => {
    const trimmed = clause.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    setError(null);

    try {
      const data = await explainContractClause(trimmed);
      setExplanation(data.explanation);
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          "Unable to explain this clause right now. Please try again."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    if (loading) return;
    setClause("");
    setExplanation("");
    setError(null);
  };

  return (
    <div className="space-y-6">
      {/* Tool Header Banner */}
      <section className="bg-surface border border-border-subtle rounded-2xl shadow-xs p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white shadow-xs">
            <ClauseIcon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-navy">
                Clause Explainer
              </h2>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-teal-soft text-teal border border-teal/20">
                Available Anytime
              </span>
            </div>
            <p className="text-sm text-slate-text mt-1 leading-relaxed">
              Paste any legal wording from an offer letter or employment contract to translate it into clear, everyday English.
            </p>
          </div>
        </div>
      </section>

      {/* Responsive Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Clause Input & Guidance */}
        <section
          aria-labelledby="clause-input-heading"
          className="lg:col-span-5 bg-surface border border-border-subtle rounded-2xl shadow-xs p-6 space-y-5"
        >
          <div className="flex items-center justify-between gap-2">
            <h3
              id="clause-input-heading"
              className="text-base font-semibold text-navy"
            >
              Contract Clause Text
            </h3>
            {clause && !loading && (
              <button
                type="button"
                onClick={handleClear}
                className="text-xs font-medium text-slate-text hover:text-navy transition-colors cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          <div>
            <label htmlFor="clause-explainer-textarea" className="sr-only">
              Paste a contract clause to explain
            </label>
            <textarea
              id="clause-explainer-textarea"
              rows={9}
              disabled={loading}
              value={clause}
              onChange={(e) => {
                setClause(e.target.value);
                if (error) setError(null);
              }}
              placeholder={
                "Paste a contract clause here...\n\nFor example, paste a paragraph covering non-solicitation, termination notice, intellectual property, or discretionary bonuses."
              }
              className="w-full rounded-xl border border-border-subtle bg-background/65 focus:bg-surface p-4 text-sm text-navy placeholder:text-slate-text/70 leading-relaxed focus:outline-none focus:ring-2 focus:ring-teal/25 focus:border-teal transition-all disabled:opacity-60"
            />
            <div className="mt-2 flex items-center justify-between text-[11px] text-slate-text">
              <span>Plain text from any agreement</span>
              <span className="tabular-nums">{clause.length} chars</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleExplain}
            disabled={loading || !clause.trim()}
            className="w-full inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-hover text-white font-semibold text-sm px-5 py-3 rounded-lg shadow-xs transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {loading ? (
              <>
                <SpinnerIcon className="w-4 h-4" />
                <span>Explaining Clause...</span>
              </>
            ) : (
              <span>Explain Clause</span>
            )}
          </button>

          {error && <AlertBanner variant="error" message={error} />}

          <div className="pt-4 border-t border-border-subtle space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-text">
              Guidance for Best Results
            </p>
            <ul className="space-y-2 text-xs text-slate-text leading-relaxed">
              {GUIDANCE_POINTS.map((point, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold shrink-0"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Right: Structured Explanation Output */}
        <section
          aria-labelledby="clause-output-heading"
          className="lg:col-span-7 bg-surface border border-border-subtle rounded-2xl shadow-xs p-6 sm:p-7 min-h-[380px] flex flex-col"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border-subtle">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-text">
                Plain-English Breakdown
              </p>
              <h3
                id="clause-output-heading"
                className="text-lg font-semibold text-navy mt-0.5"
              >
                Clause Explanation
              </h3>
            </div>

            {explanation && !loading && (
              <CopyButton
                text={explanation}
                label="Copy Explanation"
                copiedLabel="Copied"
              />
            )}
          </div>

          <div className="flex-1 pt-5">
            {loading ? (
              <div
                role="status"
                aria-live="polite"
                className="h-full min-h-[260px] flex flex-col items-center justify-center text-center px-4 py-10 rounded-xl bg-background/70 border border-border-subtle"
              >
                <SpinnerIcon className="w-7 h-7 text-teal mb-3" />
                <p className="text-sm font-semibold text-navy">
                  Translating clause into plain English...
                </p>
                <p className="text-xs text-slate-text mt-1 max-w-sm leading-relaxed">
                  Organising what the clause means, why it matters, potential risks, and questions to raise.
                </p>
              </div>
            ) : explanation ? (
              <StructuredResponse content={explanation} variant="cards" />
            ) : (
              <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center px-6 py-10 rounded-xl bg-background/60 border border-dashed border-border-subtle">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface border border-border-subtle text-navy mb-3 shadow-xs">
                  <ClauseIcon className="w-5 h-5" />
                </div>
                <p className="text-sm font-semibold text-navy">
                  No clause analysed yet
                </p>
                <p className="text-xs sm:text-sm text-slate-text mt-1.5 max-w-md leading-relaxed">
                  Paste a paragraph from your agreement on the left and click{" "}
                  <strong className="font-semibold text-navy">Explain Clause</strong>{" "}
                  to view a structured breakdown here.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
