import { z } from 'zod';

export const createMailboxSchema = z.object({
  email: z.string().email(),
  imapHost: z.string(),
  imapPort: z.number().int().positive(),
  password: z.string(),
  ssl: z.boolean(),
  callerId: z.number().int().positive(),
});

export const updateMailboxSchema = z.object({
  email: z.string().email().optional(),
  imapHost: z.string().optional(),
  imapPort: z.number().int().positive().optional(),
  password: z.string().optional(),
  ssl: z.boolean().optional(),
  callerId: z.number().int().positive().optional(),
  status: z.enum(['active', 'inactive']).optional(),
});
