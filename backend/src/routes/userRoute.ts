import { Router } from 'express';
const router = Router();
import { createUser, getUser, getUserById, updateUser, deleteUser} from '../controllers/userController';

router.get('/', getUser);
router.post('/', createUser);
router.get('/:id', getUserById);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;
