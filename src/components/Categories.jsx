import { Sparkles, Shirt, Watch, Gem, ShoppingBag, Footprints } from 'lucide-react';
import './Categories.css';

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: 'New Arrivals',
      count: '250+ Items',
      icon: Sparkles,
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80',
      color: '#e94560'
    },
    {
      id: 2,
      name: 'Clothing',
      count: '1200+ Items',
      icon: Shirt,
      image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80',
      color: '#3498db'
    },
    {
      id: 3,
      name: 'Watches',
      count: '180+ Items',
      icon: Watch,
      image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80',
      color: '#2ecc71'
    },
    {
      id: 4,
      name: 'Jewelry',
      count: '320+ Items',
      icon: Gem,
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80',
      color: '#f39c12'
    },
    {
      id: 5,
      name: 'Bags',
      count: '450+ Items',
      icon: ShoppingBag,
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
      color: '#9b59b6'
    },
    {
      id: 6,
      name: 'Footwear',
      count: '680+ Items',
      icon: Footprints,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      color: '#1abc9c'
    }
  ];

  return (
    <section className="categories" id="collections">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Browse Categories</span>
          <h2 className="section-title">Shop by Collection</h2>
          <p className="section-description">
            Explore our carefully curated collections designed to match your unique style and personality.
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((category, index) => (
            <a 
              href={`#${category.name.toLowerCase()}`} 
              key={category.id} 
              className="category-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="category-image">
                <img src={category.image} alt={category.name} />
                <div className="category-overlay" style={{ background: `linear-gradient(135deg, ${category.color}dd, ${category.color}88)` }}></div>
              </div>
              <div className="category-content">
                <div className="category-icon" style={{ background: category.color }}>
                  <category.icon size={24} />
                </div>
                <h3 className="category-name">{category.name}</h3>
                <span className="category-count">{category.count}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
