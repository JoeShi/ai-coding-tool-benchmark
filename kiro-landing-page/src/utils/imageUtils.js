/**
 * Image optimization utilities
 */

/**
 * Generate optimized image sources for different screen sizes
 * @param {string} basePath - Base image path without extension
 * @param {string} extension - Image extension (png, jpg, webp)
 * @param {Array} sizes - Array of size objects with width and suffix
 * @returns {Object} Object with srcSet and sizes attributes
 */
export const generateResponsiveImageSources = (basePath, extension = 'png', sizes = []) => {
  if (!sizes.length) {
    return { src: `${basePath}.${extension}` };
  }

  const srcSet = sizes
    .map(size => `${basePath}${size.suffix}.${extension} ${size.width}w`)
    .join(', ');

  const sizesAttr = sizes
    .map(size => size.mediaQuery ? `${size.mediaQuery} ${size.displayWidth}` : size.displayWidth)
    .join(', ');

  return {
    src: `${basePath}.${extension}`, // Fallback
    srcSet,
    sizes: sizesAttr
  };
};

/**
 * Preload critical images
 * @param {Array} imagePaths - Array of image paths to preload
 */
export const preloadImages = (imagePaths) => {
  imagePaths.forEach(path => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = path;
    document.head.appendChild(link);
  });
};

/**
 * Get optimized image alt text based on context
 * @param {string} context - Image context (hero, feature, testimonial, etc.)
 * @param {string} title - Associated title or name
 * @param {number} index - Index for multiple similar images
 * @returns {string} Optimized alt text
 */
export const getOptimizedAltText = (context, title = '', index = null) => {
  const contextMap = {
    hero: 'Hero section illustration',
    feature: title ? `${title} feature illustration` : 'Feature illustration',
    testimonial: title ? `${title} profile photo` : 'Customer profile photo',
    content: 'Content section illustration',
    social: title ? `${title} social media icon` : 'Social media icon'
  };

  let altText = contextMap[context] || 'Image';
  
  if (index !== null && index > 0) {
    altText += ` ${index + 1}`;
  }

  return altText;
};

/**
 * Check if WebP is supported
 * @returns {Promise<boolean>} Promise that resolves to WebP support status
 */
export const checkWebPSupport = () => {
  return new Promise((resolve) => {
    const webP = new Image();
    webP.onload = webP.onerror = () => {
      resolve(webP.height === 2);
    };
    webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
  });
};

/**
 * Get the best image format based on browser support
 * @param {string} basePath - Base image path without extension
 * @param {boolean} webpSupported - Whether WebP is supported
 * @returns {string} Optimized image path
 */
export const getOptimizedImagePath = (basePath, webpSupported = false) => {
  if (webpSupported && !basePath.includes('.svg')) {
    return `${basePath}.webp`;
  }
  
  // Default to PNG for most images, keep SVG as is
  if (basePath.includes('.svg')) {
    return basePath;
  }
  
  return `${basePath}.png`;
};

/**
 * Image size configurations for responsive images
 */
export const IMAGE_SIZES = {
  hero: [
    { width: 640, suffix: '-mobile', displayWidth: '100vw', mediaQuery: '(max-width: 767px)' },
    { width: 1024, suffix: '-tablet', displayWidth: '100vw', mediaQuery: '(max-width: 1023px)' },
    { width: 1280, suffix: '', displayWidth: '1280px' }
  ],
  feature: [
    { width: 300, suffix: '-small', displayWidth: '100vw', mediaQuery: '(max-width: 767px)' },
    { width: 405, suffix: '', displayWidth: '405px' }
  ],
  testimonial: [
    { width: 45, suffix: '', displayWidth: '45px' }
  ],
  content: [
    { width: 400, suffix: '-mobile', displayWidth: '100vw', mediaQuery: '(max-width: 767px)' },
    { width: 704, suffix: '', displayWidth: '704px' }
  ]
};

/**
 * Critical images that should be preloaded
 */
export const CRITICAL_IMAGES = [
  '/images/hero-image.png'
];