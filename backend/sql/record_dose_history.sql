-- Função usada por database.insert_history (POST /api/history).
-- Registra a dose e, se foi tomada, desconta do estoque a quantidade
-- da dose (medicines.quantity), tudo na mesma transação.
-- Rode no editor SQL do Supabase DEPOIS do tables.sql.
CREATE OR REPLACE FUNCTION public.record_dose_history(
    p_user_id UUID,
    p_routine_id UUID,
    p_fl_taken BOOLEAN,
    p_dt_hour TIMESTAMPTZ DEFAULT NULL
)
RETURNS SETOF public.history
LANGUAGE plpgsql
AS $$
DECLARE
    v_medicine_id UUID;
BEGIN
    -- A rotina precisa existir, estar ativa e ser do usuário
    SELECT r.medicine_id INTO v_medicine_id
    FROM public.routines r
    WHERE r.id = p_routine_id AND r.user_id = p_user_id AND r.fl_active = TRUE;

    IF v_medicine_id IS NULL THEN
        RAISE EXCEPTION 'Rotina não encontrada.';
    END IF;

    -- Tomou: desconta a quantidade da dose, sem deixar o estoque negativo
    IF p_fl_taken THEN
        UPDATE public.medicines m
        SET stock = GREATEST(m.stock - m.quantity, 0)
        WHERE m.id = v_medicine_id AND m.user_id = p_user_id;
    END IF;

    RETURN QUERY
    INSERT INTO public.history (routine_id, user_id, fl_taken, dt_hour)
    VALUES (p_routine_id, p_user_id, p_fl_taken, COALESCE(p_dt_hour, NOW()))
    RETURNING *;
END;
$$;
GRANT EXECUTE ON FUNCTION public.record_dose_history(UUID, UUID, BOOLEAN, TIMESTAMPTZ) TO service_role;
