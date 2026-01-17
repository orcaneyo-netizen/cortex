"use client";

import { saveFinance } from "../actions";
import { useState } from "react";

export default function FinanceForm() {
  const [result, setResult] = useState<null | {
    burn: number;
    runway: number;
    health: string;
  }>(null);

  async function action(formData: FormData) {
    const res = await saveFinance(formData);
    setResult(res);
  }

  return (
    <form action={action} className="space-y-4 max-w-md">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Financial Snapshot</h2>
        <button
          type="button"
          onClick={() => {
            const form = document.querySelector("form")!;
            (form.elements.namedItem("revenue") as HTMLInputElement).value = "120000";
            (form.elements.namedItem("expenses") as HTMLInputElement).value = "190000";
            (form.elements.namedItem("cash") as HTMLInputElement).value = "300000";
            (form.elements.namedItem("receivables") as HTMLInputElement).value = "150000";
          }}
          className="text-sm underline text-gray-500 hover:text-gray-700"
        >
          Load demo data
        </button>
      </div>

      <input
        name="revenue"
        type="number"
        placeholder="Monthly Revenue"
        className="w-full border p-2 rounded"
        required
      />

      <input
        name="expenses"
        type="number"
        placeholder="Monthly Expenses"
        className="w-full border p-2 rounded"
        required
      />

      <input
        name="cash"
        type="number"
        placeholder="Cash Balance"
        className="w-full border p-2 rounded"
        required
      />

      <input
        name="receivables"
        type="number"
        placeholder="Outstanding Receivables"
        className="w-full border p-2 rounded"
      />

      <button
        type="submit"
        className="bg-black text-white px-4 py-2 rounded"
      >
        Analyze
      </button>

      {result && (
        <div className="border rounded p-4 mt-4 space-y-1">
          <p>🔥 Burn Rate: ₹{result.burn.toFixed(2)}</p>
          <p>⏳ Runway: {result.runway.toFixed(1)} months</p>
          <p
            className={`font-semibold ${
              result.health === "CRITICAL"
                ? "text-red-600"
                : result.health === "WARNING"
                ? "text-yellow-600"
                : "text-green-600"
            }`}
          >
            Status: {result.health}
          </p>
        </div>
      )}
    </form>
  );
}
