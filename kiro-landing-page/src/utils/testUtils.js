import { screen, fireEvent, waitFor } from '@testing-library/react';

/**
 * Test utility to simulate image loading in LazyImage components
 * @param {string} altText - Alt text of the image to load
 * @returns {Promise} Promise that resolves when image is loaded
 */
export const simulateImageLoad = async (altText) => {
  const img = screen.getByAltText(altText);
  fireEvent.load(img);
  
  await waitFor(() => {
    expect(img).toHaveStyle({ display: 'block' });
  });
  
  return img;
};

/**
 * Test utility to simulate image error in LazyImage components
 * @param {string} altText - Alt text of the image that fails
 * @returns {Promise} Promise that resolves when error state is shown
 */
export const simulateImageError = async (altText) => {
  const img = screen.getByAltText(altText);
  fireEvent.error(img);
  
  await waitFor(() => {
    expect(screen.getByText('Image not available')).toBeInTheDocument();
  });
  
  return img;
};

/**
 * Test utility to get image by alt text that might be in loading state
 * @param {string} altText - Alt text to search for
 * @returns {HTMLElement} The image element
 */
export const getImageByAltText = (altText) => {
  return screen.getByAltText(altText);
};

/**
 * Test utility to check if LazyImage is in loading state
 * @param {string} altText - Alt text of the image
 * @returns {boolean} Whether the image is in loading state
 */
export const isImageLoading = (altText) => {
  try {
    const img = screen.getByAltText(altText);
    return img.style.display === 'none';
  } catch {
    return false;
  }
};

/**
 * Mock IntersectionObserver for testing
 */
export const mockIntersectionObserver = () => {
  const mockObserver = jest.fn();
  mockObserver.mockReturnValue({
    observe: () => null,
    unobserve: () => null,
    disconnect: () => null
  });
  window.IntersectionObserver = mockObserver;
  return mockObserver;
};