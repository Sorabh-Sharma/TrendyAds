import { AdvertisementRepository } from './advertisement.repository';
import { Prisma, Role } from '@prisma/client';

const adRepository = new AdvertisementRepository();

export class AdvertisementService {
  async createAd(userId: string, data: Omit<Prisma.AdvertisementUncheckedCreateInput, 'userId'>) {
    // Append userId explicitly for security
    return adRepository.createAd({ ...data, userId });
  }

  async getAdById(id: string) {
    const ad = await adRepository.findById(id);
    if (!ad) throw new Error('Advertisement not found');
    return ad;
  }

  async getAllActiveAds() {
    return adRepository.findAllActive();
  }

  async getUserAds(userId: string) {
    return adRepository.findByUserId(userId);
  }

  async updateAd(id: string, userId: string, role: string, data: Prisma.AdvertisementUncheckedUpdateInput) {
    const ad = await this.getAdById(id);
    
    // Authorization check - only owner or admin can update
    if (ad.userId !== userId && role !== 'ADMIN') {
      throw new Error('Access denied. You do not own this advertisement.');
    }

    return adRepository.updateAd(id, userId, data);
  }

  async deleteAd(id: string, userId: string, role: string) {
    const ad = await this.getAdById(id);
    
    // Authorization check - only owner or admin can delete
    if (ad.userId !== userId && role !== 'ADMIN') {
      throw new Error('Access denied. You do not own this advertisement.');
    }

    return adRepository.deleteAd(id);
  }
}
