import { Prisma } from '@prisma/client';
import prisma from '../../config/database.config';

export class AnalyticsRepository {
  async trackInteraction(advertisementId: string, type: 'impression' | 'click' | 'conversion') {
    // Upsert today's analytics record for this ad
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingRecord = await prisma.analytics.findFirst({
      where: {
        advertisementId,
        date: today,
      }
    });

    if (existingRecord) {
      const updateData: any = {};
      if (type === 'impression') updateData.impressions = { increment: 1 };
      if (type === 'click') updateData.clicks = { increment: 1 };
      if (type === 'conversion') updateData.conversions = { increment: 1 };

      // Calculate new CTR
      // In a real app we'd trigger a job to update CTR later to avoid race conditions, but for simplicity we calculate on read usually,
      // or we can just let a cron job handle `ctr` recalculations based on impressions / clicks.
      return prisma.analytics.update({
        where: { id: existingRecord.id },
        data: updateData
      });
    } else {
      const createData: Prisma.AnalyticsUncheckedCreateInput = {
        advertisementId,
        date: today,
        impressions: type === 'impression' ? 1 : 0,
        clicks: type === 'click' ? 1 : 0,
        conversions: type === 'conversion' ? 1 : 0,
      };

      return prisma.analytics.create({ data: createData });
    }
  }

  async getAdAnalytics(advertisementId: string, startDate?: Date, endDate?: Date) {
    const whereClause: Prisma.AnalyticsWhereInput = { advertisementId };

    if (startDate || endDate) {
      whereClause.date = {};
      if (startDate) whereClause.date.gte = startDate;
      if (endDate) whereClause.date.lte = endDate;
    }

    return prisma.analytics.findMany({
      where: whereClause,
      orderBy: { date: 'asc' }
    });
  }

  // Calculate aggregated stats over a period
  async getAggregatedStats(advertisementId: string, startDate?: Date, endDate?: Date) {
    const whereClause: Prisma.AnalyticsWhereInput = { advertisementId };

    if (startDate || endDate) {
      whereClause.date = {};
      if (startDate) whereClause.date.gte = startDate;
      if (endDate) whereClause.date.lte = endDate;
    }

    const result = await prisma.analytics.aggregate({
      where: whereClause,
      _sum: {
        impressions: true,
        clicks: true,
        conversions: true,
        spend: true,
      }
    });

    const sum = result._sum;
    const impressions = sum.impressions || 0;
    const clicks = sum.clicks || 0;
    const ctr = impressions > 0 ? Number(((clicks / impressions) * 100).toFixed(2)) : 0;

    return {
      impressions,
      clicks,
      conversions: sum.conversions || 0,
      spend: sum.spend || 0,
      ctr,
    };
  }
}
