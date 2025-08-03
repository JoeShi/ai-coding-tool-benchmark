import React from 'react';
import { useImageOptimization } from '../../hooks/useImageOptimization';
import './LandingPage.css';

// Import components (will be created in subsequent tasks)
import Navigation from '../Navigation';
import Hero from '../Hero';
import FeatureCards from '../FeatureCards';
import ContentSection from '../ContentSection';
import ContentCards from '../ContentCards';
import Testimonials from '../Testimonials';
import Footer from '../Footer';

const LandingPage = () => {
  // Initialize image optimization
  const { webpSupported, isInitialized } = useImageOptimization();

  // Page data structure based on design requirements
  const pageData = {
    navigation: {
      siteName: "Site name",
      navItems: ["Page", "Page", "Page"],
      ctaText: "Button"
    },
    hero: {
      title: "Landing page title",
      subtitle: "Subheading that sets up context, shares more info about the website, or generally gets people psyched to keep scrolling.",
      ctaText: "Button",
      heroImage: "/images/hero-image.png"
    },
    features: {
      sectionTitle: "Section heading",
      cards: [
        {
          image: "/images/feature-card-1.png",
          title: "Subheading",
          description: "Body text for whatever you'd like to add more to the subheading."
        },
        {
          image: "/images/feature-card-2.png",
          title: "Subheading",
          description: "Body text for whatever you'd like to expand on the main point."
        },
        {
          image: "/images/feature-card-3.png",
          title: "Subheading",
          description: "Body text for whatever you'd like to share more."
        }
      ]
    },
    content: {
      sectionTitle: "Section heading",
      content: [
        {
          title: "Subheading",
          description: "Body text for whatever you'd like to expand on the main point."
        },
        {
          title: "Subheading",
          description: "Body text for whatever you'd like to say. Add main takeaway points, quotes, anecdotes."
        },
        {
          title: "Subheading",
          description: "Body text for whatever you'd like to add more to the main point. It provides details, explanations, and context."
        }
      ],
      sideImage: "/images/side-image.png",
      ctaButtons: {
        primary: "Button",
        secondary: "Secondary button"
      }
    },
    contentCards: {
      sectionTitle: "Section heading",
      cards: [
        {
          image: "/images/content-card-1.png",
          title: "Subheading",
          description: "Body text for whatever you'd like to add more to the subheading."
        },
        {
          image: "/images/content-card-2-5409b3.png",
          title: "Subheading",
          description: "Body text for whatever you'd like to expand on the main point."
        }
      ]
    },
    testimonials: {
      sectionTitle: "Section heading",
      testimonials: [
        {
          quote: "A terrific piece of praise",
          avatar: "/images/avatar-1.png",
          name: "Name",
          description: "Description"
        },
        {
          quote: "A fantastic bit of feedback",
          avatar: "/images/avatar-2.png",
          name: "Name",
          description: "Description"
        },
        {
          quote: "A genuinely glowing review",
          avatar: "/images/avatar-3.png",
          name: "Name",
          description: "Description"
        }
      ]
    },
    footer: {
      siteName: "Site name",
      linkGroups: [
        {
          topic: "Topic",
          pages: ["Page", "Page", "Page", "Page"]
        },
        {
          topic: "Topic",
          pages: ["Page", "Page", "Page"]
        },
        {
          topic: "Topic",
          pages: ["Page", "Page", "Page", "Page", "Page"]
        }
      ],
      socialIcons: [
        "/images/facebook-icon.svg",
        "/images/instagram-icon.svg",
        "/images/linkedin-icon.svg",
        "/images/youtube-icon.svg"
      ],
      ctaSection: {
        title: "Section heading",
        buttons: {
          primary: "Button",
          secondary: "Secondary button"
        }
      }
    }
  };

  return (
    <div className="landing-page">
      <Navigation {...pageData.navigation} />
      <Hero {...pageData.hero} />
      <FeatureCards {...pageData.features} />
      <ContentSection {...pageData.content} />
      <ContentCards {...pageData.contentCards} />
      <Testimonials {...pageData.testimonials} />
      <Footer {...pageData.footer} />
    </div>
  );
};

export default LandingPage;