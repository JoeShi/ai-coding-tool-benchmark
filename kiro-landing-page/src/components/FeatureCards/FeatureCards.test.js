import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import FeatureCards from './FeatureCards';

// Mock data for testing
const mockFeatureCardsData = {
  sectionTitle: "Our Features",
  cards: [
    {
      image: "/images/feature-card-1.png",
      title: "Feature One",
      description: "Description for feature one that explains the benefits."
    },
    {
      image: "/images/feature-card-2.png", 
      title: "Feature Two",
      description: "Description for feature two that explains the benefits."
    },
    {
      image: "/images/feature-card-3.png",
      title: "Feature Three", 
      description: "Description for feature three that explains the benefits."
    }
  ]
};

describe('FeatureCards Component', () => {
  test('renders section title correctly', () => {
    render(<FeatureCards {...mockFeatureCardsData} />);
    
    const sectionTitle = screen.getByText('Our Features');
    expect(sectionTitle).toBeInTheDocument();
    expect(sectionTitle).toHaveClass('section-title', 'h2');
  });

  test('renders all feature cards', () => {
    render(<FeatureCards {...mockFeatureCardsData} />);
    
    // Check that all card titles are rendered
    expect(screen.getByText('Feature One')).toBeInTheDocument();
    expect(screen.getByText('Feature Two')).toBeInTheDocument();
    expect(screen.getByText('Feature Three')).toBeInTheDocument();
    
    // Check that all card descriptions are rendered
    expect(screen.getByText('Description for feature one that explains the benefits.')).toBeInTheDocument();
    expect(screen.getByText('Description for feature two that explains the benefits.')).toBeInTheDocument();
    expect(screen.getByText('Description for feature three that explains the benefits.')).toBeInTheDocument();
  });

  test('renders correct number of feature cards', () => {
    const { container } = render(<FeatureCards {...mockFeatureCardsData} />);
    
    const featureCards = container.querySelectorAll('.feature-card');
    expect(featureCards).toHaveLength(3);
  });

  test('applies correct CSS classes', () => {
    const { container } = render(<FeatureCards {...mockFeatureCardsData} />);
    
    expect(container.querySelector('.feature-cards-section')).toBeInTheDocument();
    expect(container.querySelector('.feature-cards-grid')).toBeInTheDocument();
    expect(container.querySelectorAll('.feature-card')).toHaveLength(3);
  });

  test('handles empty cards array', () => {
    const emptyData = {
      sectionTitle: "No Features",
      cards: []
    };
    
    render(<FeatureCards {...emptyData} />);
    
    expect(screen.getByText('No Features')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  test('renders images with correct alt text', () => {
    render(<FeatureCards {...mockFeatureCardsData} />);
    
    expect(screen.getByAltText('Feature One feature illustration')).toBeInTheDocument();
    expect(screen.getByAltText('Feature Two feature illustration')).toBeInTheDocument();
    expect(screen.getByAltText('Feature Three feature illustration')).toBeInTheDocument();
  });

  test('renders images with correct src attributes', () => {
    render(<FeatureCards {...mockFeatureCardsData} />);
    
    const image1 = screen.getByAltText('Feature One feature illustration');
    const image2 = screen.getByAltText('Feature Two feature illustration');
    const image3 = screen.getByAltText('Feature Three feature illustration');
    
    expect(image1).toHaveAttribute('src', '/images/feature-card-1.png');
    expect(image2).toHaveAttribute('src', '/images/feature-card-2.png');
    expect(image3).toHaveAttribute('src', '/images/feature-card-3.png');
  });
});