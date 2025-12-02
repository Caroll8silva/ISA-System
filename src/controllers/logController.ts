import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';

export const getLogs = asyncHandler(async (req: Request, res: Response) => {
  res.json(ApiResponse.success([], 'Get logs placeholder'));
});
