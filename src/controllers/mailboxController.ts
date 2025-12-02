import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';

export const createMailbox = asyncHandler(async (req: Request, res: Response) => {
  res.json(ApiResponse.success(null, 'Create mailbox placeholder'));
});

export const updateMailbox = asyncHandler(async (req: Request, res: Response) => {
  res.json(ApiResponse.success(null, 'Update mailbox placeholder'));
});

export const deactivateMailbox = asyncHandler(async (req: Request, res: Response) => {
  res.json(ApiResponse.success(null, 'Deactivate mailbox placeholder'));
});

export const getAllMailboxes = asyncHandler(async (req: Request, res: Response) => {
  res.json(ApiResponse.success([], 'Get all mailboxes placeholder'));
});
