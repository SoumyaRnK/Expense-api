import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import expenseRoutes from './routes/expense.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Built-in middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Feature routes
app.use('/api/expenses', expenseRoutes);

// Global error handler (must have 4 parameters)
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});