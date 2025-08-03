import React from 'react';
import LazyImage from '../common/LazyImage';
import { getOptimizedAltText } from '../../utils/imageUtils';

const TestimonialCard = ({ quote, avatar, name, description }) => {
  // Custom fallback for testimonial avatars with initials
  const avatarFallback = (
    <div className="testimonial-avatar-fallback">
      <span className="avatar-initials">
        {name ? name.charAt(0).toUpperCase() : '?'}
      </span>
    </div>
  );

  const handleCardClick = () => {
    console.log(`Testimonial card clicked: ${name}`);
    
    // In a real app, this might open a full testimonial or customer story
    const event = new CustomEvent('testimonialCardClick', { 
      detail: { name, quote, description } 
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
      className="testimonial-card"
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      tabIndex="0"
      role="button"
      aria-label={`Read testimonial from ${name}: ${quote}`}
    >
      <blockquote className="testimonial-quote">"{quote}"</blockquote>
      <div className="testimonial-author">
        <div className="testimonial-avatar-container">
          <LazyImage
            src={avatar}
            alt={getOptimizedAltText('testimonial', name)}
            className="testimonial-avatar"
            loading="lazy"
            fallback={avatarFallback}
          />
        </div>
        <div className="testimonial-author-info">
          <h4 className="testimonial-name">{name}</h4>
          <p className="testimonial-description">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;