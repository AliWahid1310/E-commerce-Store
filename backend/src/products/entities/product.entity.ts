import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Category } from '../../categories/entities/category.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('products')
export class Product {
  @ApiProperty({ example: 1, description: 'Unique identifier' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'Premium Cashmere Sweater', description: 'Product name' })
  @Column()
  name: string;

  @ApiProperty({ example: 'premium-cashmere-sweater', description: 'URL-friendly slug' })
  @Column({ unique: true })
  slug: string;

  @ApiProperty({ example: 'LUXE Essentials', description: 'Brand name' })
  @Column()
  brand: string;

  @ApiProperty({ example: 'Luxurious cashmere sweater...', description: 'Product description' })
  @Column({ type: 'text' })
  description: string;

  @ApiProperty({ example: 289, description: 'Current price' })
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @ApiProperty({ example: 350, description: 'Original price before discount' })
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  originalPrice: number;

  @ApiProperty({ example: 'https://example.com/image.jpg', description: 'Main product image' })
  @Column()
  image: string;

  @ApiProperty({ example: 'https://example.com/hover.jpg', description: 'Hover image' })
  @Column({ nullable: true })
  hoverImage: string;

  @ApiProperty({ example: ['https://example.com/1.jpg'], description: 'Gallery images' })
  @Column({ type: 'simple-json', nullable: true })
  gallery: string[];

  @ApiProperty({ example: 4.8, description: 'Average rating' })
  @Column({ type: 'decimal', precision: 2, scale: 1, default: 0 })
  rating: number;

  @ApiProperty({ example: 124, description: 'Number of reviews' })
  @Column({ default: 0 })
  reviewsCount: number;

  @ApiProperty({ example: 'Best Seller', description: 'Product badge' })
  @Column({ nullable: true })
  badge: string;

  @ApiProperty({ example: ['#1a1a2e', '#d4af37'], description: 'Available colors' })
  @Column({ type: 'simple-json', nullable: true })
  colors: string[];

  @ApiProperty({ example: ['S', 'M', 'L', 'XL'], description: 'Available sizes' })
  @Column({ type: 'simple-json', nullable: true })
  sizes: string[];

  @ApiProperty({ example: 50, description: 'Stock quantity' })
  @Column({ default: 0 })
  stock: number;

  @ApiProperty({ example: 'SKU-001', description: 'Stock keeping unit' })
  @Column({ unique: true })
  sku: string;

  @ApiProperty({ example: true, description: 'Whether product is active' })
  @Column({ default: true })
  isActive: boolean;

  @ApiProperty({ example: true, description: 'Whether product is featured' })
  @Column({ default: false })
  isFeatured: boolean;

  @ApiProperty({ example: true, description: 'Whether product is trending' })
  @Column({ default: false })
  isTrending: boolean;

  @ApiProperty({ example: 1250, description: 'View count' })
  @Column({ default: 0 })
  viewCount: number;

  @ManyToOne(() => Category, (category) => category.products)
  @JoinColumn({ name: 'categoryId' })
  category: Category;

  @Column({ nullable: true })
  categoryId: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
