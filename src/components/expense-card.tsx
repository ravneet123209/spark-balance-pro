import { ArrowDownRight, ArrowUpRight, CalendarDays, Pencil, Trash2 } from "lucide-react";
import type { Expense } from "@/types/expense";
import { formatCurrency } from "@/lib/categories";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ExpenseCardProps {
  expense: Expense;
  onEdit: () => void;
  onDelete: () => void;
}

export function ExpenseCard({ expense, onEdit, onDelete }: ExpenseCardProps) {
  const isIncome = expense.type === "income";
  const TypeIcon = isIncome ? ArrowUpRight : ArrowDownRight;

  return (
    <Card className="shadow-[var(--shadow-card)]">
      <CardContent className="p-4">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <TypeIcon className={cn("h-4 w-4 shrink-0", isIncome ? "text-success" : "text-destructive")} />
              <h3 className="truncate font-medium">{expense.title}</h3>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
              <Badge variant="secondary">{expense.category}</Badge>
              <span className="inline-flex items-center gap-1">
                <CalendarDays className="h-3.5 w-3.5" />
                {new Date(`${expense.date}T00:00:00`).toLocaleDateString()}
              </span>
            </div>
          </div>
          <p className={cn("text-right font-semibold tabular-nums", isIncome ? "text-success" : "text-destructive")}>
            {isIncome ? "+" : "−"}{formatCurrency(expense.amount)}
          </p>
        </div>
        <div className="mt-3 flex justify-end gap-1 border-t pt-2">
          <Button variant="ghost" size="sm" onClick={onEdit} aria-label={`Edit ${expense.title}`}>
            <Pencil className="mr-1 h-4 w-4" /> Edit
          </Button>
          <Button variant="ghost" size="sm" onClick={onDelete} aria-label={`Delete ${expense.title}`}>
            <Trash2 className="mr-1 h-4 w-4 text-destructive" /> Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
