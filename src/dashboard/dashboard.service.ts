import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';

@Injectable()
export class DashboardService {
  constructor(
    private prisma: PrismaService,
    private redisService: RedisService,
  ) {}

  async getSummary() {
    const cacheKey = 'dashboard:summary';

    const cachedData = await this.redisService.get(cacheKey);

    if (cachedData) {
      return cachedData;
    }

    const [
      totalProducts,
      totalWarehouses,
      totalInventoryRecords,
      pendingOrders,
      recentMovements,
      lowStockItems,
    ] = await Promise.all([
      this.prisma.product.count(),
      this.prisma.warehouse.count(),
      this.prisma.inventory.count(),
      this.prisma.order.count({
        where: {
          status: 'PENDING',
        },
      }),
      this.prisma.stockMovement.findMany({
        orderBy: {
          createdAt: 'desc',
        },
        take: 5,
        include: {
          product: true,
          warehouse: true,
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
        },
      }),
      this.prisma.inventory.findMany({
        include: {
          product: true,
          warehouse: true,
        },
      }),
    ]);

    const lowStock = lowStockItems.filter(
      (item) => item.quantity <= item.product.minStock,
    );

    const summary = {
      totalProducts,
      totalWarehouses,
      totalInventoryRecords,
      pendingOrders,
      lowStock,
      recentMovements,
    };

    await this.redisService.set(cacheKey, summary, 60);

    return summary;
  }
}