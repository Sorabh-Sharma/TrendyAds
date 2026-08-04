"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdvertisementController = void 0;
const advertisement_service_1 = require("./advertisement.service");
const advertisement_validator_1 = require("./advertisement.validator");
const zod_1 = require("zod");
const adService = new advertisement_service_1.AdvertisementService();
class AdvertisementController {
    async create(req, res) {
        try {
            const userId = req.user?.userId;
            if (!userId)
                return res.status(401).json({ message: 'Unauthorized' });
            const validatedData = advertisement_validator_1.createAdSchema.parse(req.body);
            const ad = await adService.createAd(userId, validatedData);
            return res.status(201).json({ message: 'Advertisement created successfully', data: ad });
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ errors: error.errors });
            }
            return res.status(400).json({ message: error.message });
        }
    }
    async getMyAds(req, res) {
        try {
            const userId = req.user?.userId;
            if (!userId)
                return res.status(401).json({ message: 'Unauthorized' });
            const ads = await adService.getUserAds(userId);
            return res.status(200).json({ data: ads });
        }
        catch (error) {
            return res.status(500).json({ message: 'Failed to retrieve your ads' });
        }
    }
    async getActiveAds(req, res) {
        try {
            const ads = await adService.getAllActiveAds();
            return res.status(200).json({ data: ads });
        }
        catch (error) {
            return res.status(500).json({ message: 'Failed to retrieve active ads' });
        }
    }
    async getAd(req, res) {
        try {
            const ad = await adService.getAdById(req.params.id);
            return res.status(200).json({ data: ad });
        }
        catch (error) {
            return res.status(404).json({ message: error.message });
        }
    }
    async update(req, res) {
        try {
            const userId = req.user?.userId;
            const role = req.user?.role;
            if (!userId || !role)
                return res.status(401).json({ message: 'Unauthorized' });
            const validatedData = advertisement_validator_1.updateAdSchema.parse(req.body);
            const ad = await adService.updateAd(req.params.id, userId, role, validatedData);
            return res.status(200).json({ message: 'Advertisement updated', data: ad });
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
            await adService.deleteAd(req.params.id, userId, role);
            return res.status(200).json({ message: 'Advertisement deleted successfully' });
        }
        catch (error) {
            return res.status(403).json({ message: error.message });
        }
    }
}
exports.AdvertisementController = AdvertisementController;
//# sourceMappingURL=advertisement.controller.js.map