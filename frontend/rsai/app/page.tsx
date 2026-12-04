"use client";

import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const [analysis, setAnalysis] = useState<any>(null);

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<
    {
      question: string;
      answer: string;
    }[]
  >([]);

  const [clause, setClause] = useState("");
  const [clauseExplanation, setClauseExplanation] =
    useState("");

  const [negotiationAdvice, setNegotiationAdvice] =
    useState("");

  const API_URL =
    "https://rightsign-ai.onrender.com";

  const uploadContract = async () => {
    if (!file) {
      alert("Please select a contract.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(
        `${API_URL}/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      const parsedAnalysis = JSON.parse(
        data.analysis
      );

      setAnalysis(parsedAnalysis);

    } catch (error) {
      console.error(error);
      alert("Analysis failed.");
    }

    setLoading(false);
  };

  const askQuestion = async () => {
    if (!question.trim()) return;

    try {
      const response = await fetch(
        `${API_URL}/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            question,
          }),
        }
      );

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          question,
          answer: data.answer,
        },
      ]);

      setQuestion("");

    } catch (error) {
      console.error(error);
    }
  };

  const explainClause = async () => {
    if (!clause.trim()) return;

    try {
      const response = await fetch(
        `${API_URL}/explain-clause`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            clause,
          }),
        }
      );

      const data = await response.json();

      setClauseExplanation(
        data.explanation
      );

    } catch (error) {
      console.error(error);
    }
  };

  const getNegotiationAdvice =
    async () => {
      try {

        const response = await fetch(
          `${API_URL}/negotiation-coach`,
          {
            method: "POST",
          }
        );

        const data =
          await response.json();

        setNegotiationAdvice(
          data.advice
        );

      } catch (error) {

        console.error(error);

      }
    };

  return (
    <main className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold mb-2">
          RightSign AI
        </h1>

        <p className="text-gray-600 mb-8">
          Understand employment contracts
          before you sign them.
        </p>

        <div className="bg-white p-6 rounded-xl shadow mb-8">

          <h2 className="text-2xl font-bold mb-4">
            Upload Employment Contract
          </h2>

          <input
            type="file"
            accept=".pdf"
            onChange={(e) =>
              setFile(
                e.target.files?.[0] || null
              )
            }
          />

          <button
            onClick={uploadContract}
            className="block mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Analyse Contract
          </button>

          {loading && (
            <p className="mt-4">
              Analysing contract...
            </p>
          )}

        </div>

        {analysis && (
          <>

            <div className="grid gap-6">

              <div className="bg-white p-6 rounded-xl shadow">

                <h2 className="text-2xl font-bold mb-3">
                  Contract Summary
                </h2>

                <p>
                  {analysis.summary}
                </p>

              </div>

              <div className="bg-red-50 p-6 rounded-xl shadow">

                <h2 className="text-2xl font-bold mb-3">
                  Risk Score
                </h2>

                <p className="text-4xl font-bold text-red-600">
                  {analysis.risk_score}
                </p>

              </div>

              <div className="bg-yellow-50 p-6 rounded-xl shadow">

                <h2 className="text-2xl font-bold mb-3">
                  Potential Risks
                </h2>

                <ul className="list-disc pl-6">
                  {analysis.risks?.map(
                    (
                      risk: string,
                      index: number
                    ) => (
                      <li key={index}>
                        {risk}
                      </li>
                    )
                  )}
                </ul>

              </div>

              <div className="bg-green-50 p-6 rounded-xl shadow">

                <h2 className="text-2xl font-bold mb-3">
                  Employee Rights
                </h2>

                <ul className="list-disc pl-6">
                  {analysis.rights?.map(
                    (
                      right: string,
                      index: number
                    ) => (
                      <li key={index}>
                        {right}
                      </li>
                    )
                  )}
                </ul>

              </div>

              <div className="bg-blue-50 p-6 rounded-xl shadow">

                <h2 className="text-2xl font-bold mb-3">
                  Questions To Ask
                </h2>

                <ul className="list-disc pl-6">
                  {analysis.questions?.map(
                    (
                      item: string,
                      index: number
                    ) => (
                      <li key={index}>
                        {item}
                      </li>
                    )
                  )}
                </ul>

              </div>

            </div>

            <div className="bg-white p-6 rounded-xl shadow mt-8">

              <h2 className="text-2xl font-bold mb-4">
                Ask About Your Contract
              </h2>

              <input
                className="w-full border p-3 rounded-lg"
                value={question}
                onChange={(e) =>
                  setQuestion(
                    e.target.value
                  )
                }
                placeholder="Can my employer reduce my salary?"
              />

              <button
                className="mt-4 bg-purple-600 text-white px-5 py-3 rounded-lg"
                onClick={askQuestion}
              >
                Ask Question
              </button>

            </div>

            <div className="space-y-4 mt-4">

              {messages.map(
                (message, index) => (

                  <div
                    key={index}
                    className="bg-white p-5 rounded-xl shadow"
                  >

                    <p className="font-bold">
                      Question
                    </p>

                    <p>
                      {message.question}
                    </p>

                    <p className="font-bold mt-4">
                      Answer
                    </p>

                    <p>
                      {message.answer}
                    </p>

                  </div>

                )
              )}

            </div>

            <div className="bg-white p-6 rounded-xl shadow mt-8">

              <h2 className="text-2xl font-bold mb-4">
                Explain A Contract Clause
              </h2>

              <textarea
                rows={6}
                className="w-full border p-4 rounded-lg"
                value={clause}
                onChange={(e) =>
                  setClause(
                    e.target.value
                  )
                }
                placeholder="Paste a contract clause here..."
              />

              <button
                className="mt-4 bg-orange-600 text-white px-5 py-3 rounded-lg"
                onClick={explainClause}
              >
                Explain Clause
              </button>

              {clauseExplanation && (

                <div className="mt-6 bg-slate-50 p-5 rounded-lg">

                  <h3 className="font-bold mb-3">
                    Clause Explanation
                  </h3>

                  <p className="whitespace-pre-wrap">
                    {clauseExplanation}
                  </p>

                </div>

              )}

            </div>

            <div className="bg-white p-6 rounded-xl shadow mt-8">

              <h2 className="text-2xl font-bold mb-4">
                Negotiation Coach
              </h2>

              <p className="mb-4">
                Generate suggestions for
                clauses that may be worth
                negotiating before signing.
              </p>

              <button
                className="bg-indigo-600 text-white px-5 py-3 rounded-lg"
                onClick={getNegotiationAdvice}
              >
                Generate Negotiation Advice
              </button>

              {negotiationAdvice && (

                <div className="mt-6 bg-slate-50 p-5 rounded-lg">

                  <h3 className="font-bold mb-3">
                    Negotiation Suggestions
                  </h3>

                  <p className="whitespace-pre-wrap">
                    {negotiationAdvice}
                  </p>

                </div>

              )}

            </div>

          </>
        )}

      </div>

    </main>
  );
}