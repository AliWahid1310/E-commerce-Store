import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CartItem } from './entities/cart-item.entity';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
import { ProductsService } from '../products/products.service';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartItem)
    private cartItemRepository: Repository<CartItem>,
    private productsService: ProductsService,
  ) {}

  async getCart(userId: number): Promise<{ items: CartItem[]; total: number; itemCount: number }> {
    const items = await this.cartItemRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });

    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return { items, total, itemCount };
  }

  async addToCart(userId: number, addToCartDto: AddToCartDto): Promise<CartItem> {
    const product = await this.productsService.findOne(addToCartDto.productId);

    if (product.stock < addToCartDto.quantity) {
      throw new BadRequestException('Not enough stock available');
    }

    // Check if item already exists in cart - use query builder for nullable fields
    const queryBuilder = this.cartItemRepository.createQueryBuilder('cartItem')
      .where('cartItem.userId = :userId', { userId })
      .andWhere('cartItem.productId = :productId', { productId: addToCartDto.productId });
    
    if (addToCartDto.selectedColor) {
      queryBuilder.andWhere('cartItem.selectedColor = :color', { color: addToCartDto.selectedColor });
    } else {
      queryBuilder.andWhere('cartItem.selectedColor IS NULL');
    }
    
    if (addToCartDto.selectedSize) {
      queryBuilder.andWhere('cartItem.selectedSize = :size', { size: addToCartDto.selectedSize });
    } else {
      queryBuilder.andWhere('cartItem.selectedSize IS NULL');
    }
    
    const existingItem = await queryBuilder.getOne();

    if (existingItem) {
      existingItem.quantity += addToCartDto.quantity;
      
      if (product.stock < existingItem.quantity) {
        throw new BadRequestException('Not enough stock available');
      }
      
      return this.cartItemRepository.save(existingItem);
    }

    const cartItem = this.cartItemRepository.create({
      userId,
      ...addToCartDto,
    });

    return this.cartItemRepository.save(cartItem);
  }

  async updateCartItem(userId: number, itemId: number, updateCartItemDto: UpdateCartItemDto): Promise<CartItem> {
    const cartItem = await this.cartItemRepository.findOne({
      where: { id: itemId, userId },
    });

    if (!cartItem) {
      throw new NotFoundException('Cart item not found');
    }

    const product = await this.productsService.findOne(cartItem.productId);
    
    if (product.stock < updateCartItemDto.quantity) {
      throw new BadRequestException('Not enough stock available');
    }

    cartItem.quantity = updateCartItemDto.quantity;
    return this.cartItemRepository.save(cartItem);
  }

  async removeFromCart(userId: number, itemId: number): Promise<void> {
    const cartItem = await this.cartItemRepository.findOne({
      where: { id: itemId, userId },
    });

    if (!cartItem) {
      throw new NotFoundException('Cart item not found');
    }

    await this.cartItemRepository.remove(cartItem);
  }

  async clearCart(userId: number): Promise<void> {
    await this.cartItemRepository.delete({ userId });
  }

  async getCartItemCount(userId: number): Promise<number> {
    const result = await this.cartItemRepository
      .createQueryBuilder('cartItem')
      .where('cartItem.userId = :userId', { userId })
      .select('SUM(cartItem.quantity)', 'count')
      .getRawOne();

    return parseInt(result.count) || 0;
  }
}
