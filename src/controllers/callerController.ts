import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';

export const createCaller = asyncHandler(async (req: Request, res: Response) => {
  res.json(ApiResponse.success(null, 'Create caller placeholder'));
});

export const updateCaller = asyncHandler(async (req: Request, res: Response) => {
  res.json(ApiResponse.success(null, 'Update caller placeholder'));
});

export const deactivateCaller = asyncHandler(async (req: Request, res: Response) => {
  res.json(ApiResponse.success(null, 'Deactivate caller placeholder'));
});

export const getAllCallers = asyncHandler(async (req: Request, res: Response) => {
  res.json(ApiResponse.success([], 'Get all callers placeholder'));
});
