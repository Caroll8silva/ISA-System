import { Router } from 'express';
import { adminLogin, callerLogin } from '../controllers/authController';

const router = Router();

router.post('/admin/login', adminLogin);
router.post('/caller/login', callerLogin);

export default router;
