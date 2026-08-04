import { AdminRepository } from './admin.repository';
import { AdStatus, CampaignStatus, Role } from '@prisma/client';

export class AdminService {
  private adminRepository: AdminRepository;

  constructor(adminRepository = new AdminRepository()) {
    this.adminRepository = adminRepository;
  }

  async getDashboardStats() {
    return this.adminRepository.getDashboardStats();
  }

  async getUsers() {
    return this.adminRepository.listUsers();
  }

  async getUserById(id: string) {
    const user = await this.adminRepository.findUserById(id);
    if (!user) throw new Error('User not found');
    return user;
  }

  async updateUserRole(id: string, role: Role) {
    await this.getUserById(id);
    return this.adminRepository.updateUserRole(id, role);
  }

  async suspendUser(id: string) {
    const user = await this.getUserById(id);
    if (user.isSuspended) {
      throw new Error('User is already suspended.');
    }
    return this.adminRepository.suspendUser(id);
  }

  async unsuspendUser(id: string) {
    const user = await this.getUserById(id);
    if (!user.isSuspended) {
      throw new Error('User is not suspended.');
    }
    return this.adminRepository.unsuspendUser(id);
  }

  async getPendingAds() {
    return this.adminRepository.listAdsByStatus('PENDING_REVIEW' as AdStatus);
  }

  async approveAd(id: string) {
    await this.getAdById(id);
    return this.adminRepository.updateAdStatus(id, 'ACTIVE' as AdStatus);
  }

  async rejectAd(id: string) {
    await this.getAdById(id);
    return this.adminRepository.updateAdStatus(id, 'REJECTED' as AdStatus);
  }

  async getPendingCampaigns() {
    return this.adminRepository.listCampaignsByStatus('DRAFT' as CampaignStatus);
  }

  async approveCampaign(id: string) {
    await this.getCampaignById(id);
    return this.adminRepository.updateCampaignStatus(id, 'ACTIVE' as CampaignStatus);
  }

  async rejectCampaign(id: string) {
    await this.getCampaignById(id);
    return this.adminRepository.updateCampaignStatus(id, 'CANCELLED' as CampaignStatus);
  }

  private async getAdById(id: string) {
    const ad = await this.adminRepository.findAdById(id);
    if (!ad) throw new Error('Advertisement not found');
    return ad;
  }

  private async getCampaignById(id: string) {
    const campaign = await this.adminRepository.findCampaignById(id);
    if (!campaign) throw new Error('Campaign not found');
    return campaign;
  }
}
