import {
  IsString,
  IsNumber,
  IsOptional,
  IsBoolean,
  IsArray,
  Min,
  IsPositive,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Premium Cashmere Sweater', description: 'Product name' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ example: 'premium-cashmere-sweater', description: 'URL-friendly slug' })
  @IsOptional()
  @IsString()
  slug?: string;

  @ApiProperty({ example: 'LUXE Essentials', description: 'Brand name' })
  @IsString()
  brand: string;

  @ApiProperty({ example: 'Luxurious cashmere sweater...', description: 'Product description' })
  @IsString()
  description: string;

  @ApiProperty({ example: 289, description: 'Current price' })
  @IsNumber()
  @IsPositive()
  price: number;

  @ApiPropertyOptional({ example: 350, description: 'Original price before discount' })
  @IsOptional()
  @IsNumber()
  @IsPositive()
  originalPrice?: number;

  @ApiProperty({ example: 'https://example.com/image.jpg', description: 'Main product image' })
  @IsString()
  image: string;

  @ApiPropertyOptional({ example: 'https://example.com/hover.jpg', description: 'Hover image' })
  @IsOptional()
  @IsString()
  hoverImage?: string;

  @ApiPropertyOptional({ example: ['https://example.com/1.jpg'], description: 'Gallery images' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  gallery?: string[];

  @ApiPropertyOptional({ example: 'Best Seller', description: 'Product badge' })
  @IsOptional()
  @IsString()
  badge?: string;

  @ApiPropertyOptional({ example: ['#1a1a2e', '#d4af37'], description: 'Available colors' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  colors?: string[];

  @ApiPropertyOptional({ example: ['S', 'M', 'L', 'XL'], description: 'Available sizes' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  sizes?: string[];

  @ApiPropertyOptional({ example: 50, description: 'Stock quantity' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  stock?: number;

  @ApiProperty({ example: 'SKU-001', description: 'Stock keeping unit' })
  @IsString()
  sku: string;

  @ApiPropertyOptional({ example: true, description: 'Whether product is active' })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({ example: true, description: 'Whether product is featured' })
  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;

  @ApiPropertyOptional({ example: true, description: 'Whether product is trending' })
  @IsOptional()
  @IsBoolean()
  isTrending?: boolean;

  @ApiPropertyOptional({ example: 1, description: 'Category ID' })
  @IsOptional()
  @IsNumber()
  categoryId?: number;
}
