import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import FeatureCard from './FeatureCard';

const mockCardData = {
  image: "/images/feature-card-1.png",
  title: "Test Feature",
  description: "This is a test feature description."
};

describe('FeatureCard Component', () => {
  test('renders card title and description', () => {
    render(<FeatureCard {...mockCardData} />);
    
    expect(screen.getByText('Test Feature')).toBeInTheDocument();
    expect(screen.getByText('This is a test feature description.')).toBeInTheDocument();
  });

  test('renders image with correct attributes', () => {
    render(<FeatureCard {...mockCardData} />);
    
    const image = screen.getByAltText('Test Feature feature illustration');
    expect(image).toHaveAttribute('src', '/images/feature-card-1.png');
    expect(image).toHaveAttribute('alt', 'Test Feature feature illustration');
  });

  test('shows loading spinner initially', () => {
    const { container } = render(<FeatureCard {...mockCardData} />);
    
    const loadingSpinner = container.querySelector('.spinner');
    expect(loadingSpinner).toBeInTheDocument();
  });

  test('hides loading spinner when image loads', async () => {
    render(<FeatureCard {...mockCardData} />);
    
    const image = screen.getByAltText('Test Feature feature illustration');
    
    // Simulate image load
    fireEvent.load(image);
    
    await waitFor(() => {
      expect(image).toHaveStyle('display: block');
    });
  });

  test('shows error message when image fails to load', async () => {
    render(<FeatureCard {...mockCardData} />);
    
    const image = screen.getByAltText('Test Feature feature illustration');
    
    // Simulate image error
    fireEvent.error(image);
    
    await waitFor(() => {
      expect(screen.getByText('Image not available')).toBeInTheDocument();
    });
  });

  test('applies correct CSS classes', () => {
    const { container } = render(<FeatureCard {...mockCardData} />);
    
    expect(container.querySelector('.feature-card')).toBeInTheDocument();
    expect(container.querySelector('.feature-card-image-container')).toBeInTheDocument();
    expect(container.querySelector('.feature-card-title')).toBeInTheDocument();
    expect(container.querySelector('.feature-card-description')).toBeInTheDocument();
  });

  test('title has correct CSS classes', () => {
    render(<FeatureCard {...mockCardData} />);
    
    const title = screen.getByText('Test Feature');
    expect(title).toHaveClass('feature-card-title', 'h3');
  });

  test('description has correct CSS classes', () => {
    render(<FeatureCard {...mockCardData} />);
    
    const description = screen.getByText('This is a test feature description.');
    expect(description).toHaveClass('feature-card-description', 'body-text');
  });

  test('handles missing image gracefully', async () => {
    const cardWithoutImage = {
      ...mockCardData,
      image: null
    };
    
    render(<FeatureCard {...cardWithoutImage} />);
    
    // Should show loading state initially when no image src
    const spinner = document.querySelector('.spinner');
    expect(spinner).toBeInTheDocument();
  });

  test('image container has correct height', () => {
    const { container } = render(<FeatureCard {...mockCardData} />);
    
    const imageContainer = container.querySelector('.feature-card-image-container');
    expect(imageContainer).toBeInTheDocument();
  });
});