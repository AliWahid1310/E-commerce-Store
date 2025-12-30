import { Controller, Get, Post, Delete, Body, Param, UseGuards, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { WishlistService } from './wishlist.service';
import { AddToWishlistDto } from './dto/add-to-wishlist.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('wishlist')
@Controller('wishlist')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Get()
  @ApiOperation({ summary: 'Get user wishlist' })
  @ApiResponse({ status: 200, description: 'Wishlist retrieved successfully' })
  getWishlist(@CurrentUser() user: any) {
    return this.wishlistService.getWishlist(user.id);
  }

  @Post()
  @ApiOperation({ summary: 'Add item to wishlist' })
  @ApiResponse({ status: 201, description: 'Item added to wishlist' })
  @ApiResponse({ status: 409, description: 'Item already in wishlist' })
  addToWishlist(@CurrentUser() user: any, @Body() addToWishlistDto: AddToWishlistDto) {
    return this.wishlistService.addToWishlist(user.id, addToWishlistDto);
  }

  @Post('toggle/:productId')
  @ApiOperation({ summary: 'Toggle item in wishlist' })
  @ApiResponse({ status: 200, description: 'Item toggled in wishlist' })
  toggleWishlist(@CurrentUser() user: any, @Param('productId', ParseIntPipe) productId: number) {
    return this.wishlistService.toggleWishlist(user.id, productId);
  }

  @Delete('product/:productId')
  @ApiOperation({ summary: 'Remove item from wishlist by product ID' })
  @ApiResponse({ status: 200, description: 'Item removed from wishlist' })
  @ApiResponse({ status: 404, description: 'Item not found in wishlist' })
  removeByProductId(@CurrentUser() user: any, @Param('productId', ParseIntPipe) productId: number) {
    return this.wishlistService.removeFromWishlist(user.id, productId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove item from wishlist by ID' })
  @ApiResponse({ status: 200, description: 'Item removed from wishlist' })
  @ApiResponse({ status: 404, description: 'Item not found in wishlist' })
  removeById(@CurrentUser() user: any, @Param('id', ParseIntPipe) id: number) {
    return this.wishlistService.removeById(user.id, id);
  }

  @Delete()
  @ApiOperation({ summary: 'Clear entire wishlist' })
  @ApiResponse({ status: 200, description: 'Wishlist cleared' })
  clearWishlist(@CurrentUser() user: any) {
    return this.wishlistService.clearWishlist(user.id);
  }

  @Get('check/:productId')
  @ApiOperation({ summary: 'Check if product is in wishlist' })
  @ApiResponse({ status: 200, description: 'Returns boolean' })
  checkWishlist(@CurrentUser() user: any, @Param('productId', ParseIntPipe) productId: number) {
    return this.wishlistService.isInWishlist(user.id, productId);
  }

  @Get('count')
  @ApiOperation({ summary: 'Get wishlist item count' })
  @ApiResponse({ status: 200, description: 'Wishlist count retrieved' })
  getWishlistCount(@CurrentUser() user: any) {
    return this.wishlistService.getWishlistCount(user.id);
  }
}
