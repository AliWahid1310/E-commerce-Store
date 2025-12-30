import { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Alexandra Chen',
      role: 'Fashion Influencer',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
      rating: 5,
      text: 'LUXE Store has completely transformed my wardrobe. The quality of their pieces is unmatched, and the attention to detail is extraordinary. Every purchase feels like an investment in timeless elegance.',
      location: 'New York, USA'
    },
    {
      id: 2,
      name: 'James Morrison',
      role: 'CEO & Entrepreneur',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
      rating: 5,
      text: 'The customer service at LUXE is exceptional. They helped me find the perfect pieces for my collection. The quality speaks for itself - these are investment pieces that will last a lifetime.',
      location: 'London, UK'
    },
    {
      id: 3,
      name: 'Sofia Martinez',
      role: 'Interior Designer',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
      rating: 5,
      text: 'I have been a loyal customer for years. The curated selection, impeccable packaging, and seamless shopping experience keep me coming back. LUXE truly understands modern luxury.',
      location: 'Paris, France'
    },
    {
      id: 4,
      name: 'Michael Thompson',
      role: 'Art Director',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
      rating: 5,
      text: 'From their minimalist watches to their leather accessories, everything I have purchased from LUXE exceeds expectations. Their commitment to quality and sustainability is remarkable.',
      location: 'Sydney, Australia'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonials">
      <div className="container">
        <div className="testimonials-wrapper">
          <div className="testimonials-header">
            <span className="section-subtitle">Testimonials</span>
            <h2 className="section-title">What Our Clients Say</h2>
          </div>

          <div className="testimonials-slider">
            <div 
              className="testimonials-track"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="testimonial-slide">
                  <div className="testimonial-card">
                    <div className="quote-icon">
                      <Quote size={48} />
                    </div>
                    
                    <div className="testimonial-rating">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={18} fill="#f39c12" stroke="#f39c12" />
                      ))}
                    </div>

                    <p className="testimonial-text">{testimonial.text}</p>

                    <div className="testimonial-author">
                      <div className="author-image">
                        <img src={testimonial.image} alt={testimonial.name} />
                      </div>
                      <div className="author-info">
                        <h4 className="author-name">{testimonial.name}</h4>
                        <span className="author-role">{testimonial.role}</span>
                        <span className="author-location">{testimonial.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation */}
            <button className="testimonial-nav prev" onClick={prevSlide}>
              <ChevronLeft size={24} />
            </button>
            <button className="testimonial-nav next" onClick={nextSlide}>
              <ChevronRight size={24} />
            </button>

            {/* Dots */}
            <div className="testimonial-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`testimonial-dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
