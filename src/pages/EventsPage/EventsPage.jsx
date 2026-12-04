import React from 'react';
import { Link, useParams } from 'react-router-dom';
import PageBanner from '../../components/PageBanner/PageBanner';
import { EVENTS_LIST } from '../../data/siteData';
import './EventsPage.css';

const completedText = [
  'Successfully conducted an education awareness drive that helped enroll many underprivileged children into schools and promoted the importance of learning.',
  'Organized a free medical camp providing health checkups, medicines, and awareness sessions on hygiene and healthy living for local communities.',
  'Distributed food packets and essential supplies to hundreds of needy and homeless families, ensuring support during difficult times.',
  'Conducted a successful workshop focusing on skill development, awareness, and self-reliance to empower women towards financial independence.',
];

const EventCard = ({ item, text, completed }) => (
  <article className="ev-card">
    <Link to={`/event-details/${item.slug}`} className="ev-card-img">
      <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
      <span className="ev-date"><i className="las la-calendar" aria-hidden="true" /> {item.date}</span>
      {completed && <span className="ev-done">Completed</span>}
    </Link>
    <div className="ev-card-body">
      <h3><Link to={`/event-details/${item.slug}`}>{item.title}</Link></h3>
      <p>{text}</p>
      <div className="ev-venue">
        <span className="ev-venue-icon"><i className="las la-map-marker" aria-hidden="true" /></span>
        <div><b>Venue</b><span>{item.location}</span></div>
      </div>
      <Link to={`/event-details/${item.slug}`} className="ev-btn">
        {completed ? 'View Details' : 'Event Details'} <i className="las la-arrow-right" aria-hidden="true" />
      </Link>
    </div>
  </article>
);

export default function EventsPage({ mode = 'upcoming' }) {
  const { slug } = useParams();
  const completed = mode === 'completed';
  const events = EVENTS_LIST;
  const ev = mode === 'details' || slug ? events.find((x) => x.slug === slug) || events[0] : null;
  const others = ev ? events.filter((x) => x.slug !== ev.slug).slice(0, 3) : [];

  const bannerTitle = ev ? ev.title : completed ? 'Completed Events' : 'Upcoming Events';
  const crumbs = ev
    ? [{ label: 'Home', path: '/' }, { label: 'Events', path: '/upcoming-events' }, { label: ev.title }]
    : [{ label: 'Home', path: '/' }, { label: 'Event' }, { label: completed ? 'Complete Events' : 'Upcoming Events' }];

  return (
    <main className="events-page">
      <PageBanner
        title={bannerTitle}
        subtitle={ev ? `${ev.date} · ${ev.location}` : completed ? 'Highlights of Our Successful Events & Initiatives' : 'Charitics Information Of Event Schedule'}
        breadcrumbs={crumbs}
      />

      {ev ? (
        <>
          <section className="ev-section">
            <div className="container">
              <article className="ev-detail">
                <div className="ev-detail-img">
                  <img src={ev.image} alt={ev.title} decoding="async" />
                  <span className="ev-date"><i className="las la-calendar" aria-hidden="true" /> {ev.date}</span>
                </div>
                <div className="ev-detail-info">
                  <span className="ev-eyebrow">{ev.status === 'completed' ? 'Completed Event' : 'Upcoming Event'}</span>
                  <h2>{ev.title}</h2>
                  <p>{ev.description}</p>
                  <ul className="ev-meta">
                    <li><i className="las la-calendar" aria-hidden="true" /><div><b>Date</b><span>{ev.date}</span></div></li>
                    <li><i className="las la-map-marker" aria-hidden="true" /><div><b>Venue</b><span>{ev.location}</span></div></li>
                  </ul>
                  <div className="ev-actions">
                    <Link className="ev-btn ev-btn-solid" to="/contact">Get in Touch <i className="las la-arrow-right" aria-hidden="true" /></Link>
                    <Link className="ev-btn" to="/upcoming-events">All Events</Link>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {others.length > 0 && (
            <section className="ev-section ev-section-alt">
              <div className="container">
                <div className="ev-head">
                  <div>
                    <span className="ev-eyebrow">More Events</span>
                    <h2 className="ev-heading">You May Also Like</h2>
                  </div>
                </div>
                <div className="ev-grid ev-grid-3">
                  {others.map((item) => (
                    <EventCard key={item.slug} item={item} text={item.description} completed={item.status === 'completed'} />
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      ) : (
        <section className="ev-section">
          <img className="ev-deco ev-deco-1" src="/assets/img/events-vector-1.png" alt="" aria-hidden="true" />
          <img className="ev-deco ev-deco-2" src="/assets/img/events-vector-2.svg" alt="" aria-hidden="true" />
          <div className="container ev-container">
            <div className="ev-head">
              <div>
                <span className="ev-eyebrow">{completed ? 'Completed Events' : 'Upcoming Events'}</span>
                <h2 className="ev-heading">
                  {completed ? 'Our Successful Events & Community Drives' : 'Charitics Information Of Event Schedule'}
                </h2>
              </div>
              <Link to="/contact" className="ev-btn ev-btn-solid">Explore More <i className="las la-arrow-right" aria-hidden="true" /></Link>
            </div>
            <div className="ev-grid">
              {events.map((item, i) => (
                <EventCard key={item.slug} item={item} completed={completed} text={completed ? completedText[i] : item.description} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
