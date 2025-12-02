import { Router } from 'express';
import {
  createMailbox,
  updateMailbox,
  deactivateMailbox,
  getAllMailboxes,
} from '../controllers/mailboxController';
import { authMiddleware } from '../utils/authMiddleware';
import { roleMiddleware } from '../utils/roleMiddleware';

const router = Router();

router.use(authMiddleware);
router.use(roleMiddleware(['admin']));

router.post('/', createMailbox);
router.put('/:id', updateMailbox);
router.delete('/:id', deactivateMailbox);
router.get('/', getAllMailboxes);

export default router;
