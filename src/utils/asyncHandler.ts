import { Request, Response } from 'express';

export const asyncHandler = (
  fn: (req: Request, res: Response) => Promise<any>
) => {
  return (req: Request, res: Response, next: any) => {
    Promise.resolve(fn(req, res)).catch(next);
  };
};
