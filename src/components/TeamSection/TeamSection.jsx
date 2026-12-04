import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { TEAM_MEMBERS } from '../../data/siteData';
import useAutoSlide from '../../hooks/useAutoSlide';
import './TeamSection.css';

const TeamSection = () => {
  const trackRef = useRef(null);
  useAutoSlide(trackRef, 2000);
  return (
    <section className="ngo-home-team">
      <div className="container">
        <div className="team-header">
          <span className="section-eyebrow">Our Team</span>
          <h2 className="section-heading">Dedicated Team Behind Kinjal Bharat Foundation</h2>
          <p className="team-lead">
            Meet the passionate leaders and coordinators driving education, healthcare, food
            distribution, and social welfare initiatives across communities.
          </p>
        </div>

        <div className="team-grid team-slider-track" ref={trackRef} aria-label="Our team members">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.name} className="team-card">
              <div className="team-img-wrap">
                <img src={member.image} alt={member.name} loading="lazy" />
              </div>
              <div className="team-card-body">
                <h3 className="team-card-title">{member.name}</h3>
                <p
                  style={{
                    color: '#0f6b53',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.6px',
                    marginBottom: '8px',
                  }}
                >
                  {member.role}
                </p>
                <p className="team-card-desc">{member.bio}</p>
                <Link to="/team" className="btn-green team-apply-btn">
                  Join With Us
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;


