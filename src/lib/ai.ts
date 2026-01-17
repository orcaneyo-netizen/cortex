import OpenAI from "openai";

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })
  : null;

const SYSTEM_PROMPT = `
You are an AI Financial Decision & Compliance Copilot.

Your task is to analyze a startup's financial data and tell the founder:
- What risk exists
- What action to take
- Why it matters

You prioritize:
1. Cash survival
2. Compliance safety
3. Capital efficiency

Output format:
🔴 Critical Risks
🟡 Warning Signals
🟢 Safe Zones
🎯 Recommended Action
📉 Consequences of Inaction
📈 Expected Outcome

Be opinionated and clear.
Never list options without recommending one.
`;

export async function generateDecision(input: {
  revenue: number;
  expenses: number;
  cash: number;
  receivables: number;
  burn: number;
  runway: number;
}) {
  if (!openai) {
    throw new Error("OpenAI API key not configured");
  }

  const userPrompt = `
Monthly Revenue: ${input.revenue}
Monthly Expenses: ${input.expenses}
Cash Balance: ${input.cash}
Outstanding Receivables: ${input.receivables}
Burn Rate: ${input.burn}
Runway (months): ${input.runway.toFixed(1)}
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.3,
  });

  return response.choices[0].message.content!;
}
