import { ContractUploadSection } from "@/components/ContractUploadSection";
import {
  ChatIcon,
  NegotiationIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";
import type { UploadContractResult } from "@/types/contract";

interface UploadWorkspaceProps {
  onAnalysisSuccess: (result: UploadContractResult) => void;
}

const HIGHLIGHTS = [
  {
    icon: ShieldCheckIcon,
    title: "Risk & Rights Breakdown",
    description:
      "Get a structured summary, overall risk score, potential pitfalls, and key employee protections.",
  },
  {
    icon: ChatIcon,
    title: "Document-Grounded Q&A",
    description:
      "Ask specific questions about notice periods, compensation, or restrictions based on your PDF.",
  },
  {
    icon: NegotiationIcon,
    title: "Clause & Negotiation Support",
    description:
      "Translate dense legal terms into plain English and prepare balanced negotiation talking points.",
  },
];

export function UploadWorkspace({ onAnalysisSuccess }: UploadWorkspaceProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Editorial Introduction */}
      <div className="lg:col-span-5 space-y-6 lg:pt-2">
        <div className="space-y-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-gold-soft text-navy border border-gold/30">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden="true" />
            Employment Contract Intelligence
          </span>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy leading-[1.15]">
            Understand your contract before you sign.
          </h1>

          <p className="text-sm sm:text-base text-slate-text leading-relaxed">
            Upload an employment agreement to surface hidden risks, clarify your
            rights, and prepare thoughtful questions for your prospective
            employer.
          </p>
        </div>

        <ul className="space-y-4 pt-2 border-t border-border-subtle">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.title} className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-soft text-teal border border-teal/15">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-navy">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-text mt-0.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Drag-and-Drop Upload Card */}
      <div className="lg:col-span-7">
        <ContractUploadSection onAnalysisSuccess={onAnalysisSuccess} />
      </div>
    </div>
  );
}
