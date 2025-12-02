import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const createCallerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  timezone: z.string().optional(),
  status: z.enum(['active', 'inactive']).default('active'),
});

export const updateCallerSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email().optional(),
  timezone: z.string().optional(),
  status: z.enum(['active', 'inactive']).optional(),
});
