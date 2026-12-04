import { useEffect, useState } from "react";
import { Loader2, PiggyBank } from "lucide-react";
import { calculateBudget } from "@/lib/budget";
import { formatCurrency } from "@/lib/categories";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface BudgetProgressProps {
  month: string;
  onMonthChange: (month: string) => void;
  budget: number;
  spent: number;
  onSave: (amount: number) => Promise<void>;
  isLoading?: boolean;
  isSaving?: boolean;
}

export function BudgetProgress({
  month,
  onMonthChange,
  budget,
  spent,
  onSave,
  isLoading = false,
  isSaving = false,
}: BudgetProgressProps) {
  const [amount, setAmount] = useState("");
  const summary = calculateBudget(spent, budget);

  useEffect(() => {
    setAmount(budget > 0 ? String(budget) : "");
  }, [budget, month]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = Number(amount);
    if (!Number.isFinite(parsed) || parsed < 0) return;
    await onSave(parsed);
  };

  return (
    <Card className="shadow-[var(--shadow-card)]">
      <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle className="flex items-center gap-2 text-base">
          <PiggyBank className="h-5 w-5 text-primary" /> Monthly Budget Tracker
        </CardTitle>
        <div className="space-y-1">
          <Label htmlFor="budget-month" className="text-xs">Budget month</Label>
          <Input
            id="budget-month"
            type="month"
            value={month}
            required
            onChange={(event) => event.target.value && onMonthChange(event.target.value)}
            className="w-full sm:w-40"
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        {isLoading ? (
          <div className="grid h-28 place-items-center">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-3">
              <BudgetStat label="Budget" value={formatCurrency(budget)} />
              <BudgetStat label="Spent" value={formatCurrency(spent)} />
              <BudgetStat
                label={summary.isOverBudget ? "Over budget" : "Remaining"}
                value={budget > 0 ? formatCurrency(Math.abs(summary.remaining)) : "—"}
                tone={summary.isOverBudget ? "destructive" : "success"}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-muted-foreground">
                  {budget > 0 ? `${Math.round(summary.percentage)}% of budget used` : "Set a budget to track your progress"}
                </span>
                {budget > 0 && (
                  <span className={cn("shrink-0 text-xs font-medium", summary.isOverBudget ? "text-destructive" : "text-muted-foreground")}>
                    {summary.isOverBudget ? "Limit exceeded" : "On track"}
                  </span>
                )}
              </div>
              <Progress
                value={summary.percentage}
                aria-label={`Monthly budget used: ${Math.round(summary.percentage)} percent`}
                className={cn("h-3", summary.isOverBudget && "[&_[data-slot=progress-indicator]]:bg-destructive")}
              />
            </div>
          </>
        )}

        <form onSubmit={submit} className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 border-t pt-4">
          <div className="space-y-2">
            <Label htmlFor="monthly-budget">Set monthly budget</Label>
            <Input
              id="monthly-budget"
              type="number"
              min="0"
              step="0.01"
              required
              placeholder="e.g. 2000"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </div>
          <Button type="submit" disabled={isSaving} className="shrink-0">
            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save budget
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function BudgetStat({ label, value, tone }: { label: string; value: string; tone?: "success" | "destructive" }) {
  return (
    <div className="min-w-0 rounded-lg bg-muted/60 p-3">
      <p className="truncate text-xs text-muted-foreground">{label}</p>
      <p className={cn("mt-1 truncate text-sm font-semibold tabular-nums sm:text-lg", tone === "success" && "text-success", tone === "destructive" && "text-destructive")}>
        {value}
      </p>
    </div>
  );
}
