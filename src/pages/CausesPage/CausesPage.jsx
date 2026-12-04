import React from 'react';
import { Link, useParams } from 'react-router-dom';
import PageBanner from '../../components/PageBanner/PageBanner';
import AnimatedProgress from '../../components/AnimatedProgress/AnimatedProgress';
import { APPEALS_LIST } from '../../data/siteData';
import './CausesPage.css';

const CausesPage = () => {
  const { slug } = useParams();
  const activeCause = slug ? APPEALS_LIST.find((c) => c.slug === slug) : null;

  return (
    <main className="causes-page">
      <PageBanner
        title={activeCause ? activeCause.title : 'Our Causes'}
        subtitle={
          activeCause
            ? activeCause.summary
            : 'Support Kinjal Bharat Foundation – Together We Can Build A Better Future For Everyone'
        }
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Causes', path: '/cause' },
          ...(activeCause ? [{ label: activeCause.category }] : []),
        ]}
      />

      <section className="causes-section">
        <div className="container">
          {activeCause && (
            <div className="cause-featured-banner" style={{ marginBottom: '36px' }}>
              <img src={activeCause.image} alt={activeCause.title} />
              <div className="cause-featured-body">
                <span className="section-eyebrow">{activeCause.category}</span>
                <h2>{activeCause.title}</h2>
                <p>{activeCause.summary}</p>
                <div style={{ margin: '16px 0' }}>
                  <AnimatedProgress percent={activeCause.percent} raised={activeCause.raised} goal={activeCause.goal} />
                </div>
                <Link to="/donate-now" className="btn-orange">
                  Donate Now
                </Link>
              </div>
            </div>
          )}

          <div className="appeals-grid">
            {APPEALS_LIST.map((item) => (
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
    </main>
  );
};

export default CausesPage;
