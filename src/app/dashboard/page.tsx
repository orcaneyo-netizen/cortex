import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import FinanceForm from "./components/FinanceForm";
import DecisionBox from "./components/DecisionBox";
import DecisionHistory from "./components/DecisionHistory";

export default function DashboardPage() {
  const userId = getSession();
  if (!userId) redirect("/auth");

  return (
    <div className="p-8 space-y-8 max-w-4xl mx-auto">
      <header>
        <h1 className="text-3xl font-semibold">
          Founder Financial Copilot
        </h1>
        <p className="text-gray-500 mt-2">
          Clear decisions. Fewer surprises.
        </p>
      </header>

      <DecisionBox />
      <FinanceForm />
      <DecisionHistory />
    </div>
  );
}
