import { ArrowRight } from 'lucide-react';
import './Newsletter.css';

const Newsletter = () => {
  return (
    <section className="newsletter">
      <div className="container">
        <div className="newsletter-wrapper">
          <div className="newsletter-content">
            <span className="newsletter-badge">Join Our Community</span>
            <h2 className="newsletter-title">Stay in the Loop</h2>
            <p className="newsletter-text">
              Subscribe to our newsletter and be the first to know about new collections, 
              exclusive offers, and styling tips from our fashion experts.
            </p>
            
            <form className="newsletter-form">
              <div className="form-group">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="newsletter-input"
                  required
                />
                <button type="submit" className="newsletter-btn">
                  Subscribe
                  <ArrowRight size={18} />
                </button>
              </div>
              <p className="newsletter-disclaimer">
                By subscribing, you agree to our Privacy Policy and consent to receive updates from LUXE Store.
              </p>
            </form>

            <div className="newsletter-stats">
              <div className="stat-item">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Subscribers</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">100+</span>
                <span className="stat-label">Countries</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">Weekly</span>
                <span className="stat-label">Updates</span>
              </div>
            </div>
          </div>

          <div className="newsletter-image">
            <div className="image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80" 
                alt="Fashion Newsletter"
              />
            </div>
            <div className="floating-card card-1">
              <span className="card-icon">🎁</span>
              <div className="card-content">
                <span className="card-title">Welcome Gift</span>
                <span className="card-text">15% off first order</span>
              </div>
            </div>
            <div className="floating-card card-2">
              <span className="card-icon">✨</span>
              <div className="card-content">
                <span className="card-title">Early Access</span>
                <span className="card-text">New arrivals first</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
