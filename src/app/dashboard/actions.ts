"use server";

import { prisma } from "@/lib/db";
import {
  calculateBurn,
  calculateRunway,
  getHealthStatus,
} from "@/lib/finance";
import { getSession } from "@/lib/session";
import { generateDecision } from "@/lib/ai";

export async function saveFinance(formData: FormData) {
  const userId = getSession();
  if (!userId) {
    throw new Error("Unauthorized");
  }

  const business = await prisma.business.findUnique({
    where: { ownerId: userId },
  });

  if (!business) {
    throw new Error("Business not found");
  }

  const monthlyRevenue = Number(formData.get("revenue"));
  const monthlyExpenses = Number(formData.get("expenses"));
  const cashBalance = Number(formData.get("cash"));
  const receivables = Number(formData.get("receivables"));

  const burn = calculateBurn(monthlyRevenue, monthlyExpenses);
  const runway = calculateRunway(cashBalance, burn);
  const health = getHealthStatus(runway);

  await prisma.finance.upsert({
    where: { businessId: business.id },
    update: {
      monthlyRevenue,
      monthlyExpenses,
      cashBalance,
      receivables,
    },
    create: {
      businessId: business.id,
      monthlyRevenue,
      monthlyExpenses,
      cashBalance,
      receivables,
    },
  });

  return {
    burn,
    runway,
    health,
  };
}

export async function generateAIDecision() {
  const userId = getSession();
  if (!userId) throw new Error("Unauthorized");

  const business = await prisma.business.findUnique({
    where: { ownerId: userId },
    include: { finance: true },
  });

  if (!business || !business.finance) {
    throw new Error("Financial data missing");
  }

  const { monthlyRevenue, monthlyExpenses, cashBalance, receivables } =
    business.finance;

  const burn = calculateBurn(monthlyRevenue, monthlyExpenses);
  const runway = calculateRunway(cashBalance, burn);

  const content = await generateDecision({
    revenue: monthlyRevenue,
    expenses: monthlyExpenses,
    cash: cashBalance,
    receivables,
    burn,
    runway,
  });

  const riskLevel =
    runway < 2 ? "CRITICAL" : runway < 4 ? "WARNING" : "SAFE";

  const decision = await prisma.decision.create({
    data: {
      businessId: business.id,
      content,
      riskLevel,
    },
  });

  return decision;
}
