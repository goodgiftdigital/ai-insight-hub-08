ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS currency_is_custom boolean NOT NULL DEFAULT false;

UPDATE public.profiles
SET currency_is_custom = true
WHERE currency_is_custom = false;

CREATE TABLE IF NOT EXISTS public.platform_preferences (
  id boolean PRIMARY KEY DEFAULT true CHECK (id = true),
  default_currency text NOT NULL DEFAULT 'NGN',
  christmas_theme_enabled boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid
);

INSERT INTO public.platform_preferences (id, default_currency, christmas_theme_enabled)
VALUES (true, 'NGN', false)
ON CONFLICT (id) DO NOTHING;

ALTER TABLE public.platform_preferences ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.platform_preferences TO anon, authenticated;
GRANT UPDATE ON public.platform_preferences TO authenticated;

CREATE POLICY "Anyone can read platform preferences"
  ON public.platform_preferences
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can update platform preferences"
  ON public.platform_preferences
  FOR UPDATE
  TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));