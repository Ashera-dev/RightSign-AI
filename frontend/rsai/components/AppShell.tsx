"use client";

import type { ReactNode } from "react";
import {
  BrandMark,
  ChatIcon,
  ClauseIcon,
  FilePdfIcon,
  NegotiationIcon,
  OverviewIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";
import type { WorkspaceTab } from "@/types/contract";

interface NavItem {
  id: WorkspaceTab;
  label: string;
  shortLabel: string;
  requiresContract: boolean;
  icon: typeof OverviewIcon;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: "overview",
    label: "Overview",
    shortLabel: "Overview",
    requiresContract: false,
    icon: OverviewIcon,
  },
  {
    id: "qa",
    label: "Contract Q&A",
    shortLabel: "Q&A",
    requiresContract: true,
    icon: ChatIcon,
  },
  {
    id: "clause",
    label: "Clause Explainer",
    shortLabel: "Clauses",
    requiresContract: false,
    icon: ClauseIcon,
  },
  {
    id: "negotiation",
    label: "Negotiation Coach",
    shortLabel: "Negotiate",
    requiresContract: true,
    icon: NegotiationIcon,
  },
];

interface AppShellProps {
  activeTab: WorkspaceTab;
  onTabChange: (tab: WorkspaceTab) => void;
  activeFilename?: string | null;
  hasAnalysis: boolean;
  messageCount: number;
  isReplacingContract: boolean;
  onStartReplaceContract: () => void;
  onCancelReplaceContract: () => void;
  children: ReactNode;
}

export function AppShell({
  activeTab,
  onTabChange,
  activeFilename,
  hasAnalysis,
  messageCount,
  isReplacingContract,
  onStartReplaceContract,
  onCancelReplaceContract,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Top Application Header */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 py-3.5 sm:py-4">
            {/* Brand Identity */}
            <button
              type="button"
              onClick={() => {
                if (isReplacingContract) onCancelReplaceContract();
                onTabChange("overview");
              }}
              className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal/40 rounded-lg"
            >
              <BrandMark className="w-9 h-9 shrink-0 shadow-xs transition-transform group-hover:scale-[1.02]" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg sm:text-xl font-bold tracking-tight text-navy">
                    RightSign AI
                  </span>
                  <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-gold-soft text-navy border border-gold/30">
                    Contract Review
                  </span>
                </div>
                <p className="text-xs text-slate-text hidden sm:block">
                  Employment Contract Intelligence
                </p>
              </div>
            </button>

            {/* Right Status & Contract Actions */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              {hasAnalysis && activeFilename ? (
                <>
                  <div
                    className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-muted border border-border-subtle max-w-[260px]"
                    title={activeFilename}
                  >
                    <FilePdfIcon className="w-4 h-4 text-teal shrink-0" />
                    <span className="text-xs font-medium text-navy truncate">
                      {activeFilename}
                    </span>
                  </div>

                  {isReplacingContract ? (
                    <button
                      type="button"
                      onClick={onCancelReplaceContract}
                      className="text-xs sm:text-sm font-medium text-navy bg-surface border border-border-subtle hover:bg-surface-muted px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
                    >
                      Back to Analysis
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onStartReplaceContract}
                      className="text-xs sm:text-sm font-medium text-white bg-navy hover:bg-navy-hover px-3.5 py-2 rounded-lg transition-colors shadow-xs cursor-pointer"
                    >
                      Upload New Contract
                    </button>
                  )}
                </>
              ) : (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-soft/70 border border-teal/20 text-xs font-medium text-navy">
                  <ShieldCheckIcon className="w-3.5 h-3.5 text-teal shrink-0" />
                  <span>Educational Review</span>
                </div>
              )}
            </div>
          </div>

          {/* Workspace Navigation Bar */}
          <nav
            aria-label="Workspace sections"
            role="tablist"
            className="-mb-px flex items-center gap-1 sm:gap-2 overflow-x-auto pb-0.5 sm:pb-0"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = !isReplacingContract && activeTab === item.id;
              const isLocked = item.requiresContract && !hasAnalysis;

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    if (isReplacingContract) {
                      onCancelReplaceContract();
                    }
                    onTabChange(item.id);
                  }}
                  className={`relative shrink-0 inline-flex items-center gap-2 px-3.5 sm:px-4 py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-teal/40 rounded-t-md ${
                    isActive
                      ? "border-teal text-navy bg-background/60"
                      : isLocked
                        ? "border-transparent text-slate-text/70 hover:text-navy/80 hover:border-border-subtle"
                        : "border-transparent text-slate-text hover:text-navy hover:border-border-subtle"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-teal" : "text-current"
                    }`}
                  />
                  <span className="hidden sm:inline">{item.label}</span>
                  <span className="sm:hidden">{item.shortLabel}</span>

                  {item.id === "qa" && messageCount > 0 && (
                    <span className="ml-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-[11px] font-semibold bg-teal-soft text-teal">
                      {messageCount}
                    </span>
                  )}

                  {isLocked && (
                    <span
                      className="hidden md:inline-block w-1.5 h-1.5 rounded-full bg-gold/70"
                      title="Upload a contract first to unlock"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Workspace Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {children}
      </main>

      {/* Subtle Editorial Footer */}
      <footer className="border-t border-border-subtle bg-surface/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-text">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-navy">RightSign AI</span>
            <span aria-hidden="true">·</span>
            <span>Clarity before you sign.</span>
          </div>
          <p>
            Educational contract analysis only — not legal advice. Consult a qualified attorney for formal counsel.
          </p>
        </div>
      </footer>
    </div>
  );
}
