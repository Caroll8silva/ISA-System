import { Router } from 'express';
import { getLogs } from '../controllers/logController';
import { authMiddleware } from '../utils/authMiddleware';
import { roleMiddleware } from '../utils/roleMiddleware';

const router = Router();

router.use(authMiddleware);
router.use(roleMiddleware(['admin']));

router.get('/', getLogs);

export default router;
