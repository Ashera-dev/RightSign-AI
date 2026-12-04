"use client";

import { useState } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Card } from "@/components/ui/Card";
import { explainContractClause, getErrorMessage } from "@/lib/api";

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
        getErrorMessage(err, "Unable to explain this clause right now. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <h2 className="text-xl font-semibold text-navy mb-2">
        Explain A Contract Clause
      </h2>
      <p className="text-sm text-slate-text mb-4">
        Paste any legal clause below for a plain-English explanation of what it means and what to watch for.
      </p>

      <textarea
        rows={6}
        disabled={loading}
        className="w-full border border-border-subtle bg-surface rounded-lg p-3.5 text-sm text-navy placeholder:text-slate-text/70 focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
        value={clause}
        onChange={(e) => setClause(e.target.value)}
        placeholder="Paste a contract clause here..."
      />

      <button
        type="button"
        onClick={handleExplain}
        disabled={loading || !clause.trim()}
        className="mt-4 bg-navy hover:bg-navy-hover text-white font-medium text-sm px-5 py-2.5 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
      >
        {loading ? "Explaining Clause..." : "Explain Clause"}
      </button>

      {error && <AlertBanner variant="error" message={error} className="mt-4" />}

      {explanation && (
        <div className="mt-6 bg-surface-muted border border-border-subtle p-5 rounded-lg">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-navy mb-3">
            Clause Explanation
          </h3>
          <p className="whitespace-pre-wrap text-sm text-navy/90 leading-relaxed">
            {explanation}
          </p>
        </div>
      )}
    </Card>
  );
}
