-- ==============================================================================
-- Schema Inicial: App de Orçamento Pessoal
-- Supabase PostgreSQL + Row Level Security (RLS)
-- ==============================================================================

-- Habilita extensão UUID se necessário
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ------------------------------------------------------------------------------
-- 1. TABELA DE PERFIS DE USUÁRIO (profiles)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT,
    email TEXT,
    avatar_url TEXT,
    monthly_income NUMERIC(12, 2) DEFAULT 0.00,
    currency VARCHAR(10) DEFAULT 'BRL',
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ------------------------------------------------------------------------------
-- 2. TABELA DE CATEGORIAS (categories)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    icon VARCHAR(50) DEFAULT 'Tag',
    color VARCHAR(20) DEFAULT '#7C3AED',
    type VARCHAR(20) CHECK (type IN ('income', 'expense', 'both')) DEFAULT 'expense',
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ------------------------------------------------------------------------------
-- 3. TABELA DE TRANSAÇÕES (transactions)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
    type VARCHAR(20) NOT NULL CHECK (type IN ('income', 'expense')),
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ------------------------------------------------------------------------------
-- 4. TABELA DE METAS FINANCEIRAS (financial_goals)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.financial_goals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    target_amount NUMERIC(12, 2) NOT NULL CHECK (target_amount > 0),
    current_amount NUMERIC(12, 2) DEFAULT 0.00 CHECK (current_amount >= 0),
    deadline DATE,
    color VARCHAR(20) DEFAULT '#10B981',
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ------------------------------------------------------------------------------
-- ÍNDICES PARA PERFORMANCE
-- ------------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_transactions_user_date ON public.transactions(user_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_category ON public.transactions(category_id);
CREATE INDEX IF NOT EXISTS idx_transactions_type ON public.transactions(user_id, type);
CREATE INDEX IF NOT EXISTS idx_categories_user ON public.categories(user_id);
CREATE INDEX IF NOT EXISTS idx_goals_user ON public.financial_goals(user_id);

-- ------------------------------------------------------------------------------
-- HABILITAÇÃO DO ROW LEVEL SECURITY (RLS)
-- ------------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.financial_goals ENABLE ROW LEVEL SECURITY;

-- ------------------------------------------------------------------------------
-- POLÍTICAS RLS: PROFILES
-- ------------------------------------------------------------------------------
CREATE POLICY "Users can view own profile" 
    ON public.profiles FOR SELECT 
    USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" 
    ON public.profiles FOR UPDATE 
    USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" 
    ON public.profiles FOR INSERT 
    WITH CHECK (auth.uid() = id);

-- ------------------------------------------------------------------------------
-- POLÍTICAS RLS: CATEGORIES
-- ------------------------------------------------------------------------------
CREATE POLICY "Users can view own categories and default categories" 
    ON public.categories FOR SELECT 
    USING (auth.uid() = user_id OR is_default = TRUE);

CREATE POLICY "Users can insert own categories" 
    ON public.categories FOR INSERT 
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own categories" 
    ON public.categories FOR UPDATE 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own categories" 
    ON public.categories FOR DELETE 
    USING (auth.uid() = user_id);

-- ------------------------------------------------------------------------------
-- POLÍTICAS RLS: TRANSACTIONS
-- ------------------------------------------------------------------------------
CREATE POLICY "Users can view own transactions" 
    ON public.transactions FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own transactions" 
    ON public.transactions FOR INSERT 
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own transactions" 
    ON public.transactions FOR UPDATE 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own transactions" 
    ON public.transactions FOR DELETE 
    USING (auth.uid() = user_id);

-- ------------------------------------------------------------------------------
-- POLÍTICAS RLS: FINANCIAL GOALS
-- ------------------------------------------------------------------------------
CREATE POLICY "Users can view own financial goals" 
    ON public.financial_goals FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own financial goals" 
    ON public.financial_goals FOR INSERT 
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own financial goals" 
    ON public.financial_goals FOR UPDATE 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own financial goals" 
    ON public.financial_goals FOR DELETE 
    USING (auth.uid() = user_id);

-- ------------------------------------------------------------------------------
-- TRIGGER PARA NOVO USUÁRIO: CRIAÇÃO DE PERFIL E CATEGORIAS PADRÃO
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    -- Insere o perfil básico
    INSERT INTO public.profiles (id, name, email, avatar_url)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
        NEW.email,
        NEW.raw_user_meta_data->>'avatar_url'
    );

    -- Insere categorias padrão de Despesas para o novo usuário
    INSERT INTO public.categories (user_id, name, icon, color, type) VALUES
        (NEW.id, 'Alimentação', 'Utensils', '#EF4444', 'expense'),
        (NEW.id, 'Moradia', 'Home', '#F97316', 'expense'),
        (NEW.id, 'Transporte', 'Car', '#F59E0B', 'expense'),
        (NEW.id, 'Saúde', 'HeartPulse', '#EC4899', 'expense'),
        (NEW.id, 'Educação', 'GraduationCap', '#8B5CF6', 'expense'),
        (NEW.id, 'Lazer', 'Gamepad2', '#3B82F6', 'expense'),
        (NEW.id, 'Compras', 'ShoppingBag', '#06B6D4', 'expense'),
        (NEW.id, 'Outros Gastos', 'HelpCircle', '#6B7280', 'expense');

    -- Insere categorias padrão de Receitas para o novo usuário
    INSERT INTO public.categories (user_id, name, icon, color, type) VALUES
        (NEW.id, 'Salário', 'Briefcase', '#10B981', 'income'),
        (NEW.id, 'Investimentos', 'TrendingUp', '#059669', 'income'),
        (NEW.id, 'Freelance', 'Laptop', '#14B8A6', 'income'),
        (NEW.id, 'Outras Receitas', 'Coins', '#84CC16', 'income');

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
