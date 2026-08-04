"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminRepository = void 0;
const database_config_1 = __importDefault(require("../../config/database.config"));
class AdminRepository {
    async getDashboardStats() {
        const [users, advertisements, campaigns, pendingAds, pendingCampaigns] = await Promise.all([
            database_config_1.default.user.count(),
            database_config_1.default.advertisement.count(),
            database_config_1.default.campaign.count(),
            database_config_1.default.advertisement.count({ where: { status: 'PENDING_REVIEW' } }),
            database_config_1.default.campaign.count({ where: { status: 'DRAFT' } }),
        ]);
        return {
            users,
            advertisements,
            campaigns,
            pendingAds,
            pendingCampaigns,
        };
    }
    async listUsers() {
        return database_config_1.default.user.findMany({
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                isSuspended: true,
                createdAt: true,
                updatedAt: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findUserById(id) {
        return database_config_1.default.user.findUnique({
            where: { id },
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                isSuspended: true,
                createdAt: true,
                updatedAt: true,
            },
        });
    }
    async updateUserRole(id, role) {
        return database_config_1.default.user.update({
            where: { id },
            data: { role },
        });
    }
    async suspendUser(id) {
        return database_config_1.default.user.update({
            where: { id },
            data: { isSuspended: true },
        });
    }
    async unsuspendUser(id) {
        return database_config_1.default.user.update({
            where: { id },
            data: { isSuspended: false },
        });
    }
    async listAdsByStatus(status) {
        return database_config_1.default.advertisement.findMany({
            where: { status },
            include: {
                user: { select: { id: true, name: true, email: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findAdById(id) {
        return database_config_1.default.advertisement.findUnique({
            where: { id },
            include: {
                user: { select: { id: true, name: true, email: true } },
            },
        });
    }
    async updateAdStatus(id, status) {
        return database_config_1.default.advertisement.update({
            where: { id },
            data: { status },
        });
    }
    async listCampaignsByStatus(status) {
        return database_config_1.default.campaign.findMany({
            where: { status },
            include: {
                user: { select: { id: true, name: true, email: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findCampaignById(id) {
        return database_config_1.default.campaign.findUnique({
            where: { id },
            include: {
                user: { select: { id: true, name: true, email: true } },
            },
        });
    }
    async updateCampaignStatus(id, status) {
        return database_config_1.default.campaign.update({
            where: { id },
            data: { status },
        });
    }
}
exports.AdminRepository = AdminRepository;
//# sourceMappingURL=admin.repository.js.map