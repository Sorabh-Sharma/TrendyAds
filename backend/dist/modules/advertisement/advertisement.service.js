"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdvertisementService = void 0;
const advertisement_repository_1 = require("./advertisement.repository");
class AdvertisementService {
    constructor(adRepository = new advertisement_repository_1.AdvertisementRepository()) {
        this.adRepository = adRepository;
    }
    async createAd(userId, data) {
        // Append userId explicitly for security
        return this.adRepository.createAd({ ...data, userId });
    }
    async getAdById(id) {
        const ad = await this.adRepository.findById(id);
        if (!ad)
            throw new Error('Advertisement not found');
        return ad;
    }
    async getAllActiveAds() {
        return this.adRepository.findAllActive();
    }
    async getUserAds(userId) {
        return this.adRepository.findByUserId(userId);
    }
    async updateAd(id, userId, role, data) {
        const ad = await this.getAdById(id);
        // Authorization check - only owner or admin can update
        if (ad.userId !== userId && role !== 'ADMIN') {
            throw new Error('Access denied. You do not own this advertisement.');
        }
        return this.adRepository.updateAd(id, userId, data);
    }
    async deleteAd(id, userId, role) {
        const ad = await this.getAdById(id);
        // Authorization check - only owner or admin can delete
        if (ad.userId !== userId && role !== 'ADMIN') {
            throw new Error('Access denied. You do not own this advertisement.');
        }
        return this.adRepository.deleteAd(id);
    }
}
exports.AdvertisementService = AdvertisementService;
//# sourceMappingURL=advertisement.service.js.map