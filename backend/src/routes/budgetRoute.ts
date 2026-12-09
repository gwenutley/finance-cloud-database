import { Router } from 'express';
const router = Router();
import { createBudget, getBudgets, getBudgetById, updateBudget, deleteBudget } from '../controllers/budgetController';

router.get('/user/:userId', getBudgets);
router.get('/:id', getBudgetById);
router.post('/', createBudget);
router.put('/:id', updateBudget);
router.delete('/:id', deleteBudget);

export default router;