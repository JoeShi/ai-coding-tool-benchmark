import React from 'react';
import ContentCard from './ContentCard';
import './ContentCards.css';

const ContentCards = ({ sectionTitle, cards }) => {
  return (
    <section className="section content-cards-section" id="content-cards">
      <div className="container">
        <h2 className="section-title text-section-title" tabIndex="-1">{sectionTitle}</h2>
        <div className="content-cards-grid">
          {cards.map((card, index) => (
            <ContentCard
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

export default ContentCards;