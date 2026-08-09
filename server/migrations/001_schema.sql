-- BOI platform schema
-- Safe to run repeatedly in a fresh or existing Supabase project.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TABLE IF NOT EXISTS public.users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  company_name text,
  industry text,
  country text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  plan text NOT NULL CHECK (plan IN ('explorer', 'professional', 'growth', 'enterprise', 'founder')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'payment_submitted', 'payment_verified', 'active', 'cancelled')),
  price_monthly integer NOT NULL CHECK (price_monthly >= 0),
  started_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  subscription_id uuid NOT NULL REFERENCES public.subscriptions(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  email text NOT NULL,
  company_name text,
  plan_selected text NOT NULL CHECK (plan_selected IN ('explorer', 'professional', 'growth', 'enterprise', 'founder')),
  payment_method text NOT NULL CHECK (payment_method IN ('eft', 'wise', 'paypal')),
  payment_reference text,
  proof_filename text,
  notes text,
  status text NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'verified', 'rejected')),
  reviewed_by uuid REFERENCES public.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.companies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  industry text,
  country text,
  city text,
  website text,
  description text,
  source text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.signals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  signal_type text NOT NULL CHECK (signal_type IN ('funding', 'hiring', 'expansion', 'procurement', 'contract', 'product_launch', 'market_entry', 'partnership')),
  title text NOT NULL,
  description text,
  source_url text,
  source_name text,
  detected_at timestamptz NOT NULL DEFAULT now(),
  verified boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.opportunities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  signal_ids uuid[] NOT NULL DEFAULT '{}',
  title text NOT NULL,
  predicted_needs text[],
  commercial_momentum_score integer CHECK (commercial_momentum_score BETWEEN 0 AND 100),
  confidence text CHECK (confidence IN ('high', 'medium', 'low')),
  recommended_action text,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'archived', 'won', 'lost')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Foreign-key and query indexes.
CREATE INDEX IF NOT EXISTS subscriptions_user_id_idx ON public.subscriptions(user_id);
CREATE INDEX IF NOT EXISTS subscriptions_status_idx ON public.subscriptions(status);
CREATE INDEX IF NOT EXISTS subscriptions_created_at_idx ON public.subscriptions(created_at DESC);
CREATE INDEX IF NOT EXISTS payments_user_id_idx ON public.payments(user_id);
CREATE INDEX IF NOT EXISTS payments_subscription_id_idx ON public.payments(subscription_id);
CREATE INDEX IF NOT EXISTS payments_status_idx ON public.payments(status);
CREATE INDEX IF NOT EXISTS payments_created_at_idx ON public.payments(created_at DESC);
CREATE INDEX IF NOT EXISTS companies_created_at_idx ON public.companies(created_at DESC);
CREATE INDEX IF NOT EXISTS signals_company_id_idx ON public.signals(company_id);
CREATE INDEX IF NOT EXISTS signals_created_at_idx ON public.signals(created_at DESC);
CREATE INDEX IF NOT EXISTS signals_detected_at_idx ON public.signals(detected_at DESC);
CREATE INDEX IF NOT EXISTS opportunities_company_id_idx ON public.opportunities(company_id);
CREATE INDEX IF NOT EXISTS opportunities_status_idx ON public.opportunities(status);
CREATE INDEX IF NOT EXISTS opportunities_created_at_idx ON public.opportunities(created_at DESC);

DROP TRIGGER IF EXISTS users_set_updated_at ON public.users;
CREATE TRIGGER users_set_updated_at BEFORE UPDATE ON public.users FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
DROP TRIGGER IF EXISTS subscriptions_set_updated_at ON public.subscriptions;
CREATE TRIGGER subscriptions_set_updated_at BEFORE UPDATE ON public.subscriptions FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
DROP TRIGGER IF EXISTS payments_set_updated_at ON public.payments;
CREATE TRIGGER payments_set_updated_at BEFORE UPDATE ON public.payments FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
DROP TRIGGER IF EXISTS opportunities_set_updated_at ON public.opportunities;
CREATE TRIGGER opportunities_set_updated_at BEFORE UPDATE ON public.opportunities FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- RLS: service-role requests bypass these policies. Admins are identified by
-- app_metadata.role = 'admin' in the Supabase JWT.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = public
AS $$ SELECT COALESCE((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false) $$;

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.signals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opportunities ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS users_select_own_or_admin ON public.users;
CREATE POLICY users_select_own_or_admin ON public.users FOR SELECT USING (auth.uid() = id OR public.is_admin());
DROP POLICY IF EXISTS users_update_own_or_admin ON public.users;
CREATE POLICY users_update_own_or_admin ON public.users FOR UPDATE USING (auth.uid() = id OR public.is_admin()) WITH CHECK (auth.uid() = id OR public.is_admin());
DROP POLICY IF EXISTS users_insert_self_or_admin ON public.users;
CREATE POLICY users_insert_self_or_admin ON public.users FOR INSERT WITH CHECK (auth.uid() = id OR public.is_admin());
DROP POLICY IF EXISTS users_delete_admin ON public.users;
CREATE POLICY users_delete_admin ON public.users FOR DELETE USING (public.is_admin());

DROP POLICY IF EXISTS subscriptions_own_or_admin ON public.subscriptions;
CREATE POLICY subscriptions_own_or_admin ON public.subscriptions FOR ALL USING (auth.uid() = user_id OR public.is_admin()) WITH CHECK (auth.uid() = user_id OR public.is_admin());
DROP POLICY IF EXISTS payments_own_or_admin ON public.payments;
CREATE POLICY payments_own_or_admin ON public.payments FOR ALL USING (auth.uid() = user_id OR public.is_admin()) WITH CHECK (auth.uid() = user_id OR public.is_admin());
DROP POLICY IF EXISTS companies_authenticated_read ON public.companies;
CREATE POLICY companies_authenticated_read ON public.companies FOR SELECT USING (auth.role() = 'authenticated' OR public.is_admin());
DROP POLICY IF EXISTS companies_admin_write ON public.companies;
CREATE POLICY companies_admin_write ON public.companies FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS signals_authenticated_read ON public.signals;
CREATE POLICY signals_authenticated_read ON public.signals FOR SELECT USING (auth.role() = 'authenticated' OR public.is_admin());
DROP POLICY IF EXISTS signals_admin_write ON public.signals;
CREATE POLICY signals_admin_write ON public.signals FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS opportunities_authenticated_read ON public.opportunities;
CREATE POLICY opportunities_authenticated_read ON public.opportunities FOR SELECT USING (auth.role() = 'authenticated' OR public.is_admin());
DROP POLICY IF EXISTS opportunities_admin_write ON public.opportunities;
CREATE POLICY opportunities_admin_write ON public.opportunities FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Restrict direct schema access to API roles; policies above govern row access.
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.users TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.subscriptions, public.payments TO authenticated;
GRANT SELECT ON public.companies, public.signals, public.opportunities TO authenticated;
