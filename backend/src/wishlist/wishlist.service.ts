import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WishlistItem } from './entities/wishlist-item.entity';
import { AddToWishlistDto } from './dto/add-to-wishlist.dto';
import { ProductsService } from '../products/products.service';

@Injectable()
export class WishlistService {
  constructor(
    @InjectRepository(WishlistItem)
    private wishlistRepository: Repository<WishlistItem>,
    private productsService: ProductsService,
  ) {}

  async getWishlist(userId: number): Promise<WishlistItem[]> {
    return this.wishlistRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async addToWishlist(userId: number, addToWishlistDto: AddToWishlistDto): Promise<WishlistItem> {
    // Validate product exists
    await this.productsService.findOne(addToWishlistDto.productId);

    // Check if already in wishlist
    const existing = await this.wishlistRepository.findOne({
      where: {
        userId,
        productId: addToWishlistDto.productId,
      },
    });

    if (existing) {
      throw new ConflictException('Product already in wishlist');
    }

    const wishlistItem = this.wishlistRepository.create({
      userId,
      productId: addToWishlistDto.productId,
    });

    return this.wishlistRepository.save(wishlistItem);
  }

  async removeFromWishlist(userId: number, productId: number): Promise<void> {
    const wishlistItem = await this.wishlistRepository.findOne({
      where: { userId, productId },
    });

    if (!wishlistItem) {
      throw new NotFoundException('Item not found in wishlist');
    }

    await this.wishlistRepository.remove(wishlistItem);
  }

  async removeById(userId: number, id: number): Promise<void> {
    const wishlistItem = await this.wishlistRepository.findOne({
      where: { id, userId },
    });

    if (!wishlistItem) {
      throw new NotFoundException('Item not found in wishlist');
    }

    await this.wishlistRepository.remove(wishlistItem);
  }

  async isInWishlist(userId: number, productId: number): Promise<boolean> {
    const item = await this.wishlistRepository.findOne({
      where: { userId, productId },
    });
    return !!item;
  }

  async getWishlistCount(userId: number): Promise<number> {
    return this.wishlistRepository.count({ where: { userId } });
  }

  async clearWishlist(userId: number): Promise<void> {
    await this.wishlistRepository.delete({ userId });
  }

  async toggleWishlist(userId: number, productId: number): Promise<{ added: boolean }> {
    const existing = await this.wishlistRepository.findOne({
      where: { userId, productId },
    });

    if (existing) {
      await this.wishlistRepository.remove(existing);
      return { added: false };
    }

    // Validate product exists
    await this.productsService.findOne(productId);

    const wishlistItem = this.wishlistRepository.create({
      userId,
      productId,
    });
    await this.wishlistRepository.save(wishlistItem);
    return { added: true };
  }
}
