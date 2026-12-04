import React, { useEffect } from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import ImpactStats from '../../components/ImpactStats/ImpactStats';
import { ABOUT_SECTION } from '../../data/siteData';
import './AboutPage.css';
import './AboutRef.css';

const MISSION_POINTS = [
  'Promote quality education for children and youth.',
  'Provide healthcare and nutrition support to needy families.',
  'Support social welfare and community development programs.',
  'Encourage awareness and skill development initiatives.',
];

const VISION_POINTS = [
  'Ensure equal access to education for all.',
  'Promote a healthy and aware society.',
  'Support sustainable community development.',
  'Empower individuals with skills and opportunities.',
  'Encourage social equality and inclusion.',
  'Build a safe and supportive environment for all.',
];

const ANCHORS = { mission: 'mission', journey: 'history', team: 'team' };

const CheckList = ({ items }) => (
  <ul className="ab-checks">
    {items.map((t) => (
      <li key={t}><i className="las la-check-circle" aria-hidden="true" /><span>{t}</span></li>
    ))}
  </ul>
);

const AboutPage = ({ section = 'about' }) => {
  useEffect(() => {
    const id = ANCHORS[section];
    if (!id) return undefined;
    const t = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    }, 650);
    return () => clearTimeout(t);
  }, [section]);

  return (
    <main className="about-page ab-page">
      <PageBanner
        title="About Us"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'About Us' }]}
      />

      {/* Intro */}
      <section className="ab-intro">
        <div className="container ab-intro-grid">
          <div className="ab-photo">
            <span className="ab-photo-dots" aria-hidden="true" />
            <div className="ab-photo-frame">
              <img src={ABOUT_SECTION.image} alt="Kinjal Bharat Foundation volunteers and children" decoding="async" />
            </div>
            <div className="ab-exp">
              <b>15+</b>
              <span>Years Of Experience</span>
            </div>
          </div>

          <div className="ab-copy">
            <span className="ab-eyebrow">About Us</span>
            <h2 className="ab-title">Kinjal Bharat Foundation – Committed To Serve Humanity</h2>
            <p>
              Kinjal Bharat Foundation is a non-profit organization dedicated to supporting underprivileged
              communities through education, healthcare, and social welfare initiatives. Our mission is to
              bring positive change by empowering individuals and creating opportunities for a better and
              brighter future.
            </p>

            <div className="ab-mv">
              <article>
                <span className="ab-mv-icon"><img src={ABOUT_SECTION.missionIcon} alt="" /></span>
                <h3>Our Mission</h3>
                <p>To uplift underprivileged communities through education, healthcare, and social support, empowering them to lead a better and dignified life.</p>
              </article>
              <article>
                <span className="ab-mv-icon"><img src={ABOUT_SECTION.visionIcon} alt="" /></span>
                <h3>Our Vision</h3>
                <p>To build a compassionate and self-reliant society where every individual has equal opportunities to grow, learn, and thrive.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <ImpactStats />

      {/* Mission & Vision */}
      <section className="ab-story" id="mission">
        <div className="container">
          <article className="ab-row">
            <div className="ab-row-img"><img src="/assets/img/web/mission-img.jpg" alt="Our mission in action" loading="lazy" decoding="async" /></div>
            <div className="ab-row-text">
              <span className="ab-eyebrow">Our Mission</span>
              <h2 className="ab-title">Creating Equal Opportunities For Everyone</h2>
              <p>
                At Kinjal Bharat Foundation, our mission is to uplift underprivileged communities by providing
                access to education, healthcare, and essential support. We strive to create equal opportunities
                and empower individuals to lead a better and dignified life.
              </p>
              <CheckList items={MISSION_POINTS} />
              <p>Through our continuous efforts, we aim to bring lasting change in society and build a future where everyone has the chance to grow, learn, and succeed.</p>
            </div>
          </article>

          <article className="ab-row reverse">
            <div className="ab-row-img"><img src="/assets/img/web/why-join.jpg" alt="Our vision for the future" loading="lazy" decoding="async" /></div>
            <div className="ab-row-text">
              <span className="ab-eyebrow">Our Vision</span>
              <h2 className="ab-title">A Compassionate And Self-Reliant Society</h2>
              <p>
                Our vision is to create a society where every individual has equal opportunities to grow, learn,
                and live with dignity. We aim to build a compassionate and self-reliant community free from
                poverty, inequality, and lack of basic needs.
              </p>
              <CheckList items={VISION_POINTS} />
            </div>
          </article>
        </div>
      </section>

      {/* History timeline */}
      <section className="ab-history" id="history">
        <div className="container">
          <article className="ab-row ab-history-row">
            <div className="ab-row-img">
              <img src="/assets/img/web/contact-img.jpg" alt="Kinjal Bharat Foundation history" loading="lazy" decoding="async" />
            </div>
            <div className="ab-row-text">
              <span className="ab-eyebrow">Our History</span>
              <h2 className="ab-title">A Journey Of Service And Commitment</h2>
              <p>
                Kinjal Bharat Foundation was established with a vision to serve society and uplift underprivileged
                communities. What started as a small initiative has grown into a dedicated effort to bring positive
                change in the lives of many.
              </p>
              <p>
                Over the years, we have worked in education, healthcare, and social welfare, reaching out to those
                in need. With the support of volunteers and donors, we have organized programs that provide essential
                help and create awareness.
              </p>
              <p>
                Today, Kinjal Bharat Foundation continues its journey with strong commitment and passion, aiming to
                expand its reach and impact more lives through an inclusive and sustainable future.
              </p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
