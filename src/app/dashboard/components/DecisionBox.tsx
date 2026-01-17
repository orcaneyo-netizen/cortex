"use client";

import { useState } from "react";
import { generateAIDecision } from "../actions";

export default function DecisionBox() {
  const [decision, setDecision] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    setLoading(true);
    setError(null);
    try {
      const result = await generateAIDecision();
      setDecision(result.content);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate decision");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="border rounded-lg p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">
          AI Financial Decision
        </h2>
        <button
          onClick={handleGenerate}
          className="bg-black text-white px-3 py-1 rounded"
        >
          {loading ? "Analyzing..." : "Get Decision"}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded p-4 text-sm text-red-800">
          {error}
        </div>
      )}

      {decision && (
        <pre className="whitespace-pre-wrap text-sm bg-gray-50 p-4 rounded">
          {decision}
        </pre>
      )}
    </div>
  );
}
