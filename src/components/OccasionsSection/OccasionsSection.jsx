import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS_LIST } from '../../data/siteData';
import useAutoSlide from '../../hooks/useAutoSlide';
import './OccasionsSection.css';

const OccasionsSection = () => {
  const trackRef = useRef(null);
  useAutoSlide(trackRef, 2000);

  const scrollTrack = (dir) => {
    if (!trackRef.current) return;
    const scrollAmount = trackRef.current.clientWidth * 0.78;
    trackRef.current.scrollBy({ left: dir * scrollAmount, behavior: 'smooth' });
  };

  return (
    <section className="ngo-home-occasions">
      <div className="container">
        {/* Part A: Testimonials */}
        <div className="occasion-block">
          <div className="occasion-header-row">
            <div>
              <span className="section-eyebrow">Testimonials</span>
              <h2 className="section-heading">What They Are Talking About Us</h2>
              <p className="section-lead">
                Voices of donors, volunteers, and community members who inspire our mission every
                day.
              </p>
            </div>
            <div className="occasion-controls">
              <button
                type="button"
                className="carousel-circle-btn"
                onClick={() => scrollTrack(-1)}
                aria-label="Previous testimonials"
              >
                <i className="las la-angle-left" aria-hidden="true"></i>
              </button>
              <button
                type="button"
                className="carousel-circle-btn"
                onClick={() => scrollTrack(1)}
                aria-label="Next testimonials"
              >
                <i className="las la-angle-right" aria-hidden="true"></i>
              </button>
              <Link to="/donate-now" className="btn-outline-green">
                Support Our Work
              </Link>
            </div>
          </div>

          <div className="occasion-carousel-track" ref={trackRef}>
            {TESTIMONIALS_LIST.map((t) => (
              <figure key={t.name} className="occasion-card kb-testi-card">
                <i className="fas fa-quote-left kb-testi-quote" aria-hidden="true"></i>
                <blockquote className="kb-testi-text">{t.quote}</blockquote>
                <figcaption className="kb-testi-person">
                  <img src={t.image} alt={t.name} loading="lazy" />
                  <span>
                    <strong>{t.name}</strong>
                    <em>{t.role}</em>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OccasionsSection;


