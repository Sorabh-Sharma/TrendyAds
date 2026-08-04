"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCampaignSchema = exports.createCampaignSchema = void 0;
const zod_1 = require("zod");
exports.createCampaignSchema = zod_1.z.object({
    name: zod_1.z.string().min(2, 'Name is required and must be at least 2 characters'),
    description: zod_1.z.string().optional(),
    status: zod_1.z.enum(['DRAFT', 'ACTIVE', 'PAUSED', 'COMPLETED', 'CANCELLED']).optional(),
    budget: zod_1.z.number().min(0, 'Budget must be positive'),
    startDate: zod_1.z.string().datetime().optional().or(zod_1.z.date().optional()),
    endDate: zod_1.z.string().datetime().optional().or(zod_1.z.date().optional()),
});
exports.updateCampaignSchema = exports.createCampaignSchema.partial();
//# sourceMappingURL=campaign.validator.js.map