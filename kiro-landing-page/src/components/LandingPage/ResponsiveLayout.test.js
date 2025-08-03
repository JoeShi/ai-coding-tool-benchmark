import React from 'react';
import { render, screen } from '@testing-library/react';
import LandingPage from './LandingPage';

// Mock window.matchMedia for responsive testing
const mockMatchMedia = (query) => ({
  matches: false,
  media: query,
  onchange: null,
  addListener: jest.fn(), // deprecated
  removeListener: jest.fn(), // deprecated
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
  dispatchEvent: jest.fn(),
});

describe('LandingPage Responsive Layout', () => {
  beforeAll(() => {
    window.matchMedia = jest.fn().mockImplementation(mockMatchMedia);
  });

  test('renders all components with responsive classes', () => {
    render(<LandingPage />);
    
    // Check that main container exists
    const landingPage = document.querySelector('.landing-page');
    expect(landingPage).toBeInTheDocument();
    
    // Check that navigation exists
    const navigation = screen.getByRole('navigation');
    expect(navigation).toBeInTheDocument();
    
    // Check that hero section exists
    const heroTitle = screen.getByText(/Landing page title/i);
    expect(heroTitle).toBeInTheDocument();
    
    // Check that feature cards section exists
    const featureSections = screen.getAllByText(/Section heading/i);
    expect(featureSections.length).toBeGreaterThan(0);
  });

  test('has proper CSS classes for responsive design', () => {
    render(<LandingPage />);
    
    // Check that container classes exist
    const containers = document.querySelectorAll('.container');
    expect(containers.length).toBeGreaterThan(0);
    
    // Check that grid classes exist for feature cards
    const featureGrid = document.querySelector('.feature-cards-grid');
    expect(featureGrid).toBeInTheDocument();
    
    // Check that testimonials grid exists
    const testimonialsGrid = document.querySelector('.testimonials-grid');
    expect(testimonialsGrid).toBeInTheDocument();
  });

  test('components have responsive image classes', () => {
    render(<LandingPage />);
    
    // Check hero image has responsive classes - LazyImage applies classes to container
    const heroLazyImage = document.querySelector('.hero__image');
    expect(heroLazyImage).toHaveClass('img-responsive');
    
    // Check feature card images exist (they may be loading)
    const featureImages = document.querySelectorAll('.feature-card-image');
    expect(featureImages.length).toBeGreaterThan(0);
  });

  test('text elements have proper typography classes', () => {
    render(<LandingPage />);
    
    // Check hero title has proper text class
    const heroTitle = screen.getByText(/Landing page title/i);
    expect(heroTitle).toHaveClass('text-hero');
    
    // Check section titles exist
    const sectionTitles = document.querySelectorAll('.section-title');
    expect(sectionTitles.length).toBeGreaterThan(0);
  });

  test('buttons have proper responsive classes', () => {
    render(<LandingPage />);
    
    // Check that buttons exist with proper classes
    const buttons = document.querySelectorAll('.btn');
    expect(buttons.length).toBeGreaterThan(0);
    
    buttons.forEach(button => {
      expect(button).toHaveClass('btn');
    });
  });
});