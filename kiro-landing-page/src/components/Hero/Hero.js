import React from 'react';
import Button from '../common/Button';
import LazyImage from '../common/LazyImage';
import { getOptimizedAltText } from '../../utils/imageUtils';
import './Hero.css';

const Hero = ({ 
  title, 
  subtitle, 
  ctaText, 
  heroImage,
  onCtaClick 
}) => {
  const handleCtaClick = () => {
    if (onCtaClick) {
      onCtaClick();
    } else {
      // Default behavior - scroll to features section
      const featuresSection = document.getElementById('features');
      if (featuresSection) {
        featuresSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  };

  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero__content">
          <div className="hero__text">
            <h1 className="hero__title text-hero" tabIndex="-1" id="main-content">
              {title}
            </h1>
            <p className="hero__subtitle text-body text-secondary">
              {subtitle}
            </p>
            <Button 
              variant="primary" 
              className="hero__cta"
              onClick={handleCtaClick}
              aria-label={`${ctaText} - Learn more about our features`}
            >
              {ctaText}
            </Button>
          </div>
          <div className="hero__image-container">
            <LazyImage 
              src={heroImage} 
              alt={getOptimizedAltText('hero', title)}
              className="hero__image img-responsive img-rounded"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;