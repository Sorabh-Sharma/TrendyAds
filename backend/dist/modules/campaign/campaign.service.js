"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CampaignService = void 0;
const campaign_repository_1 = require("./campaign.repository");
class CampaignService {
    constructor(campaignRepository = new campaign_repository_1.CampaignRepository()) {
        this.campaignRepository = campaignRepository;
    }
    async createCampaign(userId, data) {
        return this.campaignRepository.createCampaign({ ...data, userId });
    }
    async getCampaignById(id, userId, role) {
        const campaign = await this.campaignRepository.findById(id);
        if (!campaign)
            throw new Error('Campaign not found');
        if (campaign.userId !== userId && role !== 'ADMIN') {
            throw new Error('Access denied. You do not own this campaign.');
        }
        return campaign;
    }
    async getUserCampaigns(userId) {
        return this.campaignRepository.findByUserId(userId);
    }
    async updateCampaign(id, userId, role, data) {
        await this.getCampaignById(id, userId, role); // Access check
        return this.campaignRepository.updateCampaign(id, userId, data);
    }
    async deleteCampaign(id, userId, role) {
        await this.getCampaignById(id, userId, role); // Access check
        return this.campaignRepository.deleteCampaign(id);
    }
}
exports.CampaignService = CampaignService;
//# sourceMappingURL=campaign.service.js.map