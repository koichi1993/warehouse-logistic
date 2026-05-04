import { BadRequestException, Injectable } from '@nestjs/common';
import { StockMovementType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class InventoryService {
  constructor(private prisma: PrismaService) {}

  async addStock(
    productId: number,
    warehouseId: number,
    quantity: number,
    userId: number,
  ) {
    const inventory = await this.prisma.inventory.upsert({
      where: {
        productId_warehouseId: { productId, warehouseId },
      },
      update: {
        quantity: { increment: quantity },
      },
      create: {
        productId,
        warehouseId,
        quantity,
      },
    });

    await this.prisma.stockMovement.create({
      data: {
        productId,
        warehouseId,
        userId,
        quantity,
        type: StockMovementType.IN,
        note: 'Stock added',
      },
    });

    return inventory;
  }

  async removeStock(
    productId: number,
    warehouseId: number,
    quantity: number,
    userId: number,
  ) {
    const inventory = await this.prisma.inventory.findUnique({
      where: {
        productId_warehouseId: { productId, warehouseId },
      },
    });

    if (!inventory || inventory.quantity < quantity) {
      throw new BadRequestException('Not enough stock');
    }

    const updatedInventory = await this.prisma.inventory.update({
      where: {
        productId_warehouseId: { productId, warehouseId },
      },
      data: {
        quantity: { decrement: quantity },
      },
    });

    await this.prisma.stockMovement.create({
      data: {
        productId,
        warehouseId,
        userId,
        quantity,
        type: StockMovementType.OUT,
        note: 'Stock removed',
      },
    });

    return updatedInventory;
  }

  async transferStock(
    productId: number,
    fromWarehouseId: number,
    toWarehouseId: number,
    quantity: number,
    userId: number,
  ) {
    await this.removeStock(productId, fromWarehouseId, quantity, userId);

    const addedInventory = await this.addStock(
      productId,
      toWarehouseId,
      quantity,
      userId,
    );

    await this.prisma.stockMovement.create({
      data: {
        productId,
        warehouseId: toWarehouseId,
        userId,
        quantity,
        type: StockMovementType.TRANSFER,
        note: `Transferred from warehouse ${fromWarehouseId} to warehouse ${toWarehouseId}`,
      },
    });

    return addedInventory;
  }

  findAll() {
    return this.prisma.inventory.findMany({
      include: {
        product: true,
        warehouse: true,
      },
    });
  }

  findMovements() {
    return this.prisma.stockMovement.findMany({
      orderBy: {
        createdAt: 'desc',
      },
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
    });
  }
}