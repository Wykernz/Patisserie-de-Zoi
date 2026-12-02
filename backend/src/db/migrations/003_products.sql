CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  category VARCHAR(40) NOT NULL DEFAULT 'cake' CHECK (category IN ('cake', 'pastry', 'bread', 'custom')),
  description TEXT,
  price_cents INTEGER NOT NULL CHECK (price_cents >= 0),
  cost_mode VARCHAR(20) NOT NULL DEFAULT 'manual' CHECK (cost_mode IN ('manual', 'recipe')),
  manual_cost_cents INTEGER NOT NULL DEFAULT 0 CHECK (manual_cost_cents >= 0),
  unit_cost_cents INTEGER NOT NULL DEFAULT 0 CHECK (unit_cost_cents >= 0),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products (category);