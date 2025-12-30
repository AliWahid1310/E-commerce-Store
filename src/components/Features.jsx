import { Truck, Shield, RotateCcw, Headphones, CreditCard, Gift } from 'lucide-react';
import './Features.css';

const Features = () => {
  const features = [
    {
      id: 1,
      icon: Truck,
      title: 'Free Shipping',
      description: 'Free shipping on all orders over $150. Fast and reliable worldwide delivery.'
    },
    {
      id: 2,
      icon: Shield,
      title: 'Secure Payment',
      description: 'Your payment information is processed securely with industry-leading encryption.'
    },
    {
      id: 3,
      icon: RotateCcw,
      title: 'Easy Returns',
      description: '30-day hassle-free return policy. No questions asked, full refund guaranteed.'
    },
    {
      id: 4,
      icon: Headphones,
      title: '24/7 Support',
      description: 'Our dedicated support team is here to help you anytime, anywhere.'
    },
    {
      id: 5,
      icon: CreditCard,
      title: 'Flexible Payment',
      description: 'Pay in 4 interest-free installments. Multiple payment options available.'
    },
    {
      id: 6,
      icon: Gift,
      title: 'Gift Wrapping',
      description: 'Complimentary luxury gift wrapping for all orders. Perfect for special occasions.'
    }
  ];

  return (
    <section className="features">
      <div className="container">
        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={feature.id} 
              className="feature-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feature-icon">
                <feature.icon size={28} />
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
