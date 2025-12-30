import { useState } from 'react';
import { Heart, ShoppingBag, Star, Eye, ArrowRight } from 'lucide-react';
import './Products.css';

const Products = ({ onAddToCart, onAddToWishlist }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const filters = [
    { id: 'all', name: 'All Products' },
    { id: 'trending', name: 'Trending' },
    { id: 'new', name: 'New Arrivals' },
    { id: 'sale', name: 'On Sale' },
    { id: 'bestseller', name: 'Best Sellers' }
  ];

  const products = [
    {
      id: 1,
      name: 'Premium Cashmere Sweater',
      brand: 'LUXE Essentials',
      price: 289,
      originalPrice: 350,
      image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1485968579169-19d59afd5f3e?w=600&q=80',
      rating: 4.8,
      reviews: 124,
      badge: 'Best Seller',
      category: 'bestseller',
      colors: ['#1a1a2e', '#d4af37', '#e9ecef']
    },
    {
      id: 2,
      name: 'Signature Leather Handbag',
      brand: 'LUXE Accessories',
      price: 459,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&q=80',
      rating: 4.9,
      reviews: 89,
      badge: 'New',
      category: 'new',
      colors: ['#1a1a2e', '#8b4513', '#dc143c']
    },
    {
      id: 3,
      name: 'Minimalist Watch Collection',
      brand: 'LUXE Time',
      price: 599,
      originalPrice: 799,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&q=80',
      rating: 5.0,
      reviews: 256,
      badge: 'Limited',
      category: 'trending',
      colors: ['#d4af37', '#c0c0c0', '#1a1a2e']
    },
    {
      id: 4,
      name: 'Silk Evening Dress',
      brand: 'LUXE Couture',
      price: 789,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80',
      rating: 4.7,
      reviews: 67,
      badge: 'Trending',
      category: 'trending',
      colors: ['#1a1a2e', '#dc143c', '#f5f5dc']
    },
    {
      id: 5,
      name: 'Italian Leather Loafers',
      brand: 'LUXE Footwear',
      price: 349,
      originalPrice: 450,
      image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&q=80',
      rating: 4.6,
      reviews: 198,
      badge: 'Sale',
      category: 'sale',
      colors: ['#8b4513', '#1a1a2e', '#d2b48c']
    },
    {
      id: 6,
      name: 'Diamond Pendant Necklace',
      brand: 'LUXE Jewels',
      price: 1299,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80',
      rating: 4.9,
      reviews: 45,
      badge: 'Exclusive',
      category: 'new',
      colors: ['#d4af37', '#c0c0c0', '#ffd700']
    },
    {
      id: 7,
      name: 'Designer Sunglasses',
      brand: 'LUXE Vision',
      price: 275,
      originalPrice: 320,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80',
      rating: 4.5,
      reviews: 312,
      badge: 'Popular',
      category: 'bestseller',
      colors: ['#1a1a2e', '#8b4513', '#ffd700']
    },
    {
      id: 8,
      name: 'Tailored Wool Blazer',
      brand: 'LUXE Menswear',
      price: 549,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80',
      hoverImage: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&q=80',
      rating: 4.8,
      reviews: 87,
      badge: 'New',
      category: 'new',
      colors: ['#1a1a2e', '#2f4f4f', '#a9a9a9']
    }
  ];

  const filteredProducts = activeFilter === 'all' 
    ? products 
    : products.filter(p => p.category === activeFilter);

  return (
    <section className="products" id="new-arrivals">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Curated For You</span>
          <h2 className="section-title">Featured Products</h2>
          <p className="section-description">
            Handpicked luxury items that define elegance and sophistication.
          </p>
        </div>

        {/* Filters */}
        <div className="product-filters">
          {filters.map(filter => (
            <button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {filteredProducts.map((product, index) => (
            <div 
              key={product.id} 
              className="product-card"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div className="product-image">
                <img 
                  src={hoveredProduct === product.id ? product.hoverImage : product.image} 
                  alt={product.name}
                  className="product-img"
                />
                {product.badge && (
                  <span className={`product-badge ${product.badge.toLowerCase().replace(' ', '-')}`}>
                    {product.badge}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="discount-badge">
                    -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                )}

                {/* Quick Actions */}
                <div className="product-actions">
                  <button 
                    className="action-btn"
                    onClick={() => onAddToWishlist(product)}
                    title="Add to Wishlist"
                  >
                    <Heart size={18} />
                  </button>
                  <button 
                    className="action-btn"
                    title="Quick View"
                  >
                    <Eye size={18} />
                  </button>
                  <button 
                    className="action-btn primary"
                    onClick={() => onAddToCart(product)}
                    title="Add to Cart"
                  >
                    <ShoppingBag size={18} />
                  </button>
                </div>
              </div>

              <div className="product-info">
                <span className="product-brand">{product.brand}</span>
                <h3 className="product-name">{product.name}</h3>
                
                <div className="product-rating">
                  <Star size={14} fill="#f39c12" stroke="#f39c12" />
                  <span className="rating-value">{product.rating}</span>
                  <span className="rating-count">({product.reviews})</span>
                </div>

                <div className="product-colors">
                  {product.colors.map((color, i) => (
                    <span 
                      key={i} 
                      className="color-dot"
                      style={{ background: color }}
                    ></span>
                  ))}
                </div>

                <div className="product-pricing">
                  <span className="current-price">${product.price}</span>
                  {product.originalPrice && (
                    <span className="original-price">${product.originalPrice}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="products-footer">
          <button className="view-all-btn">
            View All Products
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;
