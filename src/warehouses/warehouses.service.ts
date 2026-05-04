import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WarehousesService {
  constructor(private prisma: PrismaService) {}

  create(data: { name: string; location: string }) {
    return this.prisma.warehouse.create({ data });
  }

  findAll() {
    return this.prisma.warehouse.findMany();
  }

  findById(id: number) {
    return this.prisma.warehouse.findUnique({
      where: { id },
    });
  }
}