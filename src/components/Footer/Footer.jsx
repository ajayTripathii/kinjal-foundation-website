import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_INFO, FOOTER_LINKS } from '../../data/siteData';
import './Footer.css';

const LinkColumn = ({ title, items }) => (
  <div className="kb-footer-col">
    <h4 className="kb-footer-title">{title}</h4>
    <ul className="kb-footer-links">
      {items.map((item) => (
        <li key={item.label}>
          <Link to={item.path}>{item.label}</Link>
        </li>
      ))}
    </ul>
  </div>
);

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className="kb-footer">
      {/* Contact info strip */}
      <div className="container">
        <div className="kb-footer-info">
          <div className="kb-info-item">
            <span className="kb-info-icon"><i className="fas fa-map-marker-alt" aria-hidden="true" /></span>
            <div>
              <span className="kb-info-label">Address</span>
              <h5>{SITE_INFO.headOffice}</h5>
            </div>
          </div>
          <div className="kb-info-item">
            <span className="kb-info-icon"><i className="fas fa-envelope" aria-hidden="true" /></span>
            <div>
              <span className="kb-info-label">Send Email</span>
              <h5><a href={SITE_INFO.emailHref}>{SITE_INFO.email}</a></h5>
            </div>
          </div>
          <div className="kb-info-item">
            <span className="kb-info-icon"><i className="fas fa-phone-alt" aria-hidden="true" /></span>
            <div>
              <span className="kb-info-label">Call Emergency</span>
              <h5><a href={SITE_INFO.phoneHref}>{SITE_INFO.phone}</a></h5>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="kb-footer-main">
        <img className="kb-footer-vector" src="/assets/img/footer-vector-img.png" alt="" aria-hidden="true" />
        <div className="container">
          <div className="kb-footer-grid">
            <div className="kb-footer-col kb-footer-brand">
              <Link to="/" className="kb-footer-logo" aria-label="Kinjal Bharat Foundation">
                <img src={SITE_INFO.logoUrl} alt="Kinjal Bharat Foundation" width="910" height="388" />
              </Link>
              <p>
                Kinjal Bharat Foundation is committed to uplifting underprivileged communities through
                education, healthcare, and social welfare initiatives, creating opportunities, spreading
                hope, and building a better, brighter, and more inclusive future for all.
              </p>
              <div className="kb-footer-social">
                {SITE_INFO.socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    title={s.name}
                  >
                    <i className={s.icon} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <LinkColumn title="Quick Links" items={FOOTER_LINKS.quickLinks} />
            <LinkColumn title="Our Projects" items={FOOTER_LINKS.ourProjects} />
            <LinkColumn title="Support Us" items={FOOTER_LINKS.supportUs} />

            <div className="kb-footer-col kb-footer-contact">
              <h4 className="kb-footer-title">Contact Us</h4>
              <ul className="kb-footer-links kb-footer-plain">
                <li><a href={SITE_INFO.secondaryEmailHref}><i className="fas fa-envelope" aria-hidden="true" /> {SITE_INFO.secondaryEmail}</a></li>
                <li><a href={SITE_INFO.phoneHref}><i className="fas fa-phone-alt" aria-hidden="true" /> {SITE_INFO.phone}</a></li>
              </ul>
              <div className="kb-footer-badges">
                <span><i className="fas fa-check-circle" aria-hidden="true" /> NGO Certified</span>
                <span><i className="fas fa-check-circle" aria-hidden="true" /> 80G Approved</span>
              </div>
              <div className="kb-footer-map">
                <iframe
                  title="Kinjal Bharat Foundation location"
                  src={SITE_INFO.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="kb-footer-bottom">
        <div className="container">
          <p>
            All Rights Copyright © 2026 Reserved By{' '}
            <Link to="/">Kinjal Bharat Foundation</Link>
            {' '}| Design &amp; Developed By Team{' '}
            <a href="https://axsemsoftwares.com/" target="_blank" rel="noopener noreferrer">Axsem Softwares</a>
          </p>
        </div>
      </div>

      <button
        type="button"
        className={`kb-to-top ${showTop ? 'show' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <i className="fas fa-chevron-up" aria-hidden="true" />
      </button>
    </footer>
  );
}
