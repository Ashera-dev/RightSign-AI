"use client";

import { useState } from "react";
import { AnalysisOverview } from "@/components/AnalysisOverview";
import { AppShell } from "@/components/AppShell";
import { ClauseExplainerSection } from "@/components/ClauseExplainerSection";
import { ContractChatSection } from "@/components/ContractChatSection";
import { ContractUploadSection } from "@/components/ContractUploadSection";
import { EmptyToolState } from "@/components/EmptyToolState";
import { NegotiationCoachSection } from "@/components/NegotiationCoachSection";
import { UploadWorkspace } from "@/components/UploadWorkspace";
import type {
  ChatMessage,
  UploadContractResult,
  WorkspaceTab,
} from "@/types/contract";

export default function Home() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("overview");
  const [uploadResult, setUploadResult] = useState<UploadContractResult | null>(
    null
  );
  const [isReplacingContract, setIsReplacingContract] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [chatQuestion, setChatQuestion] = useState("");
  const [negotiationAdvice, setNegotiationAdvice] = useState("");

  const handleAnalysisSuccess = (result: UploadContractResult) => {
    setUploadResult(result);
    setMessages([]);
    setChatQuestion("");
    setNegotiationAdvice("");
    setIsReplacingContract(false);
    setActiveTab("overview");
  };

  const handleSelectQuestion = (selectedQuestion: string) => {
    setChatQuestion(selectedQuestion);
    setActiveTab("qa");
  };

  const handleGoToUpload = () => {
    setActiveTab("overview");
    if (uploadResult) {
      setIsReplacingContract(true);
    }
  };

  return (
    <AppShell
      activeTab={activeTab}
      onTabChange={setActiveTab}
      activeFilename={uploadResult?.filename}
      hasAnalysis={Boolean(uploadResult)}
      messageCount={messages.length}
      isReplacingContract={isReplacingContract}
      onStartReplaceContract={() => setIsReplacingContract(true)}
      onCancelReplaceContract={() => setIsReplacingContract(false)}
    >
      {isReplacingContract ? (
        <div className="max-w-2xl mx-auto">
          <ContractUploadSection
            title="Upload a New Contract"
            subtitle="Replace your current document with another PDF employment contract. Your existing analysis remains available if you cancel."
            onAnalysisSuccess={handleAnalysisSuccess}
            onCancel={() => setIsReplacingContract(false)}
          />
        </div>
      ) : (
        <>
          {activeTab === "overview" &&
            (uploadResult ? (
              <AnalysisOverview
                filename={uploadResult.filename}
                analysis={uploadResult.analysis}
                disclaimer={uploadResult.disclaimer}
                onSelectQuestion={handleSelectQuestion}
              />
            ) : (
              <UploadWorkspace onAnalysisSuccess={handleAnalysisSuccess} />
            ))}

          {activeTab === "qa" &&
            (uploadResult ? (
              <ContractChatSection
                messages={messages}
                onNewMessage={(message) =>
                  setMessages((prev) => [...prev, message])
                }
                question={chatQuestion}
                onQuestionChange={setChatQuestion}
                filename={uploadResult.filename}
                suggestedQuestions={uploadResult.analysis.questions}
              />
            ) : (
              <EmptyToolState
                title="Upload a contract to start Q&A"
                description="Once you upload your PDF employment agreement, you can ask targeted questions and receive answers grounded directly in your document."
                onGoToUpload={handleGoToUpload}
              />
            ))}

          {activeTab === "clause" && <ClauseExplainerSection />}

          {activeTab === "negotiation" &&
            (uploadResult ? (
              <NegotiationCoachSection
                advice={negotiationAdvice}
                onAdviceGenerated={setNegotiationAdvice}
                filename={uploadResult.filename}
              />
            ) : (
              <EmptyToolState
                title="Upload a contract to unlock Negotiation Coach"
                description="Upload your employment contract first so RightSign AI can identify clauses worth negotiating and suggest constructive wording."
                onGoToUpload={handleGoToUpload}
              />
            ))}
        </>
      )}
    </AppShell>
  );
}
