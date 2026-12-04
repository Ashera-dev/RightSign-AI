import { FilePdfIcon } from "@/components/ui/Icons";

interface EmptyToolStateProps {
  title: string;
  description: string;
  onGoToUpload: () => void;
}

export function EmptyToolState({
  title,
  description,
  onGoToUpload,
}: EmptyToolStateProps) {
  return (
    <section className="max-w-xl mx-auto bg-surface border border-border-subtle rounded-2xl shadow-xs px-6 py-10 sm:px-8 sm:py-12 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-muted border border-border-subtle text-navy">
        <FilePdfIcon className="w-6 h-6" />
      </div>

      <h2 className="text-xl font-semibold text-navy">{title}</h2>
      <p className="mt-2 text-sm text-slate-text leading-relaxed">
        {description}
      </p>

      <button
        type="button"
        onClick={onGoToUpload}
        className="mt-6 inline-flex items-center justify-center bg-teal hover:bg-teal-hover text-white font-semibold text-sm px-5 py-2.5 rounded-lg shadow-xs transition-colors cursor-pointer"
      >
        Upload a Contract
      </button>
    </section>
  );
}
