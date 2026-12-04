"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import {
  BrandMark,
  ChatIcon,
  FilePdfIcon,
  SendIcon,
  SpinnerIcon,
} from "@/components/ui/Icons";
import { StructuredResponse } from "@/components/ui/StructuredResponse";
import { askContractQuestion, getErrorMessage } from "@/lib/api";
import type { ChatMessage } from "@/types/contract";

interface ContractChatSectionProps {
  messages: ChatMessage[];
  onNewMessage: (message: ChatMessage) => void;
  question: string;
  onQuestionChange: (value: string) => void;
  filename?: string;
  suggestedQuestions?: string[];
}

const FALLBACK_STARTER_PROMPTS = [
  "What notice period applies if either party ends this contract?",
  "Can my employer change my salary, hours, or duties?",
  "Are there any non-compete or post-employment restrictions?",
];

export function ContractChatSection({
  messages,
  onNewMessage,
  question,
  onQuestionChange,
  filename,
  suggestedQuestions = [],
}: ContractChatSectionProps) {
  const [loading, setLoading] = useState(false);
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const threadEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length > 0 || loading) {
      threadEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [messages.length, loading]);

  const starters =
    suggestedQuestions.length > 0
      ? suggestedQuestions.slice(0, 4)
      : FALLBACK_STARTER_PROMPTS;

  const submitQuestion = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    setPendingQuestion(trimmed);
    setError(null);
    onQuestionChange("");

    try {
      const data = await askContractQuestion(trimmed);
      onNewMessage({
        question: trimmed,
        answer: data.answer,
      });
    } catch (err) {
      // Restore failed question in the composer for easy editing/retry
      onQuestionChange(trimmed);
      setError(
        getErrorMessage(
          err,
          "Unable to get an answer right now. Please try again."
        )
      );
    } finally {
      setPendingQuestion(null);
      setLoading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await submitQuestion(question);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void submitQuestion(question);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <section
        aria-labelledby="contract-qa-heading"
        className="bg-surface border border-border-subtle rounded-2xl shadow-xs overflow-hidden flex flex-col"
      >
        {/* Top Tool Header */}
        <div className="px-6 py-5 border-b border-border-subtle flex flex-wrap items-center justify-between gap-3 bg-surface">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-soft text-teal border border-teal/20">
              <ChatIcon className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="contract-qa-heading"
                className="text-lg sm:text-xl font-semibold tracking-tight text-navy"
              >
                Contract Q&amp;A
              </h2>
              <p className="text-xs sm:text-sm text-slate-text">
                Ask specific questions grounded directly in your uploaded agreement.
              </p>
            </div>
          </div>

          {filename && (
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-muted border border-border-subtle max-w-full"
              title={filename}
            >
              <FilePdfIcon className="w-3.5 h-3.5 text-teal shrink-0" />
              <span className="text-xs font-medium text-navy truncate max-w-[180px] sm:max-w-[240px]">
                {filename}
              </span>
            </div>
          )}
        </div>

        {/* Conversation Thread */}
        <div className="bg-background/55 px-4 sm:px-6 py-6 space-y-6 min-h-[300px] max-h-[580px] overflow-y-auto">
          {messages.length === 0 && !loading ? (
            <div className="py-4 sm:py-6 max-w-2xl mx-auto text-center space-y-5">
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-navy">
                  Start a conversation with your contract
                </p>
                <p className="text-xs sm:text-sm text-slate-text leading-relaxed">
                  Ask anything about compensation, termination, notice periods, or restrictions — or choose a suggested prompt below.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
                {starters.map((prompt, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => void submitQuestion(prompt)}
                    disabled={loading}
                    className="group rounded-xl border border-border-subtle bg-surface hover:border-teal/50 hover:bg-teal-soft/20 px-4 py-3 text-xs sm:text-sm font-medium text-navy transition-all text-left cursor-pointer disabled:opacity-50"
                  >
                    <span className="text-teal font-semibold mr-1.5">→</span>
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {messages.map((message, index) => (
                <div key={index} className="space-y-3.5">
                  {/* User Bubble */}
                  <div className="flex justify-end">
                    <div className="max-w-[88%] sm:max-w-[75%] space-y-1 flex flex-col items-end">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-text px-1">
                        You
                      </span>
                      <div className="rounded-2xl rounded-br-sm bg-navy text-white px-4 py-3 text-sm sm:text-[15px] leading-relaxed shadow-xs">
                        {message.question}
                      </div>
                    </div>
                  </div>

                  {/* AI Bubble */}
                  <div className="flex justify-start">
                    <div className="max-w-[95%] sm:max-w-[85%] space-y-1.5">
                      <div className="inline-flex items-center gap-2 px-1">
                        <BrandMark className="w-4 h-4 rounded-sm" />
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-teal">
                          RightSign AI
                        </span>
                      </div>
                      <div className="rounded-2xl rounded-bl-sm bg-surface border border-border-subtle px-4 sm:px-5 py-3.5 shadow-xs">
                        <StructuredResponse
                          content={message.answer}
                          variant="prose"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* In-flight Question & Loading Indicator */}
              {loading && pendingQuestion && (
                <div className="space-y-3.5">
                  <div className="flex justify-end">
                    <div className="max-w-[88%] sm:max-w-[75%] space-y-1 flex flex-col items-end">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-text px-1">
                        You
                      </span>
                      <div className="rounded-2xl rounded-br-sm bg-navy text-white px-4 py-3 text-sm sm:text-[15px] leading-relaxed shadow-xs">
                        {pendingQuestion}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-start">
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-2 px-1">
                        <BrandMark className="w-4 h-4 rounded-sm" />
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-teal">
                          RightSign AI
                        </span>
                      </div>
                      <div
                        role="status"
                        aria-live="polite"
                        className="rounded-2xl rounded-bl-sm bg-surface border border-border-subtle px-4 py-3.5 shadow-xs inline-flex items-center gap-2.5 text-sm text-slate-text"
                      >
                        <SpinnerIcon className="w-4 h-4 text-teal shrink-0" />
                        <span>Checking your contract for an answer...</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={threadEndRef} />
            </div>
          )}
        </div>

        {/* Composer Area */}
        <div className="p-4 sm:p-5 border-t border-border-subtle bg-surface space-y-3">
          {error && <AlertBanner variant="error" message={error} />}

          <form onSubmit={handleSubmit} className="space-y-2.5">
            <div className="rounded-xl border border-border-subtle bg-background/60 focus-within:bg-surface focus-within:border-teal focus-within:ring-2 focus-within:ring-teal/20 transition-all p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-end gap-3">
              <label htmlFor="contract-qa-input" className="sr-only">
                Ask a question about your contract
              </label>
              <textarea
                id="contract-qa-input"
                rows={2}
                value={question}
                onChange={(e) => {
                  onQuestionChange(e.target.value);
                  if (error) setError(null);
                }}
                onKeyDown={handleKeyDown}
                disabled={loading}
                placeholder="Ask a question about your contract (e.g., Can my employer reduce my salary?)"
                className="w-full resize-none bg-transparent text-sm sm:text-[15px] text-navy placeholder:text-slate-text/75 focus:outline-none disabled:opacity-60 leading-relaxed"
              />

              <button
                type="submit"
                disabled={loading || !question.trim()}
                className="shrink-0 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal hover:bg-teal-hover text-white font-semibold text-sm px-5 py-2.5 rounded-lg shadow-xs transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {loading ? (
                  <>
                    <SpinnerIcon className="w-4 h-4" />
                    <span>Asking...</span>
                  </>
                ) : (
                  <>
                    <SendIcon className="w-4 h-4" />
                    <span>Ask Question</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-text px-1">
              <span>Press Enter to send · Shift + Enter for a new line</span>
              {messages.length > 0 && (
                <span>
                  {messages.length}{" "}
                  {messages.length === 1 ? "exchange" : "exchanges"} in session
                </span>
              )}
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
