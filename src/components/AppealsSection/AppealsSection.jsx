import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import AnimatedProgress from '../AnimatedProgress/AnimatedProgress';
import { APPEALS_LIST } from '../../data/siteData';
import useAutoSlide from '../../hooks/useAutoSlide';
import './AppealsSection.css';

const AppealsSection = () => {
  const trackRef = useRef(null);
  useAutoSlide(trackRef, 2000);

  return (
    <section className="ngo-home-appeals">
      <div className="container">
        <div className="appeals-header-row">
          <div>
            <h2 className="section-heading">
              Support Kinjal Bharat Foundation – Together We Can Build A Better Future For Everyone
            </h2>
            <p className="section-lead">
              Stand up for what matters! Pick a cause close to your heart and donate now. Every
              contribution helps provide education, food, healthcare, and dignity.
            </p>
            <div className="appeals-chips">
              <span className="appeal-chip">
                <i className="las la-shield-alt" aria-hidden="true"></i> 100% Transparency
              </span>
              <span className="appeal-chip">
                <i className="las la-receipt" aria-hidden="true"></i> 80G Tax Exemption
              </span>
              <span className="appeal-chip">
                <i className="las la-chart-line" aria-hidden="true"></i> Verified Causes
              </span>
            </div>
          </div>
          <Link to="/cause" className="btn-green">
            Find all causes
          </Link>
        </div>

        <div className="appeals-grid appeals-slider-track" ref={trackRef}>
          {APPEALS_LIST.slice(0, 6).map((item) => (
            <article key={item.slug} className="appeal-card">
              <Link to={item.path} className="appeal-img-wrap">
                <img src={item.image} alt={item.title} loading="lazy" />
                <span className="appeal-tax-badge">{item.category}</span>
              </Link>

              <div className="appeal-body">
                <h3 className="appeal-title">
                  <Link to={item.path}>{item.title}</Link>
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#52665b', lineHeight: 1.55, marginBottom: '12px' }}>
                  {item.summary}
                </p>

                <AnimatedProgress percent={item.percent} raised={item.raised} goal={item.goal} />

                <Link to="/donate-now" className="btn-orange appeal-support-btn">
                  Donate Now
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppealsSection;
