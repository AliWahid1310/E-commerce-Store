import { IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AddToCartDto {
  @ApiProperty({ example: 1, description: 'Product ID' })
  @IsNumber()
  productId: number;

  @ApiProperty({ example: 1, description: 'Quantity', minimum: 1 })
  @IsNumber()
  @Min(1)
  quantity: number;

  @ApiPropertyOptional({ example: 'Black', description: 'Selected color' })
  @IsOptional()
  @IsString()
  selectedColor?: string;

  @ApiPropertyOptional({ example: 'M', description: 'Selected size' })
  @IsOptional()
  @IsString()
  selectedSize?: string;
}
