import { AdvertisementRepository } from './advertisement.repository';
import { Prisma, Role } from '@prisma/client';

export class AdvertisementService {
  private adRepository: AdvertisementRepository;

  constructor(adRepository = new AdvertisementRepository()) {
    this.adRepository = adRepository;
  }

  async createAd(userId: string, data: Omit<Prisma.AdvertisementUncheckedCreateInput, 'userId'>) {
    // Append userId explicitly for security
    return this.adRepository.createAd({ ...data, userId });
  }

  async getAdById(id: string) {
    const ad = await this.adRepository.findById(id);
    if (!ad) throw new Error('Advertisement not found');
    return ad;
  }

  async getAllActiveAds() {
    return this.adRepository.findAllActive();
  }

  async getUserAds(userId: string) {
    return this.adRepository.findByUserId(userId);
  }

  async updateAd(id: string, userId: string, role: string, data: Prisma.AdvertisementUncheckedUpdateInput) {
    const ad = await this.getAdById(id);
    
    // Authorization check - only owner or admin can update
    if (ad.userId !== userId && role !== 'ADMIN') {
      throw new Error('Access denied. You do not own this advertisement.');
    }

    return this.adRepository.updateAd(id, userId, data);
  }

  async deleteAd(id: string, userId: string, role: string) {
    const ad = await this.getAdById(id);
    
    // Authorization check - only owner or admin can delete
    if (ad.userId !== userId && role !== 'ADMIN') {
      throw new Error('Access denied. You do not own this advertisement.');
    }

    return this.adRepository.deleteAd(id);
  }
}
