import React from 'react';
import FeatureCard from './FeatureCard';
import './FeatureCards.css';

const FeatureCards = ({ sectionTitle, cards }) => {
  return (
    <section className="section feature-cards-section" id="features">
      <div className="container">
        <h2 className="section-title text-section-title" tabIndex="-1">{sectionTitle}</h2>
        <div className="feature-cards-grid">
          {cards.map((card, index) => (
            <FeatureCard
              key={index}
              image={card.image}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;