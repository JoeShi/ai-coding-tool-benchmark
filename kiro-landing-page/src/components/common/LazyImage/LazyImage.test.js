import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LazyImage from './LazyImage';

describe('LazyImage Component', () => {

  it('loads image immediately when loading is eager', () => {
    render(<LazyImage src="/test-image.jpg" alt="Test image" loading="eager" />);
    
    const img = screen.getByAltText('Test image');
    expect(img).toHaveAttribute('src', '/test-image.jpg');
  });

  it('shows fallback when image fails to load', async () => {
    render(<LazyImage src="/invalid-image.jpg" alt="Test image" loading="eager" />);
    
    const img = screen.getByAltText('Test image');
    fireEvent.error(img);
    
    await waitFor(() => {
      expect(screen.getByText('Image not available')).toBeInTheDocument();
    });
  });

  it('shows custom fallback when provided', async () => {
    const customFallback = <div data-testid="custom-fallback">Custom fallback</div>;
    
    render(
      <LazyImage 
        src="/invalid-image.jpg" 
        alt="Test image" 
        loading="eager"
        fallback={customFallback}
      />
    );
    
    const img = screen.getByAltText('Test image');
    fireEvent.error(img);
    
    await waitFor(() => {
      expect(screen.getByTestId('custom-fallback')).toBeInTheDocument();
    });
  });

  it('calls onLoad callback when image loads', async () => {
    const onLoad = jest.fn();
    
    render(
      <LazyImage 
        src="/test-image.jpg" 
        alt="Test image" 
        loading="eager"
        onLoad={onLoad}
      />
    );
    
    const img = screen.getByAltText('Test image');
    fireEvent.load(img);
    
    await waitFor(() => {
      expect(onLoad).toHaveBeenCalled();
    });
  });

  it('calls onError callback when image fails', async () => {
    const onError = jest.fn();
    
    render(
      <LazyImage 
        src="/invalid-image.jpg" 
        alt="Test image" 
        loading="eager"
        onError={onError}
      />
    );
    
    const img = screen.getByAltText('Test image');
    fireEvent.error(img);
    
    await waitFor(() => {
      expect(onError).toHaveBeenCalled();
    });
  });
});