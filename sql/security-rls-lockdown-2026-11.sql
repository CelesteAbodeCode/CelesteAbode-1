-- Run in the Supabase SQL editor for project tsjzwbcrdqlypokptxey.
-- The service role bypasses RLS, so validated API inserts keep working.
-- Anon and other logged-in users lose direct access to leads and security logs.

-- ---------------------------------------------------------------------------
-- leads: no public read or insert
-- ---------------------------------------------------------------------------
DO $$
DECLARE r record;
BEGIN
  FOR r IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'leads'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.leads', r.policyname);
  END LOOP;
END $$;

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.leads FROM anon;
REVOKE INSERT, DELETE, TRUNCATE, REFERENCES, TRIGGER ON TABLE public.leads FROM authenticated;
GRANT SELECT, UPDATE ON TABLE public.leads TO authenticated;

CREATE POLICY "support reads leads"
  ON public.leads
  FOR SELECT
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'support@celesteabode.com');

CREATE POLICY "support updates leads"
  ON public.leads
  FOR UPDATE
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'support@celesteabode.com')
  WITH CHECK ((auth.jwt() ->> 'email') = 'support@celesteabode.com');

-- ---------------------------------------------------------------------------
-- security_events: service role inserts only; support can read
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS security_events_insert_policy ON public.security_events;
DROP POLICY IF EXISTS security_events_view_policy ON public.security_events;

REVOKE INSERT, UPDATE, DELETE ON TABLE public.security_events FROM anon, authenticated;
GRANT SELECT ON TABLE public.security_events TO authenticated;

CREATE POLICY "support reads security events"
  ON public.security_events
  FOR SELECT
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'support@celesteabode.com');

-- ---------------------------------------------------------------------------
-- Public catalogue: anon may read published rows only.
-- Do not copy the old "any authenticated user can write" policies onto these tables.
-- ---------------------------------------------------------------------------
GRANT SELECT ON TABLE public.properties_v3 TO anon, authenticated;
GRANT SELECT ON TABLE public.locations_v2 TO anon, authenticated;
GRANT SELECT ON TABLE public.localities TO anon, authenticated;

DROP POLICY IF EXISTS "anon reads published properties" ON public.properties_v3;
CREATE POLICY "anon reads published properties"
  ON public.properties_v3
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "anon reads published locations" ON public.locations_v2;
CREATE POLICY "anon reads published locations"
  ON public.locations_v2
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "anon reads published localities" ON public.localities;
CREATE POLICY "anon reads published localities"
  ON public.localities
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);
