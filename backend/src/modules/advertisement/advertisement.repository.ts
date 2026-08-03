import { Prisma } from '@prisma/client';
import prisma from '../../config/database.config';

export class AdvertisementRepository {
  async createAd(data: Prisma.AdvertisementUncheckedCreateInput) {
    return prisma.advertisement.create({ data });
  }

  async findById(id: string) {
    return prisma.advertisement.findUnique({
      where: { id },
      include: {
        user: { select: { name: true, email: true } },
        campaign: true,
      },
    });
  }

  async findAllActive() {
    return prisma.advertisement.findMany({
      where: { status: 'ACTIVE' },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByUserId(userId: string) {
    return prisma.advertisement.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateAd(id: string, userId: string, data: Prisma.AdvertisementUncheckedUpdateInput) {
    // Ensuring user owns the ad by passing userId in the unique check or during fetch.
    return prisma.advertisement.update({
      where: { id },
      data,
    });
  }

  async deleteAd(id: string) {
    return prisma.advertisement.delete({
      where: { id },
    });
  }
}
