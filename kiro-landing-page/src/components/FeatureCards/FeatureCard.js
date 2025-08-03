import React from 'react';
import LazyImage from '../common/LazyImage';
import { getOptimizedAltText } from '../../utils/imageUtils';

const FeatureCard = ({ image, title, description }) => {
  const handleCardClick = () => {
    // Provide visual feedback for card interaction
    console.log(`Feature card clicked: ${title}`);
    
    // In a real app, this might navigate to a detail page or open a modal
    const event = new CustomEvent('featureCardClick', { 
      detail: { title, description } 
    });
    window.dispatchEvent(event);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick();
    }
  };

  return (
    <div 
      className="feature-card"
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      tabIndex="0"
      role="button"
      aria-label={`Learn more about ${title}: ${description}`}
    >
      <div className="feature-card-image-container">
        <LazyImage
          src={image}
          alt={getOptimizedAltText('feature', title)}
          className="feature-card-image"
          loading="eager"
        />
      </div>
      <h3 className="feature-card-title">{title}</h3>
      <p className="feature-card-description">{description}</p>
    </div>
  );
};

export default FeatureCard;