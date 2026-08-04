import { Prisma, AdStatus, CampaignStatus, Role } from '@prisma/client';
import prisma from '../../config/database.config';

export class AdminRepository {
  async getDashboardStats() {
    const [users, advertisements, campaigns, pendingAds, pendingCampaigns] = await Promise.all([
      prisma.user.count(),
      prisma.advertisement.count(),
      prisma.campaign.count(),
      prisma.advertisement.count({ where: { status: 'PENDING_REVIEW' as AdStatus } }),
      prisma.campaign.count({ where: { status: 'DRAFT' as CampaignStatus } }),
    ]);

    return {
      users,
      advertisements,
      campaigns,
      pendingAds,
      pendingCampaigns,
    };
  }

  async listUsers() {
    return prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isSuspended: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findUserById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isSuspended: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async updateUserRole(id: string, role: Role) {
    return prisma.user.update({
      where: { id },
      data: { role },
    });
  }

  async suspendUser(id: string) {
    return prisma.user.update({
      where: { id },
      data: { isSuspended: true },
    });
  }

  async unsuspendUser(id: string) {
    return prisma.user.update({
      where: { id },
      data: { isSuspended: false },
    });
  }

  async listAdsByStatus(status: AdStatus) {
    return prisma.advertisement.findMany({
      where: { status },
      include: {
        user: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findAdById(id: string) {
    return prisma.advertisement.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true } },
      },
    });
  }

  async updateAdStatus(id: string, status: AdStatus) {
    return prisma.advertisement.update({
      where: { id },
      data: { status },
    });
  }

  async listCampaignsByStatus(status: CampaignStatus) {
    return prisma.campaign.findMany({
      where: { status },
      include: {
        user: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findCampaignById(id: string) {
    return prisma.campaign.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true } },
      },
    });
  }

  async updateCampaignStatus(id: string, status: CampaignStatus) {
    return prisma.campaign.update({
      where: { id },
      data: { status },
    });
  }
}
