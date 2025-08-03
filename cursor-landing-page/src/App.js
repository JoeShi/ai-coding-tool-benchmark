import React from 'react';
import './App.css';
import heroImage from './assets/hero-image.png';
import card1Image from './assets/card1-image.png';
import card2Image from './assets/card2-image.png';
import card3Image from './assets/card3-image.png';
import sectionImage from './assets/section-image.png';
import feature1Image from './assets/feature1-image.png';
import feature2Image from './assets/feature2-image-5409b3.png';
import avatar1 from './assets/avatar1.png';
import avatar2 from './assets/avatar2.png';
import avatar3 from './assets/avatar3.png';
import facebookIcon from './assets/facebook-icon.svg';
import linkedinIcon from './assets/linkedin-icon.svg';
import youtubeIcon from './assets/youtube-icon.svg';
import instagramIcon from './assets/instagram-icon.svg';

function App() {
  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navigation">
        <div className="nav-container">
          <div className="site-name">Site name</div>
          <div className="nav-items">
            <a href="#" className="nav-link">Page</a>
            <a href="#" className="nav-link">Page</a>
            <a href="#" className="nav-link">Page</a>
            <button className="nav-button">Button</button>
          </div>
        </div>
      </nav>

      {/* Hero Copy Section */}
      <section className="hero-copy">
        <div className="page-title">
          <h1>Landing page title</h1>
          <p className="hero-subtitle">
            Subheading that sets up context, shares more info about the website, 
            or generally gets people psyched to keep scrolling.
          </p>
        </div>
        <button className="hero-button">Button</button>
      </section>

      {/* Hero Image Section */}
      <section className="hero-image">
        <img src={heroImage} alt="Hero" />
      </section>

      {/* Features Section 1 */}
      <section className="features-section">
        <h2 className="section-heading">Section heading</h2>
        <div className="cards-grid">
          <div className="feature-card">
            <div className="card-image">
              <img src={card1Image} alt="Feature 1" />
            </div>
            <div className="card-copy">
              <h3>Subheading</h3>
              <p>Body text for whatever you'd like to add more to the subheading.</p>
            </div>
          </div>
          <div className="feature-card">
            <div className="card-image">
              <img src={card2Image} alt="Feature 2" />
            </div>
            <div className="card-copy">
              <h3>Subheading</h3>
              <p>Body text for whatever you'd like to expand on the main point.</p>
            </div>
          </div>
          <div className="feature-card">
            <div className="card-image">
              <img src={card3Image} alt="Feature 3" />
            </div>
            <div className="card-copy">
              <h3>Subheading</h3>
              <p>Body text for whatever you'd like to share more.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Text Section with Image */}
      <section className="text-with-image">
        <div className="text-content">
          <h2 className="section-heading">Section heading</h2>
          <div className="text-blocks">
            <div className="text-block">
              <h3>Subheading</h3>
              <p>Body text for whatever you'd like to expand on the main point.</p>
            </div>
            <div className="text-block">
              <h3>Subheading</h3>
              <p>Body text for whatever you'd like to say. Add main takeaway points, quotes, anecdotes.</p>
            </div>
            <div className="text-block">
              <h3>Subheading</h3>
              <p>Body text for whatever you'd like to add more to the main point. It provides details, explanations, and context.</p>
            </div>
          </div>
          <div className="buttons-group">
            <button className="primary-button">Button</button>
            <button className="secondary-button">Secondary button</button>
          </div>
        </div>
        <div className="section-image">
          <img src={sectionImage} alt="Section" />
        </div>
      </section>

      {/* Features Section 2 */}
      <section className="features-section-2">
        <h2 className="section-heading">Section heading</h2>
        <div className="feature-cards">
          <div className="feature-card-large">
            <div className="card-image-large">
              <img src={feature1Image} alt="Feature 1" />
            </div>
            <div className="card-copy-large">
              <h3>Subheading</h3>
              <p>Body text for whatever you'd like to add more to the subheading.</p>
            </div>
          </div>
          <div className="feature-card-large">
            <div className="card-image-large">
              <img src={feature2Image} alt="Feature 2" />
            </div>
            <div className="card-copy-large">
              <h3>Subheading</h3>
              <p>Body text for whatever you'd like to expand on the main point.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2 className="section-heading">Section heading</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            <p className="testimonial-text">"A terrific piece of praise"</p>
            <div className="testimonial-author">
              <img src={avatar1} alt="Avatar" className="avatar" />
              <div className="author-info">
                <div className="author-name">Name</div>
                <div className="author-description">Description</div>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <p className="testimonial-text">"A fantastic bit of feedback"</p>
            <div className="testimonial-author">
              <img src={avatar2} alt="Avatar" className="avatar" />
              <div className="author-info">
                <div className="author-name">Name</div>
                <div className="author-description">Description</div>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <p className="testimonial-text">"A genuinely glowing review"</p>
            <div className="testimonial-author">
              <img src={avatar3} alt="Avatar" className="avatar" />
              <div className="author-info">
                <div className="author-name">Name</div>
                <div className="author-description">Description</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="section-heading">Section heading</h2>
          <div className="cta-buttons">
            <button className="primary-button">Button</button>
            <button className="secondary-button-dark">Secondary button</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-left">
            <div className="footer-site-name">Site name</div>
            <div className="social-icons">
              <a href="#" className="social-icon">
                <img src={facebookIcon} alt="Facebook" />
              </a>
              <a href="#" className="social-icon">
                <img src={linkedinIcon} alt="LinkedIn" />
              </a>
              <a href="#" className="social-icon">
                <img src={youtubeIcon} alt="YouTube" />
              </a>
              <a href="#" className="social-icon">
                <img src={instagramIcon} alt="Instagram" />
              </a>
            </div>
          </div>
          <div className="footer-columns">
            <div className="footer-column">
              <div className="footer-topic">Topic</div>
              <a href="#" className="footer-link">Page</a>
              <a href="#" className="footer-link">Page</a>
              <a href="#" className="footer-link">Page</a>
            </div>
            <div className="footer-column">
              <div className="footer-topic">Topic</div>
              <a href="#" className="footer-link">Page</a>
              <a href="#" className="footer-link">Page</a>
              <a href="#" className="footer-link">Page</a>
            </div>
            <div className="footer-column">
              <div className="footer-topic">Topic</div>
              <a href="#" className="footer-link">Page</a>
              <a href="#" className="footer-link">Page</a>
              <a href="#" className="footer-link">Page</a>
            </div>
          </div>
        </div>
        <div className="footer-divider"></div>
      </footer>
    </div>
  );
}

export default App;