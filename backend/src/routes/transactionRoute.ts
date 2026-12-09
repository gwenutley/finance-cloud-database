import { Router } from 'express';
const router = Router();
import { createTransaction, getAllTransactions, getTransactionsByCategoryId, getTransactionById, updateTransaction, deleteTransaction, getTransactionsByBudgetId } from '../controllers/transactionController';

router.get('/user/:userId', getAllTransactions);
router.get('/budget/:budgetId', getTransactionsByBudgetId);
router.get('/category/:categoryId', getTransactionsByCategoryId);
router.get('/:id', getTransactionById);
router.post('/', createTransaction);
router.put('/:id', updateTransaction);
router.delete('/:id', deleteTransaction);   

export default router;