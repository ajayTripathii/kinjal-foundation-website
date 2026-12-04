import React from 'react';
import { Link } from 'react-router-dom';
import './PageBanner.css';

const PageBanner = ({ eyebrow, title, subtitle, breadcrumb, breadcrumbs }) => {
  const crumbs = breadcrumbs && breadcrumbs.length
    ? breadcrumbs
    : [{ label: 'Home', path: '/' }, { label: breadcrumb || title }];

  return (
    <section className="page-banner-ngo">
      <span className="page-banner-shape shape-a" aria-hidden="true" />
      <span className="page-banner-shape shape-b" aria-hidden="true" />
      <div className="container page-banner-inner">
        {eyebrow && <span className="page-banner-eyebrow">{eyebrow}</span>}
        <h1 className="page-banner-title">{title}</h1>
        {subtitle && <p className="page-banner-subtitle">{subtitle}</p>}
        <nav className="page-breadcrumb" aria-label="Breadcrumb">
          {crumbs.map((c, i) => (
            <React.Fragment key={`${c.label}-${i}`}>
              {i > 0 && <span className="crumb-sep">/</span>}
              {c.path && i < crumbs.length - 1 ? (
                <Link to={c.path}>{c.label}</Link>
              ) : (
                <span className={i === crumbs.length - 1 ? 'crumb-current' : ''}>{c.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>
    </section>
  );
};

export default PageBanner;
