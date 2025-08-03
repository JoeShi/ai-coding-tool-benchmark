import React from 'react';
import './Navigation.css';

const Navigation = ({ siteName, navItems, ctaText }) => {
  const handleCtaClick = () => {
    // Provide visual feedback and scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavClick = (e, item) => {
    e.preventDefault();
    const targetId = item.toLowerCase().replace(/\s+/g, '-');
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      targetElement.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
      
      // Update focus for accessibility
      targetElement.focus();
    }
  };

  return (
    <nav className="navigation" role="navigation" aria-label="Main navigation">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="container">
        <div className="navigation__content">
          {/* Site name/logo */}
          <div className="navigation__brand">
            <a 
              href="#home" 
              className="navigation__site-name"
              aria-label={`${siteName} - Go to homepage`}
              onClick={(e) => handleNavClick(e, 'home')}
            >
              {siteName}
            </a>
          </div>
          
          {/* Navigation items and CTA button */}
          <div className="navigation__menu">
            <ul className="navigation__nav-list" role="menubar">
              {navItems.map((item, index) => (
                <li key={index} className="navigation__nav-item" role="none">
                  <a 
                    href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} 
                    className="navigation__nav-link"
                    role="menuitem"
                    aria-label={`Navigate to ${item} section`}
                    onClick={(e) => handleNavClick(e, item)}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
            
            <button 
              className="navigation__cta-button btn btn-primary"
              onClick={handleCtaClick}
              aria-label={`${ctaText} - Contact us`}
            >
              {ctaText}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;