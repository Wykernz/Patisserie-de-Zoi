-- Sample Customers
INSERT INTO customers (name, phone, email, address, notes)
VALUES
  ('Tita Sarah', '0917-555-0101', 'sarah@example.com', 'Brgy. Payahan, Calbayog City', 'Prefers less sweet banana cake'),
  ('Nanay Ami', '0918-555-0102', 'ami@example.com', 'Cautod, Calbayog City', 'Regular weekend family orders'),
  ('Trina Isla', '0919-555-0103', 'trina@example.com', 'Obrero, Calbayog City', 'Orders party trays')
ON CONFLICT DO NOTHING;

-- Sample Ingredients (cost_per_unit_cents is cost per 1g, 1ml, or 1pc)
INSERT INTO ingredients (name, unit, stock_qty, reorder_level, cost_per_unit_cents)
VALUES
  ('All-Purpose Flour', 'g', 5000, 1500, 6.5000),
  ('Ripe Lakatan Bananas', 'g', 4000, 1200, 8.0000),
  ('Grated Cassava', 'g', 3500, 1000, 7.0000),
  ('Coconut Milk', 'ml', 2400, 800, 12.0000),
  ('Brown Sugar', 'g', 3000, 1000, 7.5000),
  ('Large Eggs', 'pcs', 36, 12, 950.0000),
  ('Cake Box 8x8', 'pcs', 15, 20, 2200.0000)
ON CONFLICT (name) DO NOTHING;

-- Sample Products
INSERT INTO products (name, category, description, price_cents, cost_mode, manual_cost_cents, unit_cost_cents, is_active)
VALUES
  ('Classic Banana Cake Loaf', 'cake', 'Moist homemade banana loaf topped with walnuts', 22000, 'recipe', 0, 8800, TRUE),
  ('Creamy Cassava Cake (8x8)', 'cake', 'Traditional baked cassava cake with macapuno custard', 28000, 'recipe', 0, 11200, TRUE),
  ('Moist Chocolate Cake', 'cake', 'Rich dark chocolate ganache cake', 45000, 'manual', 18500, 18500, TRUE),
  ('Ensaymada Box of 6', 'pastry', 'Soft brioche buns with butter, sugar, and edam cheese', 24000, 'manual', 9500, 9500, TRUE)
ON CONFLICT DO NOTHING;

-- Sample Expenses
INSERT INTO expenses (category, description, amount_cents, expense_date, notes)
VALUES
  ('packaging', '50 pcs Kraft Pastry Boxes and Ribbons', 125000, CURRENT_DATE - INTERVAL '5 days', 'Local packaging supplier'),
  ('utilities', 'LPG Refill for Baking Oven', 98000, CURRENT_DATE - INTERVAL '3 days', '11kg tank'),
  ('marketing', 'Facebook Boosted Post for Weekend Pre-orders', 30000, CURRENT_DATE - INTERVAL '1 day', '3-day local ad')
ON CONFLICT DO NOTHING;