import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';

export const getAllInterviews = asyncHandler(async (req: Request, res: Response) => {
  res.json(ApiResponse.success([], 'Get all interviews placeholder'));
});

export const updateInterviewStatus = asyncHandler(async (req: Request, res: Response) => {
  res.json(ApiResponse.success(null, 'Update interview status placeholder'));
});
