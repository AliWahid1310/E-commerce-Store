import { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      subtitle: 'New Season Collection',
      title: 'Elevate Your Style',
      description: 'Discover our curated selection of premium fashion pieces designed for the modern individual.',
      cta: 'Shop Collection',
      image: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&q=80',
      color: 'dark'
    },
    {
      id: 2,
      subtitle: 'Limited Edition',
      title: 'Luxury Redefined',
      description: 'Exclusive pieces crafted with exceptional attention to detail and uncompromising quality.',
      cta: 'Explore Now',
      image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&q=80',
      color: 'light'
    },
    {
      id: 3,
      subtitle: 'Summer Essentials',
      title: 'Timeless Elegance',
      description: 'Embrace the season with sophisticated styles that transition effortlessly from day to night.',
      cta: 'View Collection',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&q=80',
      color: 'dark'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="hero">
      <div className="hero-slider">
        {slides.map((slide, index) => (
          <div 
            key={slide.id}
            className={`hero-slide ${index === currentSlide ? 'active' : ''} ${slide.color}`}
          >
            <div className="hero-image">
              <img src={slide.image} alt={slide.title} />
              <div className="hero-overlay"></div>
            </div>
            <div className="hero-content">
              <span className="hero-subtitle">{slide.subtitle}</span>
              <h1 className="hero-title">{slide.title}</h1>
              <p className="hero-description">{slide.description}</p>
              <button className="hero-btn">
                {slide.cta}
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button className="hero-nav hero-prev" onClick={prevSlide}>
        <ChevronLeft size={24} />
      </button>
      <button className="hero-nav hero-next" onClick={nextSlide}>
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="hero-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`hero-dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
};

export default Hero;
