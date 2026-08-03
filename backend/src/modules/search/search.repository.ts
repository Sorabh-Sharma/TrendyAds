import { Prisma } from '@prisma/client';
import prisma from '../../config/database.config';

export class SearchRepository {
  async searchAdvertisements(options: { 
    query?: string;
    type?: string; 
    status?: string; 
    tags?: string[];
  }) {
    const whereClause: Prisma.AdvertisementWhereInput = {
      // Typically, public search only returns active ads unless overridden (e.g. admin searches)
      status: options.status ? (options.status as any) : 'ACTIVE',
    };

    if (options.type) {
      whereClause.type = options.type as any;
    }

    if (options.query) {
      whereClause.OR = [
        { title: { contains: options.query, mode: 'insensitive' } },
        { description: { contains: options.query, mode: 'insensitive' } },
      ];
    }

    if (options.tags && options.tags.length > 0) {
      whereClause.tags = {
        hasSome: options.tags,
      };
    }

    return prisma.advertisement.findMany({
      where: whereClause,
      include: {
        user: { select: { name: true } },
      },
      orderBy: { createdAt: 'desc' }
    });
  }
}
