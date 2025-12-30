import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Product } from '../../products/entities/product.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('categories')
export class Category {
  @ApiProperty({ example: 1, description: 'Unique identifier' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'Clothing', description: 'Category name' })
  @Column({ unique: true })
  name: string;

  @ApiProperty({ example: 'clothing', description: 'URL-friendly slug' })
  @Column({ unique: true })
  slug: string;

  @ApiProperty({ example: 'Luxury clothing collection', description: 'Category description' })
  @Column({ type: 'text', nullable: true })
  description: string;

  @ApiProperty({ example: 'https://example.com/image.jpg', description: 'Category image URL' })
  @Column({ nullable: true })
  image: string;

  @ApiProperty({ example: '#e94560', description: 'Category theme color' })
  @Column({ default: '#1a1a2e' })
  color: string;

  @ApiProperty({ example: 'Shirt', description: 'Icon name' })
  @Column({ nullable: true })
  icon: string;

  @ApiProperty({ example: true, description: 'Whether category is active' })
  @Column({ default: true })
  isActive: boolean;

  @ApiProperty({ example: 0, description: 'Sort order' })
  @Column({ default: 0 })
  sortOrder: number;

  @OneToMany(() => Product, (product) => product.category)
  products: Product[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
