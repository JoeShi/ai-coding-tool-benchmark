import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Hero from './Hero';

// Mock data for testing
const mockHeroData = {
  title: 'Landing page title',
  subtitle: 'Subheading that sets up context, shares more info about the website, or generally gets people psyched to keep scrolling.',
  ctaText: 'Button',
  heroImage: '/images/hero-image.png'
};

describe('Hero Component', () => {
  test('renders hero component with all required elements', () => {
    render(<Hero {...mockHeroData} />);
    
    // Check if title is rendered
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByText(mockHeroData.title)).toBeInTheDocument();
    
    // Check if subtitle is rendered
    expect(screen.getByText(mockHeroData.subtitle)).toBeInTheDocument();
    
    // Check if CTA button is rendered
    expect(screen.getByRole('button', { name: new RegExp(mockHeroData.ctaText, 'i') })).toBeInTheDocument();
    
    // Check if hero image is rendered
    const heroImage = screen.getByAltText('Hero section illustration');
    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute('src', mockHeroData.heroImage);
  });

  test('applies correct CSS classes', () => {
    render(<Hero {...mockHeroData} />);
    
    // Check hero section class
    const heroSection = screen.getByRole('heading', { level: 1 }).closest('section');
    expect(heroSection).toHaveClass('hero');
    
    // Check title classes
    const title = screen.getByRole('heading', { level: 1 });
    expect(title).toHaveClass('hero__title', 'text-hero');
    
    // Check subtitle classes
    const subtitle = screen.getByText(mockHeroData.subtitle);
    expect(subtitle).toHaveClass('hero__subtitle', 'text-body', 'text-secondary');
    
    // Check image classes - LazyImage applies classes to container
    const lazyImageContainer = document.querySelector('.lazy-image');
    expect(lazyImageContainer).toHaveClass('hero__image', 'img-responsive', 'img-rounded');
  });

  test('handles CTA button click', () => {
    const mockOnCtaClick = jest.fn();
    render(<Hero {...mockHeroData} onCtaClick={mockOnCtaClick} />);
    
    const ctaButton = screen.getByRole('button', { name: new RegExp(mockHeroData.ctaText, 'i') });
    fireEvent.click(ctaButton);
    
    expect(mockOnCtaClick).toHaveBeenCalledTimes(1);
  });

  test('renders with missing optional props', () => {
    const minimalProps = {
      title: 'Test Title',
      subtitle: 'Test Subtitle',
      ctaText: 'Test Button',
      heroImage: '/test-image.png'
    };
    
    render(<Hero {...minimalProps} />);
    
    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test Subtitle')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /test button/i })).toBeInTheDocument();
  });

  test('button has primary variant by default', () => {
    render(<Hero {...mockHeroData} />);
    
    const ctaButton = screen.getByRole('button', { name: new RegExp(mockHeroData.ctaText, 'i') });
    expect(ctaButton).toHaveClass('btn', 'btn-primary');
  });

  test('image has proper accessibility attributes', () => {
    render(<Hero {...mockHeroData} />);
    
    const image = screen.getByAltText('Hero section illustration');
    expect(image).toHaveAttribute('alt', 'Hero section illustration');
    expect(image).toHaveAttribute('src', mockHeroData.heroImage);
  });

  test('component structure matches design requirements', () => {
    render(<Hero {...mockHeroData} />);
    
    // Check container structure
    const container = screen.getByRole('heading', { level: 1 }).closest('.container');
    expect(container).toBeInTheDocument();
    
    // Check content structure
    const content = container.querySelector('.hero__content');
    expect(content).toBeInTheDocument();
    
    // Check text section
    const textSection = content.querySelector('.hero__text');
    expect(textSection).toBeInTheDocument();
    
    // Check image container
    const imageContainer = content.querySelector('.hero__image-container');
    expect(imageContainer).toBeInTheDocument();
  });
});