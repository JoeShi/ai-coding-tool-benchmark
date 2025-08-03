import { render, screen } from '@testing-library/react';
import LandingPage from './LandingPage';

// Mock all child components to focus on integration testing
jest.mock('../Navigation', () => {
  return function Navigation(props) {
    return <div data-testid="navigation" data-props={JSON.stringify(props)}>Navigation Component</div>;
  };
});

jest.mock('../Hero', () => {
  return function Hero(props) {
    return <div data-testid="hero" data-props={JSON.stringify(props)}>Hero Component</div>;
  };
});

jest.mock('../FeatureCards', () => {
  return function FeatureCards(props) {
    return <div data-testid="feature-cards" data-props={JSON.stringify(props)}>FeatureCards Component</div>;
  };
});

jest.mock('../ContentSection', () => {
  return function ContentSection(props) {
    return <div data-testid="content-section" data-props={JSON.stringify(props)}>ContentSection Component</div>;
  };
});

jest.mock('../Testimonials', () => {
  return function Testimonials(props) {
    return <div data-testid="testimonials" data-props={JSON.stringify(props)}>Testimonials Component</div>;
  };
});

jest.mock('../Footer', () => {
  return function Footer(props) {
    return <div data-testid="footer" data-props={JSON.stringify(props)}>Footer Component</div>;
  };
});

describe('LandingPage Component', () => {
  test('renders main landing page container', () => {
    const { container } = render(<LandingPage />);
    const landingPageDiv = container.querySelector('.landing-page');
    expect(landingPageDiv).toBeInTheDocument();
  });

  test('renders all child components in correct order', () => {
    render(<LandingPage />);
    
    // Check that all components are rendered
    expect(screen.getByTestId('navigation')).toBeInTheDocument();
    expect(screen.getByTestId('hero')).toBeInTheDocument();
    expect(screen.getByTestId('feature-cards')).toBeInTheDocument();
    expect(screen.getByTestId('content-section')).toBeInTheDocument();
    expect(screen.getByTestId('testimonials')).toBeInTheDocument();
    expect(screen.getByTestId('footer')).toBeInTheDocument();
  });

  test('passes correct props to Navigation component', () => {
    render(<LandingPage />);
    const navigationElement = screen.getByTestId('navigation');
    const props = JSON.parse(navigationElement.getAttribute('data-props'));
    
    expect(props.siteName).toBe('Site name');
    expect(props.navItems).toEqual(['Page', 'Page', 'Page']);
    expect(props.ctaText).toBe('Button');
  });

  test('passes correct props to Hero component', () => {
    render(<LandingPage />);
    const heroElement = screen.getByTestId('hero');
    const props = JSON.parse(heroElement.getAttribute('data-props'));
    
    expect(props.title).toBe('Landing page title');
    expect(props.subtitle).toContain('Subheading that sets up context');
    expect(props.ctaText).toBe('Button');
    expect(props.heroImage).toBe('/images/hero-image.png');
  });

  test('passes correct props to FeatureCards component', () => {
    render(<LandingPage />);
    const featureCardsElement = screen.getByTestId('feature-cards');
    const props = JSON.parse(featureCardsElement.getAttribute('data-props'));
    
    expect(props.sectionTitle).toBe('Section heading');
    expect(props.cards).toHaveLength(3);
    expect(props.cards[0].image).toBe('/images/feature-card-1.png');
    expect(props.cards[0].title).toBe('Subheading');
  });

  test('passes correct props to ContentSection component', () => {
    render(<LandingPage />);
    const contentSectionElement = screen.getByTestId('content-section');
    const props = JSON.parse(contentSectionElement.getAttribute('data-props'));
    
    expect(props.sectionTitle).toBe('Section heading');
    expect(props.content).toHaveLength(2);
    expect(props.sideImage).toBe('/images/side-image.png');
    expect(props.ctaButtons.primary).toBe('Button');
    expect(props.ctaButtons.secondary).toBe('Button');
  });

  test('passes correct props to Testimonials component', () => {
    render(<LandingPage />);
    const testimonialsElement = screen.getByTestId('testimonials');
    const props = JSON.parse(testimonialsElement.getAttribute('data-props'));
    
    expect(props.sectionTitle).toBe('Section heading');
    expect(props.testimonials).toHaveLength(3);
    expect(props.testimonials[0].quote).toContain('Quote from a customer');
    expect(props.testimonials[0].avatar).toBe('/images/avatar-1.png');
  });

  test('passes correct props to Footer component', () => {
    render(<LandingPage />);
    const footerElement = screen.getByTestId('footer');
    const props = JSON.parse(footerElement.getAttribute('data-props'));
    
    expect(props.siteName).toBe('Site name');
    expect(props.linkGroups).toHaveLength(3);
    expect(props.socialIcons).toHaveLength(4);
    expect(props.ctaSection.title).toBe('Section heading');
  });

  test('components are rendered in correct DOM order', () => {
    const { container } = render(<LandingPage />);
    const landingPage = container.querySelector('.landing-page');
    const children = Array.from(landingPage.children);
    
    expect(children[0]).toHaveAttribute('data-testid', 'navigation');
    expect(children[1]).toHaveAttribute('data-testid', 'hero');
    expect(children[2]).toHaveAttribute('data-testid', 'feature-cards');
    expect(children[3]).toHaveAttribute('data-testid', 'content-section');
    expect(children[4]).toHaveAttribute('data-testid', 'testimonials');
    expect(children[5]).toHaveAttribute('data-testid', 'footer');
  });

  test('landing page has proper structure for responsive layout', () => {
    const { container } = render(<LandingPage />);
    const landingPageDiv = container.querySelector('.landing-page');
    
    expect(landingPageDiv).toHaveClass('landing-page');
    expect(landingPageDiv.children).toHaveLength(6);
  });
});