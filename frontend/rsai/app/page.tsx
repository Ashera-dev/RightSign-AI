"use client";

import { useState } from "react";
import { AnalysisOverview } from "@/components/AnalysisOverview";
import { ClauseExplainerSection } from "@/components/ClauseExplainerSection";
import { ContractChatSection } from "@/components/ContractChatSection";
import { ContractUploadSection } from "@/components/ContractUploadSection";
import { NegotiationCoachSection } from "@/components/NegotiationCoachSection";
import type { ChatMessage, UploadContractResult } from "@/types/contract";

export default function Home() {
  const [uploadResult, setUploadResult] = useState<UploadContractResult | null>(
    null
  );
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [negotiationAdvice, setNegotiationAdvice] = useState("");

  const handleAnalysisSuccess = (result: UploadContractResult) => {
    setUploadResult(result);
    setMessages([]);
    setNegotiationAdvice("");
  };

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-navy">
            RightSign AI
          </h1>
          <p className="text-base text-slate-text">
            Understand employment contracts before you sign them.
          </p>
        </header>

        <ContractUploadSection onAnalysisSuccess={handleAnalysisSuccess} />

        {uploadResult && (
          <div className="space-y-8">
            <AnalysisOverview
              filename={uploadResult.filename}
              analysis={uploadResult.analysis}
              disclaimer={uploadResult.disclaimer}
            />

            <ContractChatSection
              messages={messages}
              onNewMessage={(message) =>
                setMessages((prev) => [...prev, message])
              }
            />

            <ClauseExplainerSection />

            <NegotiationCoachSection
              advice={negotiationAdvice}
              onAdviceGenerated={setNegotiationAdvice}
            />
          </div>
        )}
      </div>
    </main>
  );
}
