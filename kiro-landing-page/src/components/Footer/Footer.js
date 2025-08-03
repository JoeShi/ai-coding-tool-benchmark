import React from 'react';
import Button from '../common/Button';
import SocialIcons from '../common/SocialIcons';
import './Footer.css';

const Footer = ({ 
  siteName, 
  linkGroups = [], 
  socialIcons = [], 
  ctaSection 
}) => {
  const handlePrimaryCtaClick = () => {
    console.log('Footer Primary CTA clicked');
    const event = new CustomEvent('footerCtaClick', { 
      detail: { type: 'primary', button: ctaSection.buttons.primary } 
    });
    window.dispatchEvent(event);
  };

  const handleSecondaryCtaClick = () => {
    console.log('Footer Secondary CTA clicked');
    const event = new CustomEvent('footerCtaClick', { 
      detail: { type: 'secondary', button: ctaSection.buttons.secondary } 
    });
    window.dispatchEvent(event);
  };

  const handleFooterLinkClick = (e, page) => {
    e.preventDefault();
    const targetId = page.toLowerCase().replace(/\s+/g, '-');
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      targetElement.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
      targetElement.focus();
    }
  };

  return (
    <footer className="footer" id="contact">
      <div className="container">
        {/* CTA Section */}
        {ctaSection && (
          <div className="footer__cta-section">
            <h2 className="footer__cta-title text-section-title" tabIndex="-1">
              {ctaSection.title}
            </h2>
            <div className="footer__cta-buttons">
              <Button 
                variant="primary" 
                className="footer__cta-button"
                onClick={handlePrimaryCtaClick}
                aria-label={`${ctaSection.buttons.primary} - Start your journey with us`}
              >
                {ctaSection.buttons.primary}
              </Button>
              <Button 
                variant="secondary-dark" 
                className="footer__cta-button"
                onClick={handleSecondaryCtaClick}
                aria-label={`${ctaSection.buttons.secondary} - Get more information`}
              >
                {ctaSection.buttons.secondary}
              </Button>
            </div>
          </div>
        )}

        {/* Separator */}
        <div className="footer__separator"></div>

        {/* Footer Content */}
        <div className="footer__content">
          {/* Site Name */}
          <div className="footer__brand">
            <h3 className="footer__site-name">{siteName}</h3>
          </div>

          {/* Link Groups */}
          <div className="footer__links">
            {linkGroups.map((group, index) => (
              <div key={index} className="footer__link-group">
                <h4 className="footer__link-group-title">{group.topic}</h4>
                <ul className="footer__link-list" role="list">
                  {group.pages.map((page, pageIndex) => (
                    <li key={pageIndex} className="footer__link-item">
                      <a 
                        href={`#${page.toLowerCase().replace(/\s+/g, '-')}`}
                        className="footer__link"
                        aria-label={`Navigate to ${page} page`}
                        onClick={(e) => handleFooterLinkClick(e, page)}
                      >
                        {page}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social Icons */}
          <div className="footer__social">
            <SocialIcons icons={socialIcons} />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;