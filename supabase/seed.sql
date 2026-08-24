-- ==============================================================================
-- Seed de Dados Opcional (para popular dados de teste)
-- ==============================================================================

-- Categorias globais padrão (caso não use por user_id)
INSERT INTO public.categories (name, icon, color, type, is_default) VALUES
    ('Alimentação', 'Utensils', '#EF4444', 'expense', TRUE),
    ('Moradia', 'Home', '#F97316', 'expense', TRUE),
    ('Transporte', 'Car', '#F59E0B', 'expense', TRUE),
    ('Saúde', 'HeartPulse', '#EC4899', 'expense', TRUE),
    ('Lazer', 'Gamepad2', '#3B82F6', 'expense', TRUE),
    ('Salário', 'Briefcase', '#10B981', 'income', TRUE),
    ('Investimentos', 'TrendingUp', '#059669', 'income', TRUE)
ON CONFLICT DO NOTHING;
