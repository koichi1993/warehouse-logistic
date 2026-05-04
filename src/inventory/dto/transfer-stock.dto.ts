import { IsNumber, Min } from 'class-validator';

export class TransferStockDto {
  @IsNumber()
  productId: number;

  @IsNumber()
  fromWarehouseId: number;

  @IsNumber()
  toWarehouseId: number;

  @IsNumber()
  @Min(1)
  quantity: number;
}