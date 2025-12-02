import { Router } from 'express';
import {
  submitAvailability,
  getCallerDashboard,
} from '../controllers/availabilityController';
import { authMiddleware } from '../utils/authMiddleware';
import { roleMiddleware } from '../utils/roleMiddleware';

const router = Router();

router.use(authMiddleware);
router.use(roleMiddleware(['caller']));

router.post('/', submitAvailability);
router.get('/dashboard', getCallerDashboard);

export default router;
