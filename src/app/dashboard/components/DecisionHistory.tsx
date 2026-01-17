import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";

export default async function DecisionHistory() {
  const userId = getSession();
  if (!userId) return null;

  const business = await prisma.business.findUnique({
    where: { ownerId: userId },
  });

  if (!business) return null;

  const decisions = await prisma.decision.findMany({
    where: { businessId: business.id },
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  if (decisions.length === 0) return null;

  return (
    <div className="border rounded-lg p-6 space-y-4">
      <h3 className="font-semibold">Previous Decisions</h3>

      {decisions.map((d) => (
        <div
          key={d.id}
          className="text-sm bg-gray-50 p-3 rounded"
        >
          <div className="text-xs text-gray-500 mb-1">
            {new Date(d.createdAt).toLocaleString()} ·{" "}
            <span className="font-medium">{d.riskLevel}</span>
          </div>
          <pre className="whitespace-pre-wrap">
            {d.content}
          </pre>
        </div>
      ))}
    </div>
  );
}
