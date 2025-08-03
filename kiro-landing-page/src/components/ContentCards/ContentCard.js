import React from 'react';
import LazyImage from '../common/LazyImage';
import { getOptimizedAltText } from '../../utils/imageUtils';

const ContentCard = ({ image, title, description }) => {
  return (
    <div className="content-card" tabIndex="0" role="article">
      <div className="content-card-image-container">
        <LazyImage 
          src={image} 
          alt={getOptimizedAltText('content-card', title)}
          className="content-card-image"
          loading="lazy"
        />
      </div>
      <div className="content-card-content">
        <h3 className="content-card-title text-card-title">
          {title}
        </h3>
        <p className="content-card-description text-body text-muted">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ContentCard;