import { useEffect, useState } from 'react';
import { checkWebPSupport, preloadImages, CRITICAL_IMAGES } from '../utils/imageUtils';

/**
 * Hook for handling image optimization features
 * @returns {Object} Object containing WebP support status and preload function
 */
export const useImageOptimization = () => {
  const [webpSupported, setWebpSupported] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initializeImageOptimization = async () => {
      try {
        // Check WebP support
        const webpSupport = await checkWebPSupport();
        setWebpSupported(webpSupport);

        // Preload critical images
        preloadImages(CRITICAL_IMAGES);

        setIsInitialized(true);
      } catch (error) {
        console.warn('Image optimization initialization failed:', error);
        setIsInitialized(true);
      }
    };

    initializeImageOptimization();
  }, []);

  return {
    webpSupported,
    isInitialized,
    preloadImages: (imagePaths) => preloadImages(imagePaths)
  };
};