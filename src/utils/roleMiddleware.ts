import { Request, Response, NextFunction } from 'express';
import { AuthRequest } from './authMiddleware';

export const roleMiddleware = (allowedRoles: ('admin' | 'caller')[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = (req as AuthRequest).userRole;

    if (!userRole || !allowedRoles.includes(userRole)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied',
      });
    }

    next();
  };
};
