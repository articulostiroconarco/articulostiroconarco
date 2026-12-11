-- Añadir campo obligatorio y único num_tema (Nº de Tema) a public.articulos
ALTER TABLE public.articulos
  ADD COLUMN IF NOT EXISTS num_tema integer;

WITH numbered AS (
  SELECT
    id,
    (ROW_NUMBER() OVER (ORDER BY orden ASC, created_at ASC, id ASC) * 5)::integer AS tema_val
  FROM public.articulos
  WHERE num_tema IS NULL
)
UPDATE public.articulos AS a
SET num_tema = n.tema_val
FROM numbered AS n
WHERE a.id = n.id;

ALTER TABLE public.articulos
  ALTER COLUMN num_tema SET NOT NULL;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'articulos_num_tema_positive'
  ) THEN
    ALTER TABLE public.articulos
      ADD CONSTRAINT articulos_num_tema_positive CHECK (num_tema >= 1);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'articulos_num_tema_unique'
  ) THEN
    ALTER TABLE public.articulos
      ADD CONSTRAINT articulos_num_tema_unique UNIQUE (num_tema);
  END IF;
END $$;
