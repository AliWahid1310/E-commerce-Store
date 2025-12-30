import { Heart, Eye, Star } from 'lucide-react';
import './Trending.css';

const Trending = () => {
  const trendingItems = [
    {
      id: 1,
      name: 'Oversized Blazer',
      price: 425,
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
      views: '12.5K'
    },
    {
      id: 2,
      name: 'Silk Midi Skirt',
      price: 289,
      image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0uj?w=600&q=80',
      views: '9.8K'
    },
    {
      id: 3,
      name: 'Chain Link Bag',
      price: 599,
      image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&q=80',
      views: '15.2K'
    },
    {
      id: 4,
      name: 'Statement Earrings',
      price: 175,
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80',
      views: '8.3K'
    }
  ];

  return (
    <section className="trending">
      <div className="container">
        <div className="trending-header">
          <div className="trending-title-wrapper">
            <span className="section-subtitle">What's Hot</span>
            <h2 className="section-title">Trending Now</h2>
          </div>
          <p className="trending-description">
            See what everyone is loving right now. Our most viewed and wishlisted items this week.
          </p>
        </div>

        <div className="trending-grid">
          {trendingItems.map((item, index) => (
            <div 
              key={item.id} 
              className="trending-card"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="trending-rank">#{index + 1}</div>
              <div className="trending-image">
                <img src={item.image} alt={item.name} />
                <div className="trending-overlay">
                  <button className="trending-btn">
                    <Heart size={20} />
                  </button>
                </div>
              </div>
              <div className="trending-info">
                <h3 className="trending-name">{item.name}</h3>
                <div className="trending-meta">
                  <span className="trending-price">${item.price}</span>
                  <span className="trending-views">
                    <Eye size={14} />
                    {item.views}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Brands Section */}
        <div className="brands-section">
          <h3 className="brands-title">Trusted by Leading Brands</h3>
          <div className="brands-grid">
            <div className="brand-item">GUCCI</div>
            <div className="brand-item">PRADA</div>
            <div className="brand-item">VERSACE</div>
            <div className="brand-item">DIOR</div>
            <div className="brand-item">CHANEL</div>
            <div className="brand-item">HERMÈS</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Trending;
