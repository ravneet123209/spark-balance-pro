CREATE TABLE public.monthly_budgets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  month DATE NOT NULL,
  amount NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (amount >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT monthly_budgets_month_first_day CHECK (month = date_trunc('month', month)::date),
  CONSTRAINT monthly_budgets_user_month_unique UNIQUE (user_id, month)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.monthly_budgets TO authenticated;
GRANT ALL ON public.monthly_budgets TO service_role;

ALTER TABLE public.monthly_budgets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own monthly budgets"
ON public.monthly_budgets FOR SELECT TO authenticated
USING (user_id = (select auth.uid()));

CREATE POLICY "Users can create their own monthly budgets"
ON public.monthly_budgets FOR INSERT TO authenticated
WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY "Users can update their own monthly budgets"
ON public.monthly_budgets FOR UPDATE TO authenticated
USING (user_id = (select auth.uid()))
WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY "Users can delete their own monthly budgets"
ON public.monthly_budgets FOR DELETE TO authenticated
USING (user_id = (select auth.uid()));

CREATE INDEX monthly_budgets_user_month_idx ON public.monthly_budgets (user_id, month DESC);