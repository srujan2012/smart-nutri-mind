UPDATE public.profiles
SET calorie_target = GREATEST(calorie_target, 1800)
WHERE age < 18
  AND calorie_target IS NOT NULL
  AND calorie_target < 1800;

ALTER TABLE public.profiles
  ALTER COLUMN consent_ai SET DEFAULT false;

UPDATE public.profiles
SET consent_ai = false
WHERE consent_ai IS DISTINCT FROM false;

CREATE OR REPLACE FUNCTION public.enforce_profile_teen_calorie_floor()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF NEW.age IS NOT NULL AND NEW.age < 18 AND NEW.calorie_target IS NOT NULL THEN
    NEW.calorie_target := GREATEST(NEW.calorie_target, 1800);
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS profiles_teen_calorie_floor_insert ON public.profiles;
CREATE TRIGGER profiles_teen_calorie_floor_insert
BEFORE INSERT ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.enforce_profile_teen_calorie_floor();

DROP TRIGGER IF EXISTS profiles_teen_calorie_floor_update ON public.profiles;
CREATE TRIGGER profiles_teen_calorie_floor_update
BEFORE UPDATE OF age, calorie_target ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.enforce_profile_teen_calorie_floor();