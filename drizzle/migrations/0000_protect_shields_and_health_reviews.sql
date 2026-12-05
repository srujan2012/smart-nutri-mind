UPDATE public.coach_state
SET shields_available = LEAST(GREATEST(shields_available, 0), 2),
    shields_used = GREATEST(shields_used, 0)
WHERE shields_available < 0 OR shields_available > 2 OR shields_used < 0;

CREATE OR REPLACE FUNCTION public.guard_coach_state_shields()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = pg_catalog, public, auth
AS $$
BEGIN
  IF auth.role() = 'authenticated' THEN
    IF TG_OP = 'INSERT' THEN
      IF NEW.shields_available < 0
        OR NEW.shields_available > 2
        OR NEW.shields_used <> 2 - NEW.shields_available THEN
        RAISE EXCEPTION 'Streak shield balance is managed by the application.' USING ERRCODE = '42501';
      END IF;
    ELSIF NEW.shields_available IS DISTINCT FROM OLD.shields_available
      OR NEW.shields_used IS DISTINCT FROM OLD.shields_used THEN
      IF NEW.shields_available < 0
        OR NEW.shields_available <> OLD.shields_available - 1
        OR NEW.shields_used <> OLD.shields_used + 1 THEN
        RAISE EXCEPTION 'Streak shields can only be consumed, not granted.' USING ERRCODE = '42501';
      END IF;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS guard_coach_state_shields ON public.coach_state;
CREATE TRIGGER guard_coach_state_shields
BEFORE INSERT OR UPDATE ON public.coach_state
FOR EACH ROW EXECUTE FUNCTION public.guard_coach_state_shields();

CREATE OR REPLACE FUNCTION public.guard_health_safety_review()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = pg_catalog, public, auth
AS $$
BEGIN
  IF auth.role() = 'authenticated' THEN
    IF TG_OP = 'INSERT' THEN
      NEW.reviewed_by_professional := false;
    ELSE
      IF NEW.reviewed_by_professional IS DISTINCT FROM OLD.reviewed_by_professional THEN
        RAISE EXCEPTION 'Professional review status cannot be set by the report owner.' USING ERRCODE = '42501';
      END IF;
      IF OLD.blocks_plan AND NOT NEW.blocks_plan THEN
        RAISE EXCEPTION 'A safety hold cannot be cleared by the report owner.' USING ERRCODE = '42501';
      END IF;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS guard_health_report_review_insert ON public.health_reports;
CREATE TRIGGER guard_health_report_review_insert
BEFORE INSERT ON public.health_reports
FOR EACH ROW EXECUTE FUNCTION public.guard_health_safety_review();

DROP TRIGGER IF EXISTS guard_health_report_review_update ON public.health_reports;
CREATE TRIGGER guard_health_report_review_update
BEFORE UPDATE OF reviewed_by_professional, blocks_plan ON public.health_reports
FOR EACH ROW EXECUTE FUNCTION public.guard_health_safety_review();

CREATE OR REPLACE FUNCTION public.guard_health_flag_blocks()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = pg_catalog, public, auth
AS $$
BEGIN
  IF auth.role() = 'authenticated'
    AND ((OLD.blocks_diet AND NOT NEW.blocks_diet)
      OR (OLD.blocks_training AND NOT NEW.blocks_training)) THEN
    RAISE EXCEPTION 'Health safety blocks cannot be cleared by the report owner.' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS guard_health_flag_blocks ON public.health_flags;
CREATE TRIGGER guard_health_flag_blocks
BEFORE UPDATE OF blocks_diet, blocks_training ON public.health_flags
FOR EACH ROW EXECUTE FUNCTION public.guard_health_flag_blocks();