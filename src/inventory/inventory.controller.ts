import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { InventoryService } from './inventory.service';
import { AddStockDto } from './dto/add-stock.dto';
import { RemoveStockDto } from './dto/remove-stock.dto';
import { TransferStockDto } from './dto/transfer-stock.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('inventory')
export class InventoryController {
  constructor(private service: InventoryService) {}

  @Post('add')
  @Roles(Role.ADMIN, Role.MANAGER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  add(@Body() dto: AddStockDto, @CurrentUser() user: any) {
    return this.service.addStock(
      dto.productId,
      dto.warehouseId,
      dto.quantity,
      user.id,
    );
  }

  @Post('remove')
  @Roles(Role.ADMIN, Role.MANAGER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  remove(@Body() dto: RemoveStockDto, @CurrentUser() user: any) {
    return this.service.removeStock(
      dto.productId,
      dto.warehouseId,
      dto.quantity,
      user.id,
    );
  }

  @Post('transfer')
  @Roles(Role.ADMIN, Role.MANAGER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  transfer(@Body() dto: TransferStockDto, @CurrentUser() user: any) {
    return this.service.transferStock(
      dto.productId,
      dto.fromWarehouseId,
      dto.toWarehouseId,
      dto.quantity,
      user.id,
    );
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.service.findAll();
  }

  @Get('movements')
  @Roles(Role.ADMIN, Role.MANAGER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  findMovements() {
    return this.service.findMovements();
  }
}