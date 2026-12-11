-- Permitir num_tema = 0 (para TEMA 0. INTRODUCCIÓN) en public.articulos
ALTER TABLE public.articulos
  DROP CONSTRAINT IF EXISTS articulos_num_tema_positive;

ALTER TABLE public.articulos
  ADD CONSTRAINT articulos_num_tema_positive CHECK (num_tema >= 0);
