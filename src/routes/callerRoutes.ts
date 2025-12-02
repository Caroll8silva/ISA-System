import { Router } from 'express';
import {
  createCaller,
  updateCaller,
  deactivateCaller,
  getAllCallers,
} from '../controllers/callerController';
import { authMiddleware } from '../utils/authMiddleware';
import { roleMiddleware } from '../utils/roleMiddleware';

const router = Router();

router.use(authMiddleware);
router.use(roleMiddleware(['admin']));

router.post('/', createCaller);
router.put('/:id', updateCaller);
router.delete('/:id', deactivateCaller);
router.get('/', getAllCallers);

export default router;
