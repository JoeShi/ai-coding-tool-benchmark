import React from 'react';
import LazyImage from '../LazyImage';
import { getOptimizedAltText } from '../../../utils/imageUtils';
import './SocialIcons.css';

const SocialIcons = ({ icons = [] }) => {
  const iconMap = {
    facebook: '/images/facebook-icon.svg',
    instagram: '/images/instagram-icon.svg',
    linkedin: '/images/linkedin-icon.svg',
    youtube: '/images/youtube-icon.svg'
  };

  // Helper function to get icon name and src
  const getIconInfo = (icon) => {
    if (typeof icon === 'string' && icon.includes('/')) {
      // If it's a full path, extract the name
      const fileName = icon.split('/').pop();
      const iconName = fileName.replace('-icon.svg', '');
      return { name: iconName, src: icon };
    } else {
      // If it's just a name, use the icon map
      return { name: icon, src: iconMap[icon] };
    }
  };

  const handleSocialClick = (name) => {
    // Provide visual feedback
    console.log(`Navigate to ${name}`);
    
    // In a real app, this would navigate to the social media page
    // For demo purposes, we'll show a brief visual feedback
    const event = new CustomEvent('socialIconClick', { 
      detail: { platform: name } 
    });
    window.dispatchEvent(event);
  };

  const handleKeyDown = (e, name) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSocialClick(name);
    }
  };

  return (
    <div className="social-icons" role="group" aria-label="Social media links">
      {icons.map((icon, index) => {
        const { name, src } = getIconInfo(icon);
        return (
          <button
            key={index}
            className="social-icon"
            aria-label={`Visit our ${name} page (opens in new window)`}
            onClick={() => handleSocialClick(name)}
            onKeyDown={(e) => handleKeyDown(e, name)}
            type="button"
          >
            <LazyImage 
              src={src} 
              alt=""
              className="social-icon__image"
              loading="lazy"
              role="presentation"
            />
          </button>
        );
      })}
    </div>
  );
};

export default SocialIcons;