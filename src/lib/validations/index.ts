import { z } from 'zod';

export const transactionSchema = z.object({
  title: z.string().min(2, 'O título deve ter pelo menos 2 caracteres'),
  amount: z.coerce.number().positive('O valor deve ser maior que zero'),
  type: z.enum(['income', 'expense'], {
    required_error: 'Selecione o tipo de transação',
  }),
  category_id: z.string().min(1, 'Selecione uma categoria'),
  date: z.string().min(1, 'A data é obrigatória'),
  description: z.string().optional().nullable(),
});

export type TransactionFormValues = z.infer<typeof transactionSchema>;

export const goalSchema = z.object({
  title: z.string().min(2, 'O título da meta deve ter pelo menos 2 caracteres'),
  target_amount: z.coerce.number().positive('O valor alvo deve ser maior que zero'),
  current_amount: z.coerce.number().min(0, 'O valor atual não pode ser negativo').default(0),
  deadline: z.string().optional().nullable(),
  color: z.string().default('#10B981'),
});

export type GoalFormValues = z.infer<typeof goalSchema>;

export const categorySchema = z.object({
  name: z.string().min(2, 'O nome da categoria deve ter pelo menos 2 caracteres'),
  icon: z.string().default('Tag'),
  color: z.string().default('#7C3AED'),
  type: z.enum(['income', 'expense', 'both']),
});

export type CategoryFormValues = z.infer<typeof categorySchema>;

export const loginSchema = z.object({
  email: z.string().email('Insira um e-mail válido'),
  password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  name: z.string().min(2, 'Insira seu nome completo'),
  email: z.string().email('Insira um e-mail válido'),
  password: z.string().min(6, 'A senha deve ter no mínimo 6 caracteres'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'As senhas não coincidem',
  path: ['confirmPassword'],
});

export type RegisterFormValues = z.infer<typeof registerSchema>;
