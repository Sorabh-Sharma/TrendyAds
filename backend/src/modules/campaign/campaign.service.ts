import { CampaignRepository } from './campaign.repository';
import { Prisma } from '@prisma/client';

const campaignRepository = new CampaignRepository();

export class CampaignService {
  async createCampaign(userId: string, data: Omit<Prisma.CampaignUncheckedCreateInput, 'userId'>) {
    return campaignRepository.createCampaign({ ...data, userId } as Prisma.CampaignUncheckedCreateInput);
  }

  async getCampaignById(id: string, userId: string, role: string) {
    const campaign = await campaignRepository.findById(id);
    if (!campaign) throw new Error('Campaign not found');

    if (campaign.userId !== userId && role !== 'ADMIN') {
      throw new Error('Access denied. You do not own this campaign.');
    }

    return campaign;
  }

  async getUserCampaigns(userId: string) {
    return campaignRepository.findByUserId(userId);
  }

  async updateCampaign(id: string, userId: string, role: string, data: Prisma.CampaignUncheckedUpdateInput) {
    await this.getCampaignById(id, userId, role); // Access check
    return campaignRepository.updateCampaign(id, userId, data);
  }

  async deleteCampaign(id: string, userId: string, role: string) {
    await this.getCampaignById(id, userId, role); // Access check
    return campaignRepository.deleteCampaign(id);
  }
}
