"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CampaignController = void 0;
const campaign_service_1 = require("./campaign.service");
const campaign_validator_1 = require("./campaign.validator");
const zod_1 = require("zod");
const campaignService = new campaign_service_1.CampaignService();
class CampaignController {
    async create(req, res) {
        try {
            const userId = req.user?.userId;
            if (!userId)
                return res.status(401).json({ message: 'Unauthorized' });
            const validatedData = campaign_validator_1.createCampaignSchema.parse(req.body);
            // Convert date strings to Data objects if provided
            const dataToSave = {
                ...validatedData,
                startDate: validatedData.startDate ? new Date(validatedData.startDate) : undefined,
                endDate: validatedData.endDate ? new Date(validatedData.endDate) : undefined,
            };
            const campaign = await campaignService.createCampaign(userId, dataToSave);
            return res.status(201).json({ message: 'Campaign created successfully', data: campaign });
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ errors: error.errors });
            }
            return res.status(400).json({ message: error.message });
        }
    }
    async getMyCampaigns(req, res) {
        try {
            const userId = req.user?.userId;
            if (!userId)
                return res.status(401).json({ message: 'Unauthorized' });
            const campaigns = await campaignService.getUserCampaigns(userId);
            return res.status(200).json({ data: campaigns });
        }
        catch (error) {
            return res.status(500).json({ message: 'Failed to retrieve campaigns' });
        }
    }
    async getCampaign(req, res) {
        try {
            const userId = req.user?.userId;
            const role = req.user?.role;
            if (!userId || !role)
                return res.status(401).json({ message: 'Unauthorized' });
            const campaign = await campaignService.getCampaignById(req.params.id, userId, role);
            return res.status(200).json({ data: campaign });
        }
        catch (error) {
            return res.status(403).json({ message: error.message });
        }
    }
    async update(req, res) {
        try {
            const userId = req.user?.userId;
            const role = req.user?.role;
            if (!userId || !role)
                return res.status(401).json({ message: 'Unauthorized' });
            const validatedData = campaign_validator_1.updateCampaignSchema.parse(req.body);
            const dataToUpdate = { ...validatedData };
            if (validatedData.startDate)
                dataToUpdate.startDate = new Date(validatedData.startDate);
            if (validatedData.endDate)
                dataToUpdate.endDate = new Date(validatedData.endDate);
            const campaign = await campaignService.updateCampaign(req.params.id, userId, role, dataToUpdate);
            return res.status(200).json({ message: 'Campaign updated', data: campaign });
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ errors: error.errors });
            }
            return res.status(403).json({ message: error.message });
        }
    }
    async delete(req, res) {
        try {
            const userId = req.user?.userId;
            const role = req.user?.role;
            if (!userId || !role)
                return res.status(401).json({ message: 'Unauthorized' });
            await campaignService.deleteCampaign(req.params.id, userId, role);
            return res.status(200).json({ message: 'Campaign deleted successfully' });
        }
        catch (error) {
            return res.status(403).json({ message: error.message });
        }
    }
}
exports.CampaignController = CampaignController;
//# sourceMappingURL=campaign.controller.js.map