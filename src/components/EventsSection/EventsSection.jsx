import React from 'react';
import { Link } from 'react-router-dom';
import { EVENTS_LIST } from '../../data/siteData';
import './EventsSection.css';

const EventsSection = () => {
  return (
    <section className="ngo-home-events">
      <div className="container">
        <div className="events-header-row">
          <div>
            <span className="section-eyebrow">Upcoming &amp; Completed Events</span>
            <h2 className="section-heading">
              Information Of Event Schedule &amp; Community Drives
            </h2>
            <p className="section-lead">
              Join our awareness camps, health checkup drives, food distribution initiatives, and
              women empowerment workshops across India.
            </p>
            <div className="events-chips">
              <span>
                <i className="las la-calendar" aria-hidden="true"></i> Dates &amp; timings
              </span>
              <span>
                <i className="las la-map-marker" aria-hidden="true"></i> Venues &amp; locations
              </span>
              <span>
                <i className="las la-users" aria-hidden="true"></i> Community gatherings
              </span>
            </div>
          </div>
          <Link to="/upcoming-events" className="btn-green">
            Explore More
          </Link>
        </div>

        <div className="events-grid">
          {EVENTS_LIST.map((ev) => (
            <article key={ev.slug} className="event-card">
              <Link to={`/event-details/${ev.slug}`} className="event-img-wrap">
                <img src={ev.image} alt={ev.title} loading="lazy" />
                <span className="event-date-pill">{ev.date}</span>
              </Link>
              <div className="event-card-body">
                <h3 className="event-card-title">
                  <Link to={`/event-details/${ev.slug}`}>{ev.title}</Link>
                </h3>
                <div className="event-meta-list">
                  <span>
                    <i className="las la-map-marker" aria-hidden="true"></i> {ev.location}
                  </span>
                </div>
                <p style={{ fontSize: '0.86rem', color: '#52665b', lineHeight: 1.5, marginBottom: '10px' }}>
                  {ev.description}
                </p>
                <Link to={`/event-details/${ev.slug}`} className="event-more-link">
                  Event Details <i className="las la-arrow-right" aria-hidden="true"></i>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
