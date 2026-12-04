"use client";

import { useState } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Card } from "@/components/ui/Card";
import { getErrorMessage, getNegotiationAdvice } from "@/lib/api";

interface NegotiationCoachSectionProps {
  advice: string;
  onAdviceGenerated: (advice: string) => void;
}

export function NegotiationCoachSection({
  advice,
  onAdviceGenerated,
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
    <Card>
      <h2 className="text-xl font-semibold text-navy mb-2">Negotiation Coach</h2>
      <p className="text-sm text-slate-text mb-4">
        Generate suggestions for clauses that may be worth negotiating before signing.
      </p>

      <button
        type="button"
        onClick={handleGenerate}
        disabled={loading}
        className="bg-teal hover:bg-teal-hover text-white font-medium text-sm px-5 py-2.5 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
      >
        {loading ? "Generating Advice..." : "Generate Negotiation Advice"}
      </button>

      {error && <AlertBanner variant="error" message={error} className="mt-4" />}

      {advice && (
        <div className="mt-6 bg-surface-muted border border-border-subtle p-5 rounded-lg">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-navy mb-3">
            Negotiation Suggestions
          </h3>
          <p className="whitespace-pre-wrap text-sm text-navy/90 leading-relaxed">
            {advice}
          </p>
        </div>
      )}
    </Card>
  );
}
