import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus, PaymentStatus } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { ProductsService } from '../products/products.service';
import { CartService } from '../cart/cart.service';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemRepository: Repository<OrderItem>,
    private productsService: ProductsService,
    private cartService: CartService,
  ) {}

  private generateOrderNumber(): string {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const random = uuidv4().slice(0, 6).toUpperCase();
    return `LX${year}${month}-${random}`;
  }

  async create(userId: number, createOrderDto: CreateOrderDto): Promise<Order> {
    // Validate products and calculate totals
    let subtotal = 0;
    const orderItems: Partial<OrderItem>[] = [];

    for (const item of createOrderDto.items) {
      const product = await this.productsService.findOne(item.productId);
      
      if (product.stock < item.quantity) {
        throw new BadRequestException(`Not enough stock for ${product.name}`);
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        productId: product.id,
        productName: product.name,
        productImage: product.image,
        price: product.price,
        quantity: item.quantity,
        selectedColor: item.selectedColor,
        selectedSize: item.selectedSize,
        total: itemTotal,
      });

      // Reduce stock
      await this.productsService.update(product.id, {
        stock: product.stock - item.quantity,
      });
    }

    // Calculate shipping (free over $100)
    const shippingCost = subtotal >= 100 ? 0 : 9.99;
    
    // Calculate tax (assumed 8%)
    const tax = subtotal * 0.08;
    
    // Total
    const total = subtotal + shippingCost + tax;

    // Create order
    const order = this.orderRepository.create({
      orderNumber: this.generateOrderNumber(),
      userId,
      subtotal,
      shippingCost,
      tax,
      total,
      status: OrderStatus.PENDING,
      paymentStatus: PaymentStatus.PENDING,
      shippingFirstName: createOrderDto.shippingFirstName,
      shippingLastName: createOrderDto.shippingLastName,
      shippingAddress: createOrderDto.shippingAddress,
      shippingAddress2: createOrderDto.shippingAddress2,
      shippingCity: createOrderDto.shippingCity,
      shippingState: createOrderDto.shippingState,
      shippingZipCode: createOrderDto.shippingZipCode,
      shippingCountry: createOrderDto.shippingCountry,
      shippingPhone: createOrderDto.shippingPhone,
      billingSameAsShipping: createOrderDto.billingSameAsShipping ?? true,
      billingFirstName: createOrderDto.billingFirstName,
      billingLastName: createOrderDto.billingLastName,
      billingAddress: createOrderDto.billingAddress,
      billingCity: createOrderDto.billingCity,
      billingState: createOrderDto.billingState,
      billingZipCode: createOrderDto.billingZipCode,
      billingCountry: createOrderDto.billingCountry,
      paymentMethod: createOrderDto.paymentMethod,
      notes: createOrderDto.notes,
    });

    const savedOrder = await this.orderRepository.save(order);

    // Create order items
    for (const item of orderItems) {
      const orderItem = this.orderItemRepository.create({
        ...item,
        orderId: savedOrder.id,
      });
      await this.orderItemRepository.save(orderItem);
    }

    // Clear cart after successful order
    await this.cartService.clearCart(userId);

    return this.findOne(savedOrder.id, userId);
  }

  async findAll(userId: number, isAdmin = false): Promise<Order[]> {
    if (isAdmin) {
      return this.orderRepository.find({
        order: { createdAt: 'DESC' },
        relations: ['user'],
      });
    }

    return this.orderRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number, userId?: number): Promise<Order> {
    const whereClause: any = { id };
    if (userId) {
      whereClause.userId = userId;
    }

    const order = await this.orderRepository.findOne({
      where: whereClause,
      relations: ['items'],
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async findByOrderNumber(orderNumber: string, userId?: number): Promise<Order> {
    const whereClause: any = { orderNumber };
    if (userId) {
      whereClause.userId = userId;
    }

    const order = await this.orderRepository.findOne({
      where: whereClause,
      relations: ['items'],
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async update(id: number, updateOrderDto: UpdateOrderDto): Promise<Order> {
    const order = await this.orderRepository.findOne({ where: { id } });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (updateOrderDto.status === OrderStatus.DELIVERED) {
      order.deliveredAt = new Date();
    }

    Object.assign(order, updateOrderDto);
    return this.orderRepository.save(order);
  }

  async cancel(id: number, userId: number): Promise<Order> {
    const order = await this.findOne(id, userId);

    if (order.status !== OrderStatus.PENDING) {
      throw new BadRequestException('Only pending orders can be cancelled');
    }

    // Restore stock
    for (const item of order.items) {
      const product = await this.productsService.findOne(item.productId);
      await this.productsService.update(product.id, {
        stock: product.stock + item.quantity,
      });
    }

    order.status = OrderStatus.CANCELLED;
    return this.orderRepository.save(order);
  }

  async getOrderStats(): Promise<any> {
    const totalOrders = await this.orderRepository.count();
    const pendingOrders = await this.orderRepository.count({ where: { status: OrderStatus.PENDING } });
    const completedOrders = await this.orderRepository.count({ where: { status: OrderStatus.DELIVERED } });
    
    const revenue = await this.orderRepository
      .createQueryBuilder('order')
      .where('order.paymentStatus = :status', { status: PaymentStatus.PAID })
      .select('SUM(order.total)', 'total')
      .getRawOne();

    return {
      totalOrders,
      pendingOrders,
      completedOrders,
      revenue: parseFloat(revenue.total) || 0,
    };
  }
}
