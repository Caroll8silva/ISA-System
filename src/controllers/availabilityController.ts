import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';

export const submitAvailability = asyncHandler(async (req: Request, res: Response) => {
  res.json(ApiResponse.success(null, 'Submit availability placeholder'));
});

export const getCallerDashboard = asyncHandler(async (req: Request, res: Response) => {
  res.json(ApiResponse.success(null, 'Get caller dashboard placeholder'));
});
