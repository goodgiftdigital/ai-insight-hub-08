CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_phone text := NULLIF(trim(NEW.raw_user_meta_data->>'phone'), '');
  v_digit_count integer;
BEGIN
  IF v_phone IS NOT NULL THEN
    v_digit_count := length(regexp_replace(v_phone, '[^0-9]', '', 'g'));
    IF length(v_phone) > 30
       OR v_phone !~ '^[+()0-9 .-]+$'
       OR v_digit_count < 7
       OR v_digit_count > 15 THEN
      RAISE EXCEPTION 'Please enter a valid contact number';
    END IF;
  END IF;

  INSERT INTO public.profiles (id, full_name, business_name, gender, phone)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    NEW.raw_user_meta_data->>'business_name',
    NEW.raw_user_meta_data->>'gender',
    v_phone
  );
  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'member');
  RETURN NEW;
END;
$function$;