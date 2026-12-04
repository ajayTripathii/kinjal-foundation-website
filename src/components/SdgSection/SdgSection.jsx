import React from 'react';
import { SDG_SECTION } from '../../data/siteData';
import './SdgSection.css';

const SdgSection = () => {
  return (
    <section className="sdg-section">
      <div className="container">
        <div className="sdg-card">
          <div className="sdg-header">
            <h5 className="sdg-subheading">{SDG_SECTION.eyebrow}</h5>
            <h2 className="sdg-heading">{SDG_SECTION.title}</h2>
            <p className="section-lead" style={{ margin: '10px auto 0', textAlign: 'center' }}>
              {SDG_SECTION.description}
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '16px',
              marginTop: '24px',
            }}
          >
            {SDG_SECTION.goals.map((goal) => (
              <div
                key={goal.num}
                style={{
                  background: '#ffffff',
                  border: '1px solid #dceee4',
                  borderRadius: '14px',
                  padding: '20px',
                  borderTop: `4px solid ${goal.color}`,
                  boxShadow: '0 4px 14px rgba(15, 107, 83, 0.06)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '10px',
                  }}
                >
                  <span
                    style={{
                      fontWeight: 800,
                      fontSize: '0.85rem',
                      color: goal.color,
                      letterSpacing: '1px',
                    }}
                  >
                    GOAL {goal.num}
                  </span>
                  <i
                    className={goal.icon}
                    style={{ fontSize: '1.5rem', color: goal.color }}
                    aria-hidden="true"
                  ></i>
                </div>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 700, marginBottom: '8px', color: '#1e302b' }}>
                  {goal.title}
                </h3>
                <p style={{ fontSize: '0.86rem', color: '#52665b', lineHeight: 1.55 }}>{goal.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SdgSection;


