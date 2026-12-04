import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { monthStart } from "@/lib/budget";

export function useMonthlyBudget(month: string) {
  return useQuery({
    queryKey: ["monthly-budget", month],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("monthly_budgets")
        .select("*")
        .eq("month", monthStart(month))
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}

export function useSaveMonthlyBudget(month: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (amount: number) => {
      const { data: userResult } = await supabase.auth.getUser();
      if (!userResult.user) throw new Error("Not authenticated");

      const { data, error } = await supabase
        .from("monthly_budgets")
        .upsert(
          {
            user_id: userResult.user.id,
            month: monthStart(month),
            amount,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "user_id,month" },
        )
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["monthly-budget", month] }),
  });
}
