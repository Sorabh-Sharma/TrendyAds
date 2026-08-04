"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const admin_repository_1 = require("./admin.repository");
class AdminService {
    constructor(adminRepository = new admin_repository_1.AdminRepository()) {
        this.adminRepository = adminRepository;
    }
    async getDashboardStats() {
        return this.adminRepository.getDashboardStats();
    }
    async getUsers() {
        return this.adminRepository.listUsers();
    }
    async getUserById(id) {
        const user = await this.adminRepository.findUserById(id);
        if (!user)
            throw new Error('User not found');
        return user;
    }
    async updateUserRole(id, role) {
        await this.getUserById(id);
        return this.adminRepository.updateUserRole(id, role);
    }
    async suspendUser(id) {
        const user = await this.getUserById(id);
        if (user.isSuspended) {
            throw new Error('User is already suspended.');
        }
        return this.adminRepository.suspendUser(id);
    }
    async unsuspendUser(id) {
        const user = await this.getUserById(id);
        if (!user.isSuspended) {
            throw new Error('User is not suspended.');
        }
        return this.adminRepository.unsuspendUser(id);
    }
    async getPendingAds() {
        return this.adminRepository.listAdsByStatus('PENDING_REVIEW');
    }
    async approveAd(id) {
        await this.getAdById(id);
        return this.adminRepository.updateAdStatus(id, 'ACTIVE');
    }
    async rejectAd(id) {
        await this.getAdById(id);
        return this.adminRepository.updateAdStatus(id, 'REJECTED');
    }
    async getPendingCampaigns() {
        return this.adminRepository.listCampaignsByStatus('DRAFT');
    }
    async approveCampaign(id) {
        await this.getCampaignById(id);
        return this.adminRepository.updateCampaignStatus(id, 'ACTIVE');
    }
    async rejectCampaign(id) {
        await this.getCampaignById(id);
        return this.adminRepository.updateCampaignStatus(id, 'CANCELLED');
    }
    async getAdById(id) {
        const ad = await this.adminRepository.findAdById(id);
        if (!ad)
            throw new Error('Advertisement not found');
        return ad;
    }
    async getCampaignById(id) {
        const campaign = await this.adminRepository.findCampaignById(id);
        if (!campaign)
            throw new Error('Campaign not found');
        return campaign;
    }
}
exports.AdminService = AdminService;
//# sourceMappingURL=admin.service.js.map