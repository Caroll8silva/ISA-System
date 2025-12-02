import { Router } from 'express';
import {
  getAllInterviews,
  updateInterviewStatus,
} from '../controllers/interviewController';
import { authMiddleware } from '../utils/authMiddleware';
import { roleMiddleware } from '../utils/roleMiddleware';

const router = Router();

router.use(authMiddleware);
router.use(roleMiddleware(['admin']));

router.get('/', getAllInterviews);
router.put('/:id/status', updateInterviewStatus);

export default router;
