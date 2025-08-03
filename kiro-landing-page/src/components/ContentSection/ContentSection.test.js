import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ContentSection from './ContentSection';

// Mock data for testing
const mockProps = {
  sectionTitle: "Test Section Heading",
  content: [
    {
      title: "Test Subheading 1",
      description: "Test body text for the first content item."
    },
    {
      title: "Test Subheading 2", 
      description: "Test body text for the second content item."
    }
  ],
  sideImage: "/images/test-side-image.png",
  ctaButtons: {
    primary: "Primary Button",
    secondary: "Secondary Button"
  }
};

describe('ContentSection Component', () => {
  test('renders section title correctly', () => {
    render(<ContentSection {...mockProps} />);
    
    const sectionTitle = screen.getByText('Test Section Heading');
    expect(sectionTitle).toBeInTheDocument();
    expect(sectionTitle).toHaveClass('content-section__title');
  });

  test('renders all content items', () => {
    render(<ContentSection {...mockProps} />);
    
    // Check first content item
    expect(screen.getByText('Test Subheading 1')).toBeInTheDocument();
    expect(screen.getByText('Test body text for the first content item.')).toBeInTheDocument();
    
    // Check second content item
    expect(screen.getByText('Test Subheading 2')).toBeInTheDocument();
    expect(screen.getByText('Test body text for the second content item.')).toBeInTheDocument();
  });

  test('renders side image with correct attributes', () => {
    render(<ContentSection {...mockProps} />);
    
    const image = screen.getByAltText('Content section illustration');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', '/images/test-side-image.png');
    
    // Check LazyImage container has the correct class
    const lazyImageContainer = document.querySelector('.lazy-image');
    expect(lazyImageContainer).toHaveClass('content-section__img');
  });

  test('renders CTA buttons correctly', () => {
    render(<ContentSection {...mockProps} />);
    
    const primaryButton = screen.getByText('Primary Button');
    const secondaryButton = screen.getByText('Secondary Button');
    
    expect(primaryButton).toBeInTheDocument();
    expect(secondaryButton).toBeInTheDocument();
    
    // Check button classes
    expect(primaryButton).toHaveClass('btn-primary');
    expect(secondaryButton).toHaveClass('btn-secondary');
  });

  test('applies correct CSS classes to elements', () => {
    render(<ContentSection {...mockProps} />);
    
    // Check main section class
    const section = document.querySelector('.content-section');
    expect(section).toBeInTheDocument();
    expect(section).toHaveClass('content-section');
    
    // Check content item classes
    const itemTitles = screen.getAllByText(/Test Subheading/);
    itemTitles.forEach(title => {
      expect(title).toHaveClass('content-section__item-title');
    });
    
    const itemDescriptions = screen.getAllByText(/Test body text/);
    itemDescriptions.forEach(description => {
      expect(description).toHaveClass('content-section__item-description');
    });
  });

  test('handles empty content array gracefully', () => {
    const propsWithEmptyContent = {
      ...mockProps,
      content: []
    };
    
    render(<ContentSection {...propsWithEmptyContent} />);
    
    // Should still render section title and buttons
    expect(screen.getByText('Test Section Heading')).toBeInTheDocument();
    expect(screen.getByText('Primary Button')).toBeInTheDocument();
    expect(screen.getByText('Secondary Button')).toBeInTheDocument();
  });

  test('renders with proper semantic structure', () => {
    render(<ContentSection {...mockProps} />);
    
    // Check semantic elements
    const section = document.querySelector('section');
    expect(section).toBeInTheDocument();
    
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent('Test Section Heading');
    
    const subheadings = screen.getAllByRole('heading', { level: 3 });
    expect(subheadings).toHaveLength(2);
    
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(2);
  });
});