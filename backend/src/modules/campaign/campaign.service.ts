import { CampaignRepository } from './campaign.repository';
import { Prisma } from '@prisma/client';

export class CampaignService {
  private campaignRepository: CampaignRepository;

  constructor(campaignRepository = new CampaignRepository()) {
    this.campaignRepository = campaignRepository;
  }

  async createCampaign(userId: string, data: Omit<Prisma.CampaignUncheckedCreateInput, 'userId'>) {
    return this.campaignRepository.createCampaign({ ...data, userId } as Prisma.CampaignUncheckedCreateInput);
  }

  async getCampaignById(id: string, userId: string, role: string) {
    const campaign = await this.campaignRepository.findById(id);
    if (!campaign) throw new Error('Campaign not found');

    if (campaign.userId !== userId && role !== 'ADMIN') {
      throw new Error('Access denied. You do not own this campaign.');
    }

    return campaign;
  }

  async getUserCampaigns(userId: string) {
    return this.campaignRepository.findByUserId(userId);
  }

  async updateCampaign(id: string, userId: string, role: string, data: Prisma.CampaignUncheckedUpdateInput) {
    await this.getCampaignById(id, userId, role); // Access check
    return this.campaignRepository.updateCampaign(id, userId, data);
  }

  async deleteCampaign(id: string, userId: string, role: string) {
    await this.getCampaignById(id, userId, role); // Access check
    return this.campaignRepository.deleteCampaign(id);
  }
}
