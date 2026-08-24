# 💰 FinanFlow - App de Orçamento Pessoal

Aplicação moderna e completa de gestão financeira e orçamento pessoal construída com **Next.js 14+ (App Router)**, **Supabase** (PostgreSQL, Auth e Row Level Security), **Tailwind CSS**, **shadcn/ui** e **Recharts**.

---

## ✨ Funcionalidades Principais

- 🔐 **Autenticação Segura (Supabase Auth)**: Login, cadastro com e-mail/senha, Google OAuth e proteção de rotas com SSR Middleware.
- 📊 **Dashboard Analítico**:
  - Resumo de Saldo em Caixa, Receitas, Despesas e Taxa de Economia.
  - Gráfico de Rosca/Pizza com distribuição de gastos por categoria (Recharts).
  - Gráfico de Linha/Área com evolução mensal de receitas vs despesas.
  - Lista de transações recentes com filtros rápidos.
- 💳 **Gestão de Transações**:
  - CRUD completo com validação de dados via Zod.
  - Filtro por termo de busca, tipo (Receita/Despesa) e categoria.
  - Exportação instantânea para arquivo CSV.
- 🏷️ **Categorias Personalizadas**:
  - Criação e edição de categorias de despesa e receita com paleta de cores personalizada.
- 🎯 **Metas Financeiras (Financial Goals)**:
  - Criação de objetivos de economia (ex: Reserva de Emergência, Viagem, Carro).
  - Aporte financeiro rápido e cálculo em tempo real de porcentagem concluída.
- 📑 **Relatórios & Extratos**:
  - Balanço comparativo semestral com histórico de superávit.
  - Extrato analítico formatado e pronto para impressão ou exportação em PDF.
- 🎨 **Design Premium**:
  - Dark mode sofisticado com paleta de tons roxo, esmeralda e ardósia.
  - Efeitos de glassmorphism sutis e transições suaves.
  - Totalmente responsivo para Desktop, Tablets e Smartphones (com navegação inferior Mobile).

---

## 🛠️ Stack Tecnológica

- **Framework**: Next.js 14+ (App Router, React Server Components)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS com classes utilitárias e Glassmorphism
- **Componentes**: Baseados no padrão shadcn/ui & Lucide Icons
- **Gráficos**: Recharts
- **Validação**: React Hook Form + Zod
- **Backend/Banco**: Supabase (PostgreSQL, Auth & Row Level Security)

---

## 🚀 Como Executar o Projeto

### 1. Pré-requisitos
- Node.js 18+ ou superior instalado na máquina.

### 2. Instalar dependências
```bash
npm install
```

### 3. Configurar variáveis de ambiente
Crie ou edite o arquivo `.env.local` na raiz do projeto com as credenciais do seu projeto Supabase:
```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-aqui
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> **Nota:** A aplicação inclui modo de demonstração interativo com dados simulados ricos para que a interface funcione instantaneamente mesmo antes de conectar as chaves do Supabase.

### 4. Executar as Migrações no Supabase
Copie o conteúdo do arquivo [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql) e cole no **SQL Editor** do painel do seu projeto no Supabase, depois clique em **Run**.

Este script criará:
- Tabelas: `profiles`, `categories`, `transactions`, `financial_goals`.
- Todas as políticas de **Row Level Security (RLS)** para proteção de dados multi-usuário.
- Trigger que inicializa automaticamente o perfil e categorias padrão no cadastro de cada novo usuário.

### 5. Iniciar o servidor de desenvolvimento
```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

---

## 📁 Estrutura de Diretórios

```
├── supabase/
│   ├── migrations/
│   │   └── 001_initial_schema.sql   # Schema SQL completo e RLS
│   └── seed.sql                     # Dados de seed padrão
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx       # Tela de login
│   │   │   └── register/page.tsx    # Tela de cadastro
│   │   ├── (dashboard)/
│   │   │   ├── dashboard/page.tsx   # Dashboard analítico
│   │   │   ├── transactions/page.tsx# Gestão de transações
│   │   │   ├── categories/page.tsx  # Gestão de categorias
│   │   │   ├── goals/page.tsx       # Gestão de metas financeiras
│   │   │   └── reports/page.tsx     # Extrato e relatórios mensais
│   │   ├── auth/callback/route.ts   # Handler de autenticação OAuth
│   │   ├── globals.css              # Estilos globais e tokens de cores
│   │   ├── layout.tsx               # Root layout com metatags SEO
│   │   └── page.tsx                 # Redirecionamento inicial
│   ├── components/
│   │   ├── layout/                  # Sidebar, Navbar e Layout mestre
│   │   ├── dashboard/               # Cards e gráficos Recharts
│   │   ├── transactions/            # Modais, filtros e tabela de transações
│   │   ├── goals/                   # Cards de metas e aportes
│   │   ├── categories/              # Modais de categorias
│   │   └── ui/                      # Botões, inputs, cards, dialogs
│   ├── lib/
│   │   ├── supabase/                # Clients Browser, Server e Middleware
│   │   ├── validations/             # Schemas Zod
│   │   ├── mockData.ts              # Dados simulados para modo demo
│   │   └── utils.ts                 # Formatação de moeda BRL, datas, etc.
│   ├── types/
│   │   └── database.ts              # Tipos TypeScript do Supabase
│   └── middleware.ts                # Middleware de sessão Next.js
└── package.json
```
