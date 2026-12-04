export interface BudgetSummary {
  spent: number;
  remaining: number;
  percentage: number;
  isOverBudget: boolean;
}

export function getCurrentMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

export function monthStart(month: string): string {
  return `${month}-01`;
}

export function calculateBudget(spent: number, budget: number): BudgetSummary {
  const remaining = budget - spent;
  const rawPercentage = budget > 0 ? (spent / budget) * 100 : 0;

  return {
    spent,
    remaining,
    percentage: Math.min(100, Math.max(0, rawPercentage)),
    isOverBudget: budget > 0 && remaining < 0,
  };
}
