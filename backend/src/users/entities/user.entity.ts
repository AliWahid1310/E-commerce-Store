import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { Order } from '../../orders/entities/order.entity';
import { CartItem } from '../../cart/entities/cart-item.entity';
import { WishlistItem } from '../../wishlist/entities/wishlist-item.entity';

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
}

@Entity('users')
export class User {
  @ApiProperty({ example: 1, description: 'Unique identifier' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'john@example.com', description: 'Email address' })
  @Column({ unique: true })
  email: string;

  @Exclude()
  @Column()
  password: string;

  @ApiProperty({ example: 'John', description: 'First name' })
  @Column()
  firstName: string;

  @ApiProperty({ example: 'Doe', description: 'Last name' })
  @Column()
  lastName: string;

  @ApiProperty({ example: '+1234567890', description: 'Phone number' })
  @Column({ nullable: true })
  phone: string;

  @ApiProperty({ example: 'https://example.com/avatar.jpg', description: 'Avatar URL' })
  @Column({ nullable: true })
  avatar: string;

  @ApiProperty({ enum: UserRole, example: UserRole.USER, description: 'User role' })
  @Column({ type: 'varchar', default: UserRole.USER })
  role: UserRole;

  @ApiProperty({ example: true, description: 'Whether user is active' })
  @Column({ default: true })
  isActive: boolean;

  @ApiProperty({ example: '123 Main St', description: 'Street address' })
  @Column({ nullable: true })
  address: string;

  @ApiProperty({ example: 'New York', description: 'City' })
  @Column({ nullable: true })
  city: string;

  @ApiProperty({ example: 'NY', description: 'State/Province' })
  @Column({ nullable: true })
  state: string;

  @ApiProperty({ example: '10001', description: 'ZIP/Postal code' })
  @Column({ nullable: true })
  zipCode: string;

  @ApiProperty({ example: 'USA', description: 'Country' })
  @Column({ nullable: true })
  country: string;

  @OneToMany(() => Order, (order) => order.user)
  orders: Order[];

  @OneToMany(() => CartItem, (cartItem) => cartItem.user)
  cartItems: CartItem[];

  @OneToMany(() => WishlistItem, (wishlistItem) => wishlistItem.user)
  wishlistItems: WishlistItem[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Virtual property for full name
  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}
