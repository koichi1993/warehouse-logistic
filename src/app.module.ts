import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';
import { InventoryModule } from './inventory/inventory.module';
import { OrdersModule } from './orders/orders.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { RedisModule } from './redis/redis.module';
import { PrismaModule } from './prisma/prisma.module';
import { WarehousesModule } from './warehouses/warehouses.module';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

@Module({
  imports: [
    AuthModule,
    UsersModule,
    ProductsModule,
    InventoryModule,
    OrdersModule,
    DashboardModule,
    RedisModule,
    PrismaModule,
    WarehousesModule,
    ThrottlerModule.forRoot({
  throttlers: [
    {
      ttl: 60000,
      limit: 100,
    },
  ],
}),
  ],
  controllers: [],
  providers: [{
  provide: APP_GUARD,
  useClass: ThrottlerGuard,
},],
})
export class AppModule {}