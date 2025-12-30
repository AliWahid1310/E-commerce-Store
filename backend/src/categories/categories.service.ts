import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
  ) {}

  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  async create(createCategoryDto: CreateCategoryDto): Promise<Category> {
    const slug = createCategoryDto.slug || this.generateSlug(createCategoryDto.name);
    
    const existingCategory = await this.categoriesRepository.findOne({
      where: [{ name: createCategoryDto.name }, { slug }],
    });

    if (existingCategory) {
      throw new ConflictException('Category with this name or slug already exists');
    }

    const category = this.categoriesRepository.create({
      ...createCategoryDto,
      slug,
    });

    return this.categoriesRepository.save(category);
  }

  async findAll(): Promise<Category[]> {
    return this.categoriesRepository.find({
      where: { isActive: true },
      order: { sortOrder: 'ASC', name: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Category> {
    const category = await this.categoriesRepository.findOne({
      where: { id },
      relations: ['products'],
    });

    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }

    return category;
  }

  async findBySlug(slug: string): Promise<Category> {
    const category = await this.categoriesRepository.findOne({
      where: { slug },
      relations: ['products'],
    });

    if (!category) {
      throw new NotFoundException(`Category with slug "${slug}" not found`);
    }

    return category;
  }

  async update(id: number, updateCategoryDto: UpdateCategoryDto): Promise<Category> {
    const category = await this.findOne(id);

    if (updateCategoryDto.name && !updateCategoryDto.slug) {
      updateCategoryDto.slug = this.generateSlug(updateCategoryDto.name);
    }

    Object.assign(category, updateCategoryDto);
    return this.categoriesRepository.save(category);
  }

  async remove(id: number): Promise<void> {
    const category = await this.findOne(id);
    await this.categoriesRepository.remove(category);
  }

  async seed(): Promise<Category[]> {
    const categories = [
      {
        name: 'New Arrivals',
        slug: 'new-arrivals',
        description: 'Latest additions to our collection',
        image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80',
        color: '#e94560',
        icon: 'Sparkles',
        sortOrder: 1,
      },
      {
        name: 'Clothing',
        slug: 'clothing',
        description: 'Premium apparel for every occasion',
        image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80',
        color: '#3498db',
        icon: 'Shirt',
        sortOrder: 2,
      },
      {
        name: 'Watches',
        slug: 'watches',
        description: 'Luxury timepieces',
        image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80',
        color: '#2ecc71',
        icon: 'Watch',
        sortOrder: 3,
      },
      {
        name: 'Jewelry',
        slug: 'jewelry',
        description: 'Exquisite jewelry collection',
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80',
        color: '#f39c12',
        icon: 'Gem',
        sortOrder: 4,
      },
      {
        name: 'Bags',
        slug: 'bags',
        description: 'Designer bags and accessories',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
        color: '#9b59b6',
        icon: 'ShoppingBag',
        sortOrder: 5,
      },
      {
        name: 'Footwear',
        slug: 'footwear',
        description: 'Premium shoes and sneakers',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
        color: '#1abc9c',
        icon: 'Footprints',
        sortOrder: 6,
      },
    ];

    const createdCategories: Category[] = [];

    for (const categoryData of categories) {
      const existing = await this.categoriesRepository.findOne({
        where: { slug: categoryData.slug },
      });

      if (!existing) {
        const category = this.categoriesRepository.create(categoryData);
        createdCategories.push(await this.categoriesRepository.save(category));
      }
    }

    return createdCategories;
  }
}
