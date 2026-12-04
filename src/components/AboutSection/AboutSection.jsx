import React from 'react';
import { Link } from 'react-router-dom';
import { ABOUT_SECTION } from '../../data/siteData';
import './AboutSection.css';

const AboutSection = () => {
  return (
    <section className="ngo-home-about">
      <div className="container">
        <div className="about-split-grid">
          <div className="about-image-col">
            <div className="about-image-frame">
              <img
                src={ABOUT_SECTION.image}
                alt="About Kinjal Bharat Foundation"
                className="about-main-img"
              />
              <div className="about-floating-highlight">
                <i className="las la-heart" aria-hidden="true"></i>
                <span>15+ Years Of Experience</span>
              </div>
            </div>
          </div>

          <div className="about-text-col">
            <span className="section-eyebrow">{ABOUT_SECTION.eyebrow}</span>
            <h2 className="section-heading">{ABOUT_SECTION.title}</h2>
            {ABOUT_SECTION.paragraphs.map((p, idx) => (
              <p key={idx} className="about-body-text">
                {p}
              </p>
            ))}

            <div className="about-focus-pills">
              {ABOUT_SECTION.badges.map((pill) => (
                <span key={pill} className="about-pill">
                  <i className="las la-check-circle" aria-hidden="true"></i>
                  {pill}
                </span>
              ))}
            </div>

            <Link to={ABOUT_SECTION.ctaPath} className="btn-green">
              <span>{ABOUT_SECTION.ctaLabel}</span>
              <i className="las la-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
