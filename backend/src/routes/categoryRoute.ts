import {Router} from 'express';
const router = Router();
import { createCategory, getCategories, getCategoryById, updateCategory, deleteCategory } from '../controllers/categoryController';

router.get('/user/:userId', getCategories);
router.get('/:id', getCategoryById);
router.post('/', createCategory);
router.put('/:id', updateCategory);
router.delete('/:id', deleteCategory);

export default router;