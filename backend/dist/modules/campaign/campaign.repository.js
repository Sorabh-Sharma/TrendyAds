"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CampaignRepository = void 0;
const database_config_1 = __importDefault(require("../../config/database.config"));
class CampaignRepository {
    async createCampaign(data) {
        return database_config_1.default.campaign.create({ data });
    }
    async findById(id) {
        return database_config_1.default.campaign.findUnique({
            where: { id },
            include: {
                user: { select: { name: true, email: true } },
                advertisements: true,
            },
        });
    }
    async findByUserId(userId) {
        return database_config_1.default.campaign.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            include: {
                _count: {
                    select: { advertisements: true }
                }
            }
        });
    }
    async updateCampaign(id, userId, data) {
        return database_config_1.default.campaign.update({
            where: { id },
            data,
        });
    }
    async deleteCampaign(id) {
        return database_config_1.default.campaign.delete({
            where: { id },
        });
    }
}
exports.CampaignRepository = CampaignRepository;
//# sourceMappingURL=campaign.repository.js.map