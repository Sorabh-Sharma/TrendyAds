import { Prisma } from '@prisma/client';
import prisma from '../../config/database.config';

export class CampaignRepository {
  async createCampaign(data: Prisma.CampaignUncheckedCreateInput) {
    return prisma.campaign.create({ data });
  }

  async findById(id: string) {
    return prisma.campaign.findUnique({
      where: { id },
      include: {
        user: { select: { name: true, email: true } },
        advertisements: true,
      },
    });
  }

  async findByUserId(userId: string) {
    return prisma.campaign.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { advertisements: true }
        }
      }
    });
  }

  async updateCampaign(id: string, userId: string, data: Prisma.CampaignUncheckedUpdateInput) {
    return prisma.campaign.update({
      where: { id },
      data,
    });
  }

  async deleteCampaign(id: string) {
    return prisma.campaign.delete({
      where: { id },
    });
  }
}
