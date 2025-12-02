import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';

export const adminLogin = asyncHandler(async (req: Request, res: Response) => {
  res.json(ApiResponse.success(null, 'Admin login placeholder'));
});

export const callerLogin = asyncHandler(async (req: Request, res: Response) => {
  res.json(ApiResponse.success(null, 'Caller login placeholder'));
});
