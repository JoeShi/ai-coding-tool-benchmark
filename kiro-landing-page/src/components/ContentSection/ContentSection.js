import React from 'react';
import Button from '../common/Button';
import LazyImage from '../common/LazyImage';
import { getOptimizedAltText } from '../../utils/imageUtils';
import './ContentSection.css';

const ContentSection = ({ 
  sectionTitle, 
  content, 
  sideImage, 
  ctaButtons 
}) => {
  const handlePrimaryClick = () => {
    console.log('Primary CTA clicked in content section');
    // In a real app, this might open a signup form or navigate to a pricing page
    const event = new CustomEvent('contentCtaClick', { 
      detail: { type: 'primary', button: ctaButtons.primary } 
    });
    window.dispatchEvent(event);
  };

  const handleSecondaryClick = () => {
    console.log('Secondary CTA clicked in content section');
    // In a real app, this might open a demo or navigate to documentation
    const event = new CustomEvent('contentCtaClick', { 
      detail: { type: 'secondary', button: ctaButtons.secondary } 
    });
    window.dispatchEvent(event);
  };

  return (
    <section className="content-section" id="content">
      <div className="container">
        <div className="content-section__wrapper">
          <div className="content-section__content">
            <h2 className="content-section__title text-section-title" tabIndex="-1">
              {sectionTitle}
            </h2>
            
            <div className="content-section__items">
              {content.map((item, index) => (
                <div key={index} className="content-section__item">
                  <h3 className="content-section__item-title text-card-title">
                    {item.title}
                  </h3>
                  <p className="content-section__item-description text-body text-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="content-section__cta">
              <Button 
                variant="primary" 
                className="content-section__cta-primary"
                onClick={handlePrimaryClick}
                aria-label={`${ctaButtons.primary} - Get started with our service`}
              >
                {ctaButtons.primary}
              </Button>
              <Button 
                variant="secondary" 
                className="content-section__cta-secondary"
                onClick={handleSecondaryClick}
                aria-label={`${ctaButtons.secondary} - Learn more about our features`}
              >
                {ctaButtons.secondary}
              </Button>
            </div>
          </div>
          
          <div className="content-section__image">
            <LazyImage 
              src={sideImage} 
              alt={getOptimizedAltText('content', sectionTitle)}
              className="content-section__img"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentSection;