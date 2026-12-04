"use client";

import { useState, type FormEvent } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Card } from "@/components/ui/Card";
import { askContractQuestion, getErrorMessage } from "@/lib/api";
import type { ChatMessage } from "@/types/contract";

interface ContractChatSectionProps {
  messages: ChatMessage[];
  onNewMessage: (message: ChatMessage) => void;
  question: string;
  onQuestionChange: (value: string) => void;
}

export function ContractChatSection({
  messages,
  onNewMessage,
  question,
  onQuestionChange,
}: ContractChatSectionProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    setError(null);

    try {
      const data = await askContractQuestion(trimmed);
      onNewMessage({
        question: trimmed,
        answer: data.answer,
      });
      onQuestionChange("");
    } catch (err) {
      setError(
        getErrorMessage(err, "Unable to get an answer right now. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-xl font-semibold text-navy mb-2">
          Ask About Your Contract
        </h2>
        <p className="text-sm text-slate-text mb-4">
          Ask a specific question and get an answer grounded in your uploaded contract.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="w-full border border-border-subtle bg-surface rounded-lg px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-text/70 focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
            value={question}
            onChange={(e) => onQuestionChange(e.target.value)}
            placeholder="Can my employer reduce my salary?"
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="mt-4 bg-teal hover:bg-teal-hover text-white font-medium text-sm px-5 py-2.5 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {loading ? "Asking..." : "Ask Question"}
          </button>
        </form>

        {error && <AlertBanner variant="error" message={error} className="mt-4" />}
      </Card>

      {messages.length > 0 && (
        <div className="space-y-4">
          {messages.map((message, index) => (
            <Card key={index}>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-text">
                Question
              </p>
              <p className="text-navy font-medium mt-1">{message.question}</p>

              <p className="text-xs font-semibold uppercase tracking-wide text-teal mt-4">
                Answer
              </p>
              <p className="text-navy/90 mt-1 whitespace-pre-wrap leading-relaxed">
                {message.answer}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
