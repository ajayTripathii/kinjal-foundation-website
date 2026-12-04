import React from 'react';
import { Link } from 'react-router-dom';
import { FOCUS_SECTION } from '../../data/siteData';
import './FocusAreas.css';

const FocusAreas = () => {
  return (
    <section className="ngo-home-focus">
      <div className="container">
        <div className="focus-header">
          <span className="section-eyebrow">{FOCUS_SECTION.eyebrow}</span>
          <h2 className="section-heading">{FOCUS_SECTION.title}</h2>
          <p className="focus-lead">{FOCUS_SECTION.subtitle}</p>
          <div className="focus-cert-badges">
            <span className="cert-badge-pill">
              <i className="las la-certificate" aria-hidden="true"></i>
              <span>12A &amp; 80G Certified</span>
            </span>
            <span className="cert-badge-pill">
              <i className="las la-hand-holding-heart" aria-hidden="true"></i>
              <span>100% Transparency</span>
            </span>
            <span className="cert-badge-pill">
              <i className="las la-award" aria-hidden="true"></i>
              <span>15+ Years Of Experience</span>
            </span>
          </div>
        </div>

        <div className="focus-cards-grid">
          {FOCUS_SECTION.cards.map((card) => (
            <Link key={card.title} to={card.path} className="focus-card">
              <div className="focus-card-icon">
                <i className={card.icon} aria-hidden="true"></i>
              </div>
              <h3 className="focus-card-title">{card.title}</h3>
              <span className="focus-card-arrow">
                Explore <i className="las la-arrow-right" aria-hidden="true"></i>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FocusAreas;
