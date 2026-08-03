import { z } from 'zod';

export const createAdSchema = z.object({
  title: z.string().min(3, 'Title is required and must be at least 3 characters'),
  description: z.string().optional(),
  type: z.enum(['BANNER', 'VIDEO', 'NATIVE', 'SPONSORED']).default('BANNER'),
  mediaUrl: z.string().url('Invalid URL').optional().or(z.literal('')),
  targetUrl: z.string().url('Invalid URL').optional().or(z.literal('')),
  tags: z.array(z.string()).optional(),
  budget: z.number().min(0, 'Budget must be positive').optional(),
  campaignId: z.string().uuid().optional(),
});

export const updateAdSchema = createAdSchema.partial().extend({
  status: z.enum(['DRAFT', 'PENDING_REVIEW', 'ACTIVE', 'PAUSED', 'REJECTED', 'ARCHIVED']).optional(),
});
