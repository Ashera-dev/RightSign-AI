"use client";

import { useState } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Card } from "@/components/ui/Card";
import { getErrorMessage, uploadContract } from "@/lib/api";
import type { UploadContractResult } from "@/types/contract";

interface ContractUploadSectionProps {
  onAnalysisSuccess: (result: UploadContractResult) => void;
}

export function ContractUploadSection({
  onAnalysisSuccess,
}: ContractUploadSectionProps) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a PDF employment contract before analysing.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await uploadContract(file);
      onAnalysisSuccess(result);
    } catch (err) {
      setError(getErrorMessage(err, "Contract analysis failed. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <h2 className="text-xl font-semibold text-navy mb-2">
        Upload Employment Contract
      </h2>
      <p className="text-sm text-slate-text mb-4">
        Select a PDF contract to review its summary, risks, rights, and key questions.
      </p>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <input
          type="file"
          accept=".pdf"
          disabled={loading}
          onChange={(e) => {
            setFile(e.target.files?.[0] || null);
            setError(null);
          }}
          className="block w-full text-sm text-slate-text file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border file:border-border-subtle file:text-sm file:font-medium file:bg-surface-muted file:text-navy hover:file:bg-slate-200/70 disabled:opacity-60"
        />

        <button
          type="button"
          onClick={handleUpload}
          disabled={loading}
          className="shrink-0 bg-navy hover:bg-navy-hover text-white font-medium text-sm px-6 py-2.5 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {loading ? "Analysing Contract..." : "Analyse Contract"}
        </button>
      </div>

      {file && !loading && (
        <p className="mt-3 text-xs text-slate-text">
          Selected file: <span className="font-medium text-navy">{file.name}</span>
        </p>
      )}

      {loading && (
        <p className="mt-4 text-sm text-teal font-medium">
          Analysing contract... This may take a moment.
        </p>
      )}

      {error && <AlertBanner variant="error" message={error} className="mt-4" />}
    </Card>
  );
}
