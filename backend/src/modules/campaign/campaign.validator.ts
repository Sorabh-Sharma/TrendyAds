import { z } from 'zod';

export const createCampaignSchema = z.object({
  name: z.string().min(2, 'Name is required and must be at least 2 characters'),
  description: z.string().optional(),
  status: z.enum(['DRAFT', 'ACTIVE', 'PAUSED', 'COMPLETED', 'CANCELLED']).optional(),
  budget: z.number().min(0, 'Budget must be positive'),
  startDate: z.string().datetime().optional().or(z.date().optional()),
  endDate: z.string().datetime().optional().or(z.date().optional()),
});

export const updateCampaignSchema = createCampaignSchema.partial();
