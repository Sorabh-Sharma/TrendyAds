import { Prisma } from '@prisma/client';
import prisma from '../../config/database.config';

export class UploadRepository {
  async saveUploadRecord(data: Prisma.UploadUncheckedCreateInput) {
    return prisma.upload.create({ data });
  }

  async getUploadsByUser(userId: string) {
    return prisma.upload.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async setAdvertisementId(id: string, advertisementId: string) {
    return prisma.upload.update({
      where: { id },
      data: { advertisementId },
    });
  }

  async deleteUploadRecord(id: string) {
    return prisma.upload.delete({ where: { id } });
  }

  async findById(id: string) {
    return prisma.upload.findUnique({ where: { id } });
  }
}
