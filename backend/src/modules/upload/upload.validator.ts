import { z } from 'zod';

export const attachUploadSchema = z.object({
  advertisementId: z.string().uuid('Invalid Advertisement ID'),
});
