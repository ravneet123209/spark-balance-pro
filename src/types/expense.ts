import type { Transaction } from "@/hooks/use-transactions";

export type ExpenseType = "income" | "expense";

/** Shared presentation object for income and expense records. */
export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  type: ExpenseType;
}

export function transactionToExpense(transaction: Transaction): Expense {
  return {
    id: transaction.id,
    title: transaction.description?.trim() || transaction.category,
    amount: Number(transaction.amount),
    category: transaction.category,
    date: transaction.date,
    type: transaction.type === "income" ? "income" : "expense",
  };
}
