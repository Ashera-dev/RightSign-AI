"use client";

import {
  useRef,
  useState,
  type DragEvent,
  type KeyboardEvent,
} from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import {
  CheckCircleIcon,
  FilePdfIcon,
  ShieldCheckIcon,
  SpinnerIcon,
  UploadCloudIcon,
} from "@/components/ui/Icons";
import { getErrorMessage, uploadContract } from "@/lib/api";
import type { UploadContractResult } from "@/types/contract";

interface ContractUploadSectionProps {
  onAnalysisSuccess: (result: UploadContractResult) => void;
  onCancel?: () => void;
  title?: string;
  subtitle?: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function validatePdfFile(candidate: File): string | null {
  const isPdfMime = candidate.type === "application/pdf";
  const isPdfExtension = candidate.name.toLowerCase().endsWith(".pdf");

  if (!isPdfMime && !isPdfExtension) {
    return "Only PDF documents (.pdf) are supported. Please select a valid PDF contract.";
  }

  if (candidate.size === 0) {
    return "The selected PDF file appears to be empty. Please choose another file.";
  }

  return null;
}

export function ContractUploadSection({
  onAnalysisSuccess,
  onCancel,
  title = "Upload Employment Contract",
  subtitle = "Drop your PDF employment agreement below for an instant, plain-English risk and rights review.",
}: ContractUploadSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectFile = (candidate: File | null) => {
    if (!candidate) return;

    const validationError = validatePdfFile(candidate);
    if (validationError) {
      setError(validationError);
      return;
    }

    setFile(candidate);
    setError(null);
  };

  const handleOpenPicker = () => {
    if (loading) return;
    fileInputRef.current?.click();
  };

  const handleClearFile = () => {
    if (loading) return;
    setFile(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!loading) {
      setIsDragging(true);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!loading && !isDragging) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (loading) return;

    const droppedFile = e.dataTransfer.files?.[0] || null;
    selectFile(droppedFile);
  };

  const handleDropzoneKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleOpenPicker();
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select or drop a PDF employment contract before analysing.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await uploadContract(file);
      onAnalysisSuccess(result);
    } catch (err) {
      setError(
        getErrorMessage(err, "Contract analysis failed. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-surface border border-border-subtle rounded-2xl shadow-sm p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-navy">
            {title}
          </h2>
          <p className="text-sm text-slate-text mt-1 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {onCancel && !loading && (
          <button
            type="button"
            onClick={onCancel}
            className="shrink-0 text-xs sm:text-sm font-medium text-slate-text hover:text-navy px-3 py-1.5 rounded-lg border border-border-subtle hover:bg-surface-muted transition-colors cursor-pointer"
          >
            Cancel
          </button>
        )}
      </div>

      {/* Hidden accessible file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,application/pdf"
        disabled={loading}
        aria-label="Choose PDF employment contract"
        className="sr-only"
        onChange={(e) => {
          selectFile(e.target.files?.[0] || null);
        }}
      />

      {/* Drag-and-drop zone (or Selected File Card) */}
      {!file ? (
        <div
          role="button"
          tabIndex={loading ? -1 : 0}
          aria-disabled={loading}
          onClick={handleOpenPicker}
          onKeyDown={handleDropzoneKeyDown}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`group relative rounded-xl border-2 border-dashed px-6 py-10 sm:py-12 text-center transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal/40 ${
            isDragging
              ? "border-teal bg-teal-soft/50 ring-4 ring-teal/10"
              : "border-border-subtle bg-background/60 hover:border-teal/60 hover:bg-teal-soft/25"
          }`}
        >
          <div
            className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border transition-colors ${
              isDragging
                ? "bg-teal text-white border-teal"
                : "bg-surface text-navy border-border-subtle shadow-xs group-hover:border-teal/40 group-hover:text-teal"
            }`}
          >
            <UploadCloudIcon className="w-6 h-6" />
          </div>

          <p className="text-base font-semibold text-navy">
            {isDragging
              ? "Drop your PDF contract here"
              : "Drag and drop your PDF contract"}
          </p>
          <p className="mt-1.5 text-sm text-slate-text">
            or{" "}
            <span className="font-semibold text-teal underline underline-offset-4 decoration-teal/40 group-hover:decoration-teal">
              browse from your device
            </span>
          </p>

          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-text">
            <span className="inline-flex items-center gap-1.5">
              <FilePdfIcon className="w-3.5 h-3.5 text-navy/70" />
              PDF format (.pdf)
            </span>
            <span aria-hidden="true" className="text-border-subtle">
              |
            </span>
            <span>First 3,000 characters analysed</span>
          </div>
        </div>
      ) : (
        <div
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`rounded-xl border p-4 sm:p-5 transition-all ${
            isDragging
              ? "border-teal bg-teal-soft/40 ring-2 ring-teal/15"
              : "border-border-subtle bg-background/70"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white shadow-xs">
                <FilePdfIcon className="w-5 h-5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p
                    className="text-sm font-semibold text-navy truncate max-w-[260px] sm:max-w-sm"
                    title={file.name}
                  >
                    {file.name}
                  </p>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-teal-soft text-teal">
                    <CheckCircleIcon className="w-3 h-3" />
                    Ready
                  </span>
                </div>
                <p className="text-xs text-slate-text mt-1">
                  PDF Document · {formatFileSize(file.size)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleOpenPicker}
                disabled={loading}
                className="text-xs font-medium text-navy bg-surface border border-border-subtle hover:bg-surface-muted px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                Replace
              </button>
              <button
                type="button"
                onClick={handleClearFile}
                disabled={loading}
                className="text-xs font-medium text-slate-text hover:text-red-700 bg-surface border border-border-subtle hover:border-red-200 hover:bg-red-50/50 px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>

          {loading ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 rounded-lg border border-teal/25 bg-teal-soft/50 px-4 py-3.5 flex items-start gap-3"
            >
              <SpinnerIcon className="w-5 h-5 text-teal shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-navy">
                  Analysing contract...
                </p>
                <p className="text-xs text-slate-text mt-0.5 leading-relaxed">
                  Reviewing clauses, calculating risk level, and identifying employee rights and key questions. This can take a few moments.
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-border-subtle">
              <p className="text-xs text-slate-text inline-flex items-center gap-1.5">
                <ShieldCheckIcon className="w-3.5 h-3.5 text-teal shrink-0" />
                <span>You can drop another PDF anytime to replace this file.</span>
              </p>

              <button
                type="button"
                onClick={handleUpload}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal hover:bg-teal-hover text-white font-semibold text-sm px-6 py-2.5 rounded-lg shadow-xs transition-colors cursor-pointer"
              >
                Analyse Contract
              </button>
            </div>
          )}
        </div>
      )}

      {error && <AlertBanner variant="error" message={error} className="mt-4" />}
    </section>
  );
}
