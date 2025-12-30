import { ArrowRight } from 'lucide-react';
import './PromoSection.css';

const PromoSection = () => {
  return (
    <section className="promo-section">
      <div className="container">
        <div className="promo-grid">
          {/* Main Promo */}
          <div className="promo-card promo-main">
            <div className="promo-image">
              <img 
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80" 
                alt="Summer Collection"
              />
            </div>
            <div className="promo-overlay"></div>
            <div className="promo-content">
              <span className="promo-badge">Limited Time</span>
              <h2 className="promo-title">Summer Collection</h2>
              <p className="promo-text">
                Up to 50% off on selected items. Embrace the season with our exclusive summer styles.
              </p>
              <button className="promo-btn">
                Shop Now
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Secondary Promos */}
          <div className="promo-secondary">
            <div className="promo-card promo-small">
              <div className="promo-image">
                <img 
                  src="https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800&q=80" 
                  alt="Luxury Watches"
                />
              </div>
              <div className="promo-overlay dark"></div>
              <div className="promo-content">
                <span className="promo-label">New In</span>
                <h3 className="promo-title-small">Luxury Watches</h3>
                <a href="#" className="promo-link">
                  Explore <ArrowRight size={16} />
                </a>
              </div>
            </div>

            <div className="promo-card promo-small">
              <div className="promo-image">
                <img 
                  src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80" 
                  alt="Premium Bags"
                />
              </div>
              <div className="promo-overlay dark"></div>
              <div className="promo-content">
                <span className="promo-label">Trending</span>
                <h3 className="promo-title-small">Premium Bags</h3>
                <a href="#" className="promo-link">
                  Explore <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoSection;
