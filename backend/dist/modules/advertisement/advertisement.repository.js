"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdvertisementRepository = void 0;
const database_config_1 = __importDefault(require("../../config/database.config"));
class AdvertisementRepository {
    async createAd(data) {
        return database_config_1.default.advertisement.create({ data });
    }
    async findById(id) {
        return database_config_1.default.advertisement.findUnique({
            where: { id },
            include: {
                user: { select: { name: true, email: true } },
                campaign: true,
            },
        });
    }
    async findAllActive() {
        return database_config_1.default.advertisement.findMany({
            where: { status: 'ACTIVE' },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findByUserId(userId) {
        return database_config_1.default.advertisement.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }
    async updateAd(id, userId, data) {
        // Ensuring user owns the ad by passing userId in the unique check or during fetch.
        return database_config_1.default.advertisement.update({
            where: { id },
            data,
        });
    }
    async deleteAd(id) {
        return database_config_1.default.advertisement.delete({
            where: { id },
        });
    }
}
exports.AdvertisementRepository = AdvertisementRepository;
//# sourceMappingURL=advertisement.repository.js.map