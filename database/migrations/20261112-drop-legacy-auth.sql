-- Retired authentication archives. Native session/verification remain intact.
BEGIN;
DROP TABLE IF EXISTS public.legacy_session;
DROP TABLE IF EXISTS public.legacy_verification;
COMMIT;
