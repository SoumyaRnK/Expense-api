import { Router } from 'express';
import type { Request, Response } from 'express';
import { createExpenseSchema } from '../schemas/expense.schema.js';

const router: ReturnType<typeof Router> = Router();

interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
}

const expenses: Expense[] = [];

// GET /api/expenses
router.get('/', (_req: Request, res: Response) => {
  res.json({ count: expenses.length, data: expenses });
});

// POST /api/expenses
router.post('/', (req: Request, res: Response) => {
  const parsed = createExpenseSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten().fieldErrors });
    return;
  }

  const newExpense: Expense = {
    id: crypto.randomUUID(),
    ...parsed.data,
  };
  expenses.push(newExpense);
  res.status(201).json({ data: newExpense });
});

export default router;