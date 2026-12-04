import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { HERO_SLIDES } from '../../data/siteData';
import './HeroCarousel.css';

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [paused, nextSlide]);

  const slide = HERO_SLIDES[current];

  return (
    <section
      className="hero-home-ngo"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured Initiatives"
    >
      <div className="hero-split-grid">
        {/* Left 8-col Image Panel */}
        <div className="hero-media-panel">
          <img
            src={slide.image}
            alt={slide.badge}
            className="hero-slide-img"
            key={slide.id}
          />
          <div className="hero-controls">
            <button type="button" className="hero-ctrl-btn" onClick={prevSlide} aria-label="Previous slide">
              <img src="/assets/img/left-arrow.svg" alt="" aria-hidden="true" />
            </button>
            <div className="hero-thumbs" role="tablist" aria-label="Slide selector">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === current}
                  aria-label={`Go to slide ${idx + 1}: ${s.badge}`}
                  className={`hero-thumb ${idx === current ? 'active' : ''} ${paused ? 'is-paused' : ''}`}
                  onClick={() => setCurrent(idx)}
                >
                  <img src={s.image} alt="" aria-hidden="true" />
                  <span className="hero-thumb-bar" />
                </button>
              ))}
            </div>
            <button type="button" className="hero-ctrl-btn" onClick={nextSlide} aria-label="Next slide">
              <img src="/assets/img/right-arrow.svg" alt="" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right 4-col Forest Green Content Panel */}
        <div className="hero-content-panel">
          <div className="hero-content-inner" key={`content-${slide.id}`}>
            <span className="hero-pill-badge">{slide.badge}</span>
            <h1 className="hero-headline">{slide.headline}</h1>
            <Link to={slide.path} className="btn-orange hero-cta-btn">
              <span>{slide.ctaLabel}</span>
              <i className="las la-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
