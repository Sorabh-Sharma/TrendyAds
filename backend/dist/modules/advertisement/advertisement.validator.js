"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAdSchema = exports.createAdSchema = void 0;
const zod_1 = require("zod");
exports.createAdSchema = zod_1.z.object({
    title: zod_1.z.string().min(3, 'Title is required and must be at least 3 characters'),
    description: zod_1.z.string().optional(),
    type: zod_1.z.enum(['BANNER', 'VIDEO', 'NATIVE', 'SPONSORED']).default('BANNER'),
    mediaUrl: zod_1.z.string().url('Invalid URL').optional().or(zod_1.z.literal('')),
    targetUrl: zod_1.z.string().url('Invalid URL').optional().or(zod_1.z.literal('')),
    tags: zod_1.z.array(zod_1.z.string()).optional(),
    budget: zod_1.z.number().min(0, 'Budget must be positive').optional(),
    campaignId: zod_1.z.string().uuid().optional(),
});
exports.updateAdSchema = exports.createAdSchema.partial().extend({
    status: zod_1.z.enum(['DRAFT', 'PENDING_REVIEW', 'ACTIVE', 'PAUSED', 'REJECTED', 'ARCHIVED']).optional(),
});
//# sourceMappingURL=advertisement.validator.js.map