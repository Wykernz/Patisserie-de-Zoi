CREATE TABLE IF NOT EXISTS inventory_movements (
  id SERIAL PRIMARY KEY,
  ingredient_id INTEGER NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
  movement_type VARCHAR(30) NOT NULL
    CHECK (movement_type IN ('restock', 'adjustment', 'wastage', 'order_deduction')),
  quantity_change NUMERIC(12, 2) NOT NULL,
  stock_after NUMERIC(12, 2) NOT NULL,
  reference_order_id INTEGER REFERENCES orders(id) ON DELETE SET NULL,
  reason TEXT,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_inventory_movements_ingredient ON inventory_movements (ingredient_id);