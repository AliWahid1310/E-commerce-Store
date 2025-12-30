import { IsString, IsOptional, IsBoolean, IsNumber, ValidateNested } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class OrderItemDto {
  @ApiProperty({ example: 1, description: 'Product ID' })
  @IsNumber()
  productId: number;

  @ApiProperty({ example: 2, description: 'Quantity' })
  @IsNumber()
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

export class CreateOrderDto {
  @ApiProperty({ type: [OrderItemDto], description: 'Order items' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];

  @ApiProperty({ example: 'John', description: 'Shipping first name' })
  @IsString()
  shippingFirstName: string;

  @ApiProperty({ example: 'Doe', description: 'Shipping last name' })
  @IsString()
  shippingLastName: string;

  @ApiProperty({ example: '123 Main St', description: 'Shipping address' })
  @IsString()
  shippingAddress: string;

  @ApiPropertyOptional({ example: 'Apt 4B', description: 'Shipping address line 2' })
  @IsOptional()
  @IsString()
  shippingAddress2?: string;

  @ApiProperty({ example: 'New York', description: 'Shipping city' })
  @IsString()
  shippingCity: string;

  @ApiProperty({ example: 'NY', description: 'Shipping state' })
  @IsString()
  shippingState: string;

  @ApiProperty({ example: '10001', description: 'Shipping zip code' })
  @IsString()
  shippingZipCode: string;

  @ApiProperty({ example: 'US', description: 'Shipping country' })
  @IsString()
  shippingCountry: string;

  @ApiPropertyOptional({ example: '+1234567890', description: 'Shipping phone' })
  @IsOptional()
  @IsString()
  shippingPhone?: string;

  @ApiPropertyOptional({ example: true, description: 'Is billing same as shipping?' })
  @IsOptional()
  @IsBoolean()
  billingSameAsShipping?: boolean;

  @ApiPropertyOptional({ example: 'John', description: 'Billing first name' })
  @IsOptional()
  @IsString()
  billingFirstName?: string;

  @ApiPropertyOptional({ example: 'Doe', description: 'Billing last name' })
  @IsOptional()
  @IsString()
  billingLastName?: string;

  @ApiPropertyOptional({ example: '456 Other St', description: 'Billing address' })
  @IsOptional()
  @IsString()
  billingAddress?: string;

  @ApiPropertyOptional({ example: 'New York', description: 'Billing city' })
  @IsOptional()
  @IsString()
  billingCity?: string;

  @ApiPropertyOptional({ example: 'NY', description: 'Billing state' })
  @IsOptional()
  @IsString()
  billingState?: string;

  @ApiPropertyOptional({ example: '10001', description: 'Billing zip code' })
  @IsOptional()
  @IsString()
  billingZipCode?: string;

  @ApiPropertyOptional({ example: 'US', description: 'Billing country' })
  @IsOptional()
  @IsString()
  billingCountry?: string;

  @ApiPropertyOptional({ example: 'credit_card', description: 'Payment method' })
  @IsOptional()
  @IsString()
  paymentMethod?: string;

  @ApiPropertyOptional({ example: 'Please leave at door', description: 'Order notes' })
  @IsOptional()
  @IsString()
  notes?: string;
}
