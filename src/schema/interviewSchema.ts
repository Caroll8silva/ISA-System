import { z } from 'zod';

export const availabilitySchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  timeRanges: z.array(
    z.object({
      startTime: z.string().regex(/^\d{2}:\d{2}$/),
      endTime: z.string().regex(/^\d{2}:\d{2}$/),
    })
  ),
});

export const updateInterviewStatusSchema = z.object({
  status: z.enum(['new', 'assigned', 'completed']),
});
