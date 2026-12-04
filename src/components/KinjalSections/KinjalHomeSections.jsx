
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ABOUT_SECTION,
  CSR_BANNER,
  SITE_INFO,
} from '../../data/siteData';

import './KinjalHomeSections.css';


/* =====================================================
   SECTION 2: FEATURES STRIP
===================================================== */

const FEATURES = [
  {
    title: 'Education Support',
    desc: 'Providing free books, uniforms, school kits, and digital learning access to underprivileged children.',
    icon: 'las la-graduation-cap',
    path: '/education',
  },
  {
    title: 'Healthcare Initiatives',
    desc: 'Organizing free medical checkup camps, medicines, and preventive hygiene awareness.',
    icon: 'las la-heartbeat',
    path: '/healthcare',
  },
  {
    title: 'Livelihood Programs',
    desc: 'Empowering youth and women with skill development, vocational training, and self-reliance.',
    icon: 'las la-briefcase',
    path: '/livelihood',
  },
  {
    title: 'Access to Water & Food',
    desc: 'Supporting rural communities with clean drinking water, sanitation, and nutritious food drives.',
    icon: 'las la-tint',
    path: '/food-distribution',
  },
];

export const FeaturesStrip = () => {
  return (
    <section className="kj-features-section">
      <div className="container">
        <div className="kj-features-grid">
          {FEATURES.map((item) => (
            <Link
              key={item.title}
              to={item.path}
              className="kj-feature-card"
            >
              <div className="kj-feature-icon">
                <i className={item.icon} aria-hidden="true"></i>
              </div>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};


/* =====================================================
   SECTION 3: VOLUNTEER + QUICK DONATION
===================================================== */

export const VolunteerDonateSection = () => {
  const [amount, setAmount] = useState(10);
  const [custom, setCustom] = useState('');
  const [donated, setDonated] = useState(false);

  const quickAmounts = [10, 20, 30, 40, 50];

  const activeAmt = custom
    ? Number(custom) || 0
    : amount;

  const handleQuickDonate = (e) => {
    e.preventDefault();

    if (activeAmt < 10) return;

    setDonated(true);

    setTimeout(() => {
      setDonated(false);
    }, 4500);
  };

  return (
    <section className="kj-volunteer-donate-section">
      <div className="container">

        <div className="kj-vd-grid">

          {/* VOLUNTEER CARD */}

          <div className="kj-volunteer-card">

            {/* Single background image */}
            <div className="kj-volunteer-img-wrap">
              <img
                src={CSR_BANNER.image}
                alt="Join As A Volunteer"
              />

              <span className="kj-volunteer-tag">
                Be Part Of Change
              </span>
            </div>

            {/* Volunteer content */}
            <div className="kj-volunteer-body">

              <span className="section-eyebrow">
                Join As A Volunteer
              </span>

              <h2>
                Be a part of Kinjal Bharat Foundation and help us create a positive impact.
              </h2>

              <p>
                Your time, skills, and support can bring real change
                to the lives of those in need.
              </p>

              <ul className="kj-volunteer-list">
                {CSR_BANNER.points.map((pt) => (
                  <li key={pt}>
                    <i
                      className="las la-check-circle"
                      aria-hidden="true"
                    ></i>

                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/become-a-volunteer"
                className="btn-green"
              >
                Become A Volunteer

                <i
                  className="las la-arrow-right"
                  aria-hidden="true"
                ></i>
              </Link>

            </div>
          </div>


          {/* GIFT / DONATION CARD */}

          <div className="kj-gift-card">

            <span
              className="kj-gift-ribbon"
              aria-hidden="true"
            >
              <i className="las la-heart"></i>
            </span>

            <div className="kj-gift-header">

              <span className="section-eyebrow">
                Make A Difference
              </span>

              <h2>
                Send a Gift For Children&apos;s
              </h2>

              <p>
                Every contribution helps provide school kits,
                nutritious meals, and healthcare support to
                underprivileged children.
              </p>

            </div>


            <form
              onSubmit={handleQuickDonate}
              className="kj-gift-form"
            >

              {/* Quick amount buttons */}

              <div className="kj-gift-amounts">
                {quickAmounts.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    className={`kj-amt-pill ${
                      !custom && amount === amt
                        ? 'active'
                        : ''
                    }`}
                    onClick={() => {
                      setAmount(amt);
                      setCustom('');
                    }}
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>


              {/* Custom amount */}

              <div className="kj-gift-custom">
                <input
                  type="number"
                  min="10"
                  placeholder="Or enter custom amount (₹)"
                  value={custom}
                  onChange={(e) => {
                    setCustom(e.target.value);
                  }}
                />
              </div>


              {/* Donation message */}

              {donated && (
                <div
                  className="kj-gift-toast"
                  role="status"
                >
                  Thank you! Your ₹{activeAmt} gift pledge
                  is ready. Please proceed on our Donate page
                  for your 80G receipt.
                </div>
              )}


              {/* Donate button */}

              <div className="kj-gift-actions">
                <Link
                  to="/donate-now"
                  className="btn-orange"
                  style={{ flex: 1 }}
                >
                  Donate Now — ₹{activeAmt}
                </Link>
              </div>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};


/* =====================================================
   SECTION 6: MISSION / VISION / HISTORY
===================================================== */

const TAB_CONTENT = {
  mission: {
    title: 'Our Mission',

    heading:
      'Uplifting Communities With Education, Healthcare & Support',

    desc:
      'At Kinjal Bharat Foundation, our mission is to uplift underprivileged communities by providing access to education, healthcare, and essential support. We strive to create equal opportunities and empower individuals to lead a better and dignified life.',

    image: '/assets/img/web/mission-img.jpg',

    points: [
      'Promote quality education for children and youth.',
      'Provide healthcare and nutrition support to needy families.',
      'Support social welfare and community development programs.',
      'Encourage awareness and skill development initiatives.',
    ],
  },

  vision: {
    title: 'Our Vision',

    heading:
      'A Compassionate & Self-Reliant Society For Everyone',

    desc:
      'Our vision is to create a society where every individual has equal opportunities to grow, learn, and live with dignity. We aim to build a compassionate and self-reliant community free from poverty, inequality, and lack of basic needs.',

    image: '/assets/img/web/vision-img.jpg',

    points: [
      'Ensure equal access to education for all.',
      'Promote a healthy and aware society.',
      'Support sustainable community development.',
      'Empower individuals with skills and opportunities.',
    ],
  },

  history: {
    title: 'Our History',

    heading:
      '15+ Years Of Dedicated Service To Humanity',

    desc:
      'Kinjal Bharat Foundation was established with a vision to serve society and uplift underprivileged communities. What started as a small initiative has grown into a dedicated effort to bring positive change in the lives of many.',

    image: '/assets/img/web/history-img.jpg',

    points: [
      'Years of dedicated grassroots work in education, healthcare, and social welfare.',
      'Hundreds of volunteers and donors supporting community drives.',
      'Regular awareness campaigns, health checkup camps, and food drives.',
      'Committed to expanding our reach for a brighter, inclusive future.',
    ],
  },
};


export const MissionTabsSection = () => {
  const [activeTab, setActiveTab] = useState('mission');

  const current = TAB_CONTENT[activeTab];

  return (
    <section className="kj-tabs-section">
      <div className="container">

        <div className="kj-tabs-grid">

          {/* LEFT IMAGE */}

          <div className="kj-tabs-img-col">
            <img
              key={current.image}
              src={current.image}
              alt={current.title}
            />
          </div>


          {/* RIGHT CONTENT */}

          <div className="kj-tabs-content-col">

            {/* Tab buttons */}

            <div
              className="kj-tab-buttons"
              role="tablist"
              aria-label="About our foundation"
            >
              {Object.entries(TAB_CONTENT).map(([key, val]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === key}
                  className={`kj-tab-btn ${
                    activeTab === key ? 'active' : ''
                  }`}
                  onClick={() => setActiveTab(key)}
                >
                  {val.title}
                </button>
              ))}
            </div>


            {/* Active tab content */}

            <div
              className="kj-tab-panel"
              key={activeTab}
            >

              <span className="section-eyebrow">
                {current.title}
              </span>

              <h2 className="section-heading">
                {current.heading}
              </h2>

              <p className="kj-tab-desc">
                {current.desc}
              </p>


              <ul className="kj-tab-points">
                {current.points.map((pt) => (
                  <li key={pt}>
                    <i
                      className="las la-check-circle"
                      aria-hidden="true"
                    ></i>

                    <span>{pt}</span>
                  </li>
                ))}
              </ul>


              <Link
                to="/about"
                className="btn-orange"
              >
                Explore More

                <i
                  className="las la-arrow-right"
                  aria-hidden="true"
                ></i>
              </Link>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};


/* =====================================================
   SECTION 12: HOME CONTACT
===================================================== */

export const HomeContactSection = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
  });

  const [sent, setSent] = useState(false);


  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim()) {
      return;
    }

    setSent(true);

    setForm({
      name: '',
      email: '',
      phone: '',
      subject: '',
    });

    setTimeout(() => {
      setSent(false);
    }, 5000);
  };


  return (
    <section className="kj-home-contact">
      <div className="container">

        <div className="kj-contact-grid">

          {/* CONTACT IMAGE */}

          <div className="kj-contact-media">

            <img
              src="/assets/img/web/contact-img.jpg"
              alt="Contact Kinjal Bharat Foundation"
            />

            <div className="kj-contact-badge">
              <strong>{SITE_INFO.phone}</strong>

              <span>{SITE_INFO.email}</span>
            </div>

          </div>


          {/* CONTACT FORM */}

          <div className="kj-contact-form-box">

            <span className="section-eyebrow">
              Contact Us
            </span>

            <h2 className="section-heading">
              Send Us Message For Donation
            </h2>

            <p
              className="section-lead"
              style={{ marginBottom: '20px' }}
            >
              Have questions about donations, volunteering,
              or CSR collaboration? Write to us anytime.
            </p>


            {/* Success message */}

            {sent && (
              <div
                className="kj-contact-toast"
                role="status"
              >
                Thank you! Your message has been sent
                to Kinjal Bharat Foundation.
              </div>
            )}


            <form
              onSubmit={handleSubmit}
              className="kj-contact-form"
            >

              <div className="kj-form-row">

                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={form.name}
                  onChange={(e) => {
                    setForm({
                      ...form,
                      name: e.target.value,
                    });
                  }}
                />


                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={form.email}
                  onChange={(e) => {
                    setForm({
                      ...form,
                      email: e.target.value,
                    });
                  }}
                />

              </div>


              <input
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => {
                  setForm({
                    ...form,
                    phone: e.target.value,
                  });
                }}
              />


              <input
                type="text"
                placeholder="Subject"
                value={form.subject}
                onChange={(e) => {
                  setForm({
                    ...form,
                    subject: e.target.value,
                  });
                }}
              />


              <button
                type="submit"
                className="btn-orange"
              >
                Send Message

                <i
                  className="las la-paper-plane"
                  aria-hidden="true"
                ></i>
              </button>

            </form>

          </div>

        </div>
      </div>
    </section>
  );
};
