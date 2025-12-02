import { Router } from 'express';
import authRoutes from './authRoutes';
import callerRoutes from './callerRoutes';
import mailboxRoutes from './mailboxRoutes';
import interviewRoutes from './interviewRoutes';
import availabilityRoutes from './availabilityRoutes';
import logRoutes from './logRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/callers', callerRoutes);
router.use('/mailboxes', mailboxRoutes);
router.use('/interviews', interviewRoutes);
router.use('/availability', availabilityRoutes);
router.use('/logs', logRoutes);

export default router;
