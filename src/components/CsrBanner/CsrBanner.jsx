import React from 'react';
import { Link } from 'react-router-dom';
import { CSR_BANNER } from '../../data/siteData';
import './CsrBanner.css';

const CsrBanner = () => {
  return (
    <section
      className="ngo-home-csr-cta"
      style={{ backgroundImage: `url(${CSR_BANNER.image})` }}
    >
      <div className="csr-overlay" />
      <div className="container csr-inner">
        <span className="csr-eyebrow">{CSR_BANNER.eyebrow}</span>
        <h2 className="csr-heading">{CSR_BANNER.title}</h2>
        <p className="csr-lead">{CSR_BANNER.subtitle}</p>

        <div className="csr-highlights">
          {CSR_BANNER.points.map((item) => (
            <span key={item} className="csr-highlight-chip">
              <i className="las la-check" aria-hidden="true"></i>
              {item}
            </span>
          ))}
        </div>

        <div className="csr-actions">
          <Link to={CSR_BANNER.ctaPath} className="btn-orange">
            {CSR_BANNER.ctaLabel}
          </Link>
          <Link to="/donate-now" className="csr-btn-outline">
            Donate Now
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CsrBanner;
