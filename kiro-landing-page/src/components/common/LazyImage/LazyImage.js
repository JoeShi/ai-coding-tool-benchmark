import React, { useState, useRef, useEffect } from 'react';
import './LazyImage.css';

const LazyImage = ({ 
  src, 
  alt, 
  className = '', 
  placeholder = null,
  fallback = null,
  loading = 'lazy',
  onLoad,
  onError,
  ...props 
}) => {
  const [imageState, setImageState] = useState('loading'); // 'loading', 'loaded', 'error'
  const [imageSrc, setImageSrc] = useState(null);
  const imgRef = useRef(null);
  const observerRef = useRef(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || !src) return;

    // If loading is eager or IntersectionObserver is not supported, load immediately
    if (loading === 'eager' || !window.IntersectionObserver) {
      setImageSrc(src);
      return;
    }

    // Set up intersection observer for lazy loading
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setImageSrc(src);
            observerRef.current?.unobserve(img);
          }
        });
      },
      {
        rootMargin: '100px', // Start loading 100px before the image enters viewport
        threshold: 0.01 // Lower threshold for earlier detection
      }
    );

    observerRef.current.observe(img);

    return () => {
      if (observerRef.current && img) {
        observerRef.current.unobserve(img);
      }
    };
  }, [src, loading]);

  const handleImageLoad = (event) => {
    setImageState('loaded');
    onLoad?.(event);
  };

  const handleImageError = (event) => {
    setImageState('error');
    onError?.(event);
  };

  const renderPlaceholder = () => {
    if (placeholder) {
      return placeholder;
    }
    
    return (
      <div className="lazy-image__placeholder">
        <div className="lazy-image__spinner" aria-label="Loading image">
          <div className="spinner"></div>
        </div>
      </div>
    );
  };

  const renderFallback = () => {
    if (fallback) {
      return fallback;
    }
    
    return (
      <div className="lazy-image__fallback">
        <div className="lazy-image__fallback-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 19V5C21 3.9 20.1 3 19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19ZM8.5 13.5L11 16.51L14.5 12L19 18H5L8.5 13.5Z" fill="currentColor"/>
          </svg>
        </div>
        <span className="lazy-image__fallback-text">Image not available</span>
      </div>
    );
  };

  return (
    <div className={`lazy-image ${className}`} {...props}>
      <div 
        ref={imgRef}
        className={`lazy-image__container lazy-image__container--${imageState}`}
      >
        {imageState === 'loading' && renderPlaceholder()}
        
        {imageState === 'error' && renderFallback()}
        
        {imageSrc && (
          <img
            src={imageSrc}
            alt={alt}
            className={`lazy-image__img ${imageState === 'loaded' ? 'lazy-image__img--loaded' : ''}`}
            onLoad={handleImageLoad}
            onError={handleImageError}
            style={{ 
              opacity: imageState === 'loaded' ? 1 : 0,
              transition: 'opacity 0.3s ease-in-out'
            }}
          />
        )}
      </div>
    </div>
  );
};

export default LazyImage;