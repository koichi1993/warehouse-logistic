import { IsNumber, Min } from 'class-validator';

export class RemoveStockDto {
  @IsNumber()
  productId: number;

  @IsNumber()
  warehouseId: number;

  @IsNumber()
  @Min(1)
  quantity: number;
}