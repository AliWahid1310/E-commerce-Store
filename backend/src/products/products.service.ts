import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, FindOptionsWhere } from 'typeorm';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const slug = createProductDto.slug || this.generateSlug(createProductDto.name);

    const existingProduct = await this.productsRepository.findOne({
      where: [{ sku: createProductDto.sku }, { slug }],
    });

    if (existingProduct) {
      throw new ConflictException('Product with this SKU or slug already exists');
    }

    const product = this.productsRepository.create({
      ...createProductDto,
      slug,
    });

    return this.productsRepository.save(product);
  }

  async findAll(options?: {
    category?: string;
    featured?: boolean;
    trending?: boolean;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    page?: number;
    limit?: number;
  }): Promise<{ products: Product[]; total: number; page: number; totalPages: number }> {
    const page = options?.page || 1;
    const limit = options?.limit || 12;
    const skip = (page - 1) * limit;

    const where: FindOptionsWhere<Product> = { isActive: true };

    if (options?.featured) {
      where.isFeatured = true;
    }

    if (options?.trending) {
      where.isTrending = true;
    }

    const queryBuilder = this.productsRepository
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category')
      .where('product.isActive = :isActive', { isActive: true });

    if (options?.category) {
      queryBuilder.andWhere('category.slug = :categorySlug', { categorySlug: options.category });
    }

    if (options?.search) {
      queryBuilder.andWhere(
        '(product.name LIKE :search OR product.brand LIKE :search OR product.description LIKE :search)',
        { search: `%${options.search}%` },
      );
    }

    if (options?.minPrice) {
      queryBuilder.andWhere('product.price >= :minPrice', { minPrice: options.minPrice });
    }

    if (options?.maxPrice) {
      queryBuilder.andWhere('product.price <= :maxPrice', { maxPrice: options.maxPrice });
    }

    if (options?.featured) {
      queryBuilder.andWhere('product.isFeatured = :featured', { featured: true });
    }

    if (options?.trending) {
      queryBuilder.andWhere('product.isTrending = :trending', { trending: true });
    }

    const [products, total] = await queryBuilder
      .orderBy('product.createdAt', 'DESC')
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return {
      products,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productsRepository.findOne({
      where: { id },
      relations: ['category'],
    });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    // Increment view count
    product.viewCount++;
    await this.productsRepository.save(product);

    return product;
  }

  async findBySlug(slug: string): Promise<Product> {
    const product = await this.productsRepository.findOne({
      where: { slug },
      relations: ['category'],
    });

    if (!product) {
      throw new NotFoundException(`Product with slug "${slug}" not found`);
    }

    // Increment view count
    product.viewCount++;
    await this.productsRepository.save(product);

    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.findOne(id);

    if (updateProductDto.name && !updateProductDto.slug) {
      updateProductDto.slug = this.generateSlug(updateProductDto.name);
    }

    Object.assign(product, updateProductDto);
    return this.productsRepository.save(product);
  }

  async remove(id: number): Promise<void> {
    const product = await this.findOne(id);
    await this.productsRepository.remove(product);
  }

  async getFeatured(): Promise<Product[]> {
    return this.productsRepository.find({
      where: { isActive: true, isFeatured: true },
      relations: ['category'],
      take: 8,
      order: { createdAt: 'DESC' },
    });
  }

  async getTrending(): Promise<Product[]> {
    return this.productsRepository.find({
      where: { isActive: true, isTrending: true },
      relations: ['category'],
      take: 4,
      order: { viewCount: 'DESC' },
    });
  }

  async seed(): Promise<Product[]> {
    const products = [
      {
        name: 'Premium Cashmere Sweater',
        slug: 'premium-cashmere-sweater',
        brand: 'LUXE Essentials',
        description: 'Luxuriously soft cashmere sweater with a classic crew neck design. Perfect for layering or wearing on its own.',
        price: 289,
        originalPrice: 350,
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1485968579169-19d59afd5f3e?w=600&q=80',
        rating: 4.8,
        reviewsCount: 124,
        badge: 'Best Seller',
        colors: ['#1a1a2e', '#d4af37', '#e9ecef'],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        stock: 50,
        sku: 'LXE-CSW-001',
        isFeatured: true,
        categoryId: 2,
      },
      {
        name: 'Signature Leather Handbag',
        slug: 'signature-leather-handbag',
        brand: 'LUXE Accessories',
        description: 'Handcrafted Italian leather handbag with gold-tone hardware. Features multiple compartments and detachable strap.',
        price: 459,
        originalPrice: undefined,
        image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&q=80',
        rating: 4.9,
        reviewsCount: 89,
        badge: 'New',
        colors: ['#1a1a2e', '#8b4513', '#dc143c'],
        sizes: undefined,
        stock: 25,
        sku: 'LXE-BAG-001',
        isFeatured: true,
        categoryId: 5,
      },
      {
        name: 'Minimalist Watch Collection',
        slug: 'minimalist-watch-collection',
        brand: 'LUXE Time',
        description: 'Swiss-made automatic movement with sapphire crystal glass. Water-resistant up to 50 meters.',
        price: 599,
        originalPrice: 799,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&q=80',
        rating: 5.0,
        reviewsCount: 256,
        badge: 'Limited',
        colors: ['#d4af37', '#c0c0c0', '#1a1a2e'],
        sizes: undefined,
        stock: 15,
        sku: 'LXE-WTC-001',
        isFeatured: true,
        isTrending: true,
        categoryId: 3,
      },
      {
        name: 'Silk Evening Dress',
        slug: 'silk-evening-dress',
        brand: 'LUXE Couture',
        description: 'Elegant silk evening dress with a flattering silhouette. Perfect for special occasions and formal events.',
        price: 789,
        originalPrice: undefined,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80',
        rating: 4.7,
        reviewsCount: 67,
        badge: 'Trending',
        colors: ['#1a1a2e', '#dc143c', '#f5f5dc'],
        sizes: ['XS', 'S', 'M', 'L'],
        stock: 20,
        sku: 'LXE-DRS-001',
        isFeatured: true,
        isTrending: true,
        categoryId: 2,
      },
      {
        name: 'Italian Leather Loafers',
        slug: 'italian-leather-loafers',
        brand: 'LUXE Footwear',
        description: 'Handmade Italian leather loafers with a comfortable cushioned insole. Classic design meets modern comfort.',
        price: 349,
        originalPrice: 450,
        image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&q=80',
        rating: 4.6,
        reviewsCount: 198,
        badge: 'Sale',
        colors: ['#8b4513', '#1a1a2e', '#d2b48c'],
        sizes: ['39', '40', '41', '42', '43', '44', '45'],
        stock: 40,
        sku: 'LXE-SHO-001',
        isFeatured: true,
        categoryId: 6,
      },
      {
        name: 'Diamond Pendant Necklace',
        slug: 'diamond-pendant-necklace',
        brand: 'LUXE Jewels',
        description: '18k white gold pendant with 0.5 carat diamond. Includes certificate of authenticity.',
        price: 1299,
        originalPrice: undefined,
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80',
        rating: 4.9,
        reviewsCount: 45,
        badge: 'Exclusive',
        colors: ['#d4af37', '#c0c0c0', '#ffd700'],
        sizes: undefined,
        stock: 10,
        sku: 'LXE-JWL-001',
        isFeatured: true,
        categoryId: 4,
      },
      {
        name: 'Designer Sunglasses',
        slug: 'designer-sunglasses',
        brand: 'LUXE Vision',
        description: 'Premium UV protection with polarized lenses. Acetate frame with titanium temples.',
        price: 275,
        originalPrice: 320,
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80',
        rating: 4.5,
        reviewsCount: 312,
        badge: 'Popular',
        colors: ['#1a1a2e', '#8b4513', '#ffd700'],
        sizes: undefined,
        stock: 60,
        sku: 'LXE-SUN-001',
        isFeatured: true,
        isTrending: true,
        categoryId: 1,
      },
      {
        name: 'Tailored Wool Blazer',
        slug: 'tailored-wool-blazer',
        brand: 'LUXE Menswear',
        description: 'Premium Italian wool blazer with half-canvas construction. Perfect fit guaranteed.',
        price: 549,
        originalPrice: undefined,
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&q=80',
        rating: 4.8,
        reviewsCount: 87,
        badge: 'New',
        colors: ['#1a1a2e', '#2f4f4f', '#a9a9a9'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        stock: 35,
        sku: 'LXE-BLZ-001',
        isFeatured: true,
        isTrending: true,
        categoryId: 2,
      },
    ];

    const createdProducts: Product[] = [];

    for (const productData of products) {
      const existing = await this.productsRepository.findOne({
        where: { sku: productData.sku },
      });

      if (!existing) {
        const product = this.productsRepository.create(productData);
        createdProducts.push(await this.productsRepository.save(product));
      }
    }

    return createdProducts;
  }
}
