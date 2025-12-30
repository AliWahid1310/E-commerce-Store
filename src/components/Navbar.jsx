import { useState, useEffect } from 'react';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  User, 
  Menu, 
  X,
  ChevronDown 
} from 'lucide-react';
import './Navbar.css';

const Navbar = ({ cartCount, wishlistCount, onCartClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { 
      name: 'New Arrivals', 
      href: '#new-arrivals',
      badge: 'NEW'
    },
    { 
      name: 'Collections', 
      href: '#collections',
      dropdown: ['Spring 2025', 'Summer Essentials', 'Luxury Edition', 'Limited Series']
    },
    { 
      name: 'Women', 
      href: '#women',
      dropdown: ['Dresses', 'Tops', 'Bottoms', 'Accessories', 'Shoes']
    },
    { 
      name: 'Men', 
      href: '#men',
      dropdown: ['Shirts', 'Pants', 'Jackets', 'Accessories', 'Shoes']
    },
    { 
      name: 'Accessories', 
      href: '#accessories' 
    },
    { 
      name: 'Sale', 
      href: '#sale',
      badge: 'HOT'
    },
  ];

  return (
    <>
      {/* Announcement Bar */}
      <div className="announcement-bar">
        <p>✨ Free Shipping on Orders Over $150 | Use Code: <strong>LUXE25</strong> for 25% Off ✨</p>
      </div>

      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <a href="/" className="logo">
            <span className="logo-text">LUXE</span>
            <span className="logo-accent">STORE</span>
          </a>

          {/* Desktop Navigation */}
          <ul className="nav-links">
            {navLinks.map((link, index) => (
              <li 
                key={index} 
                className="nav-item"
                onMouseEnter={() => setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a href={link.href} className="nav-link">
                  {link.name}
                  {link.badge && <span className={`nav-badge ${link.badge === 'HOT' ? 'hot' : ''}`}>{link.badge}</span>}
                  {link.dropdown && <ChevronDown size={14} className="dropdown-icon" />}
                </a>
                {link.dropdown && activeDropdown === index && (
                  <div className="dropdown-menu">
                    {link.dropdown.map((item, i) => (
                      <a key={i} href="#" className="dropdown-item">{item}</a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="nav-actions">
            <button 
              className="action-btn search-btn"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Search size={20} />
            </button>
            <button className="action-btn">
              <User size={20} />
            </button>
            <button className="action-btn wishlist-btn">
              <Heart size={20} />
              {wishlistCount > 0 && <span className="action-badge">{wishlistCount}</span>}
            </button>
            <button className="action-btn cart-btn" onClick={onCartClick}>
              <ShoppingBag size={20} />
              {cartCount > 0 && <span className="action-badge">{cartCount}</span>}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className={`search-bar ${isSearchOpen ? 'open' : ''}`}>
          <div className="search-container">
            <Search size={20} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search for products, brands, and more..." 
              className="search-input"
            />
            <button className="search-close" onClick={() => setIsSearchOpen(false)}>
              <X size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          {navLinks.map((link, index) => (
            <li key={index} className="mobile-nav-item">
              <a href={link.href} className="mobile-nav-link">
                {link.name}
                {link.badge && <span className={`nav-badge ${link.badge === 'HOT' ? 'hot' : ''}`}>{link.badge}</span>}
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-menu-footer">
          <a href="#" className="mobile-footer-link">My Account</a>
          <a href="#" className="mobile-footer-link">Wishlist</a>
          <a href="#" className="mobile-footer-link">Help & Support</a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
