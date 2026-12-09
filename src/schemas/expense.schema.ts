import { z } from 'zod';

export const createExpenseSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters'),
  amount: z.number().positive('Amount must be greater than 0'),
  category: z.enum(['food', 'travel', 'bills', 'other']),
});

export type CreateExpenseInput = z.infer<typeof createExpenseSchema>;