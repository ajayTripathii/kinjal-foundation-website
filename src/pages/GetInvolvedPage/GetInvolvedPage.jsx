import React, { useState } from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import './GetInvolvedPage.css';

const INVOLVED_DATA = {
  'become-a-volunteer': {
    title: 'Become A Volunteer',
    subtitle: 'Be a part of Kinjal Bharat Foundation and help us create a positive impact',
    points: [
      'Support Community Programs across Delhi NCR and Uttar Pradesh',
      'Help in Education & Awareness drives for underprivileged children',
      'Contribute Your Time & Skills in healthcare and food distribution camps',
      'Participate in Social Welfare Activities and receive volunteer certification',
    ],
  },
  'partner-with-us': {
    title: 'Partner With Us',
    subtitle: 'Collaborate with Kinjal Bharat Foundation to amplify grassroots social impact',
    points: [
      'Jointly organize free health checkup camps and awareness drives',
      'Co-host skill development and women empowerment workshops',
      'Support school enrollment and digital literacy initiatives',
      'Transparent impact reporting and community engagement',
    ],
  },
  'csr-collaboration': {
    title: 'CSR Collaboration',
    subtitle: 'Partner under Corporate Social Responsibility for sustainable community development',
    points: [
      '12A & 80G certified non-profit partner for CSR initiatives',
      'High-impact programmes in Education, Healthcare, Livelihood & Women Empowerment',
      'Employee volunteering and on-ground community participation',
      'Detailed utilization and outcome reports for corporate partners',
    ],
  },
  'become-a-sponsor': {
    title: 'Become A Sponsor',
    subtitle: 'Sponsor community camps, school kits, or nutrition drives',
    points: [
      'Sponsor Free Education Awareness Camps and study material kits',
      'Sponsor Health Checkup & Medical Relief Camps',
      'Sponsor Food Distribution Drives for needy families',
      'Full acknowledgment and transparent impact updates',
    ],
  },
  'donate-in-kind': {
    title: 'Donate In Kind',
    subtitle: 'Contribute books, school uniforms, ration kits, clothes, or medical supplies',
    points: [
      'Books, notebooks, school bags, and stationery for children',
      'Dry ration kits and nutritious food supplies for families',
      'Essential medicines and hygiene kits for health camps',
      'Drop-off or pickup coordination via our Faridabad office',
    ],
  },
  'join-campaigns': {
    title: 'Join Our Campaigns',
    subtitle: 'Stand with us in active education, food, medical, and relief campaigns',
    points: [
      'Support Education for Underprivileged Children',
      'Food & Nutrition Support for Needy Families',
      'Emergency Medical Assistance & Disaster Relief',
      'Women Empowerment & Child Care Initiatives',
    ],
  },
  'support-a-child': {
    title: 'Support A Child',
    subtitle: 'Give hope to a child through education, nutrition, and protection',
    points: [
      'Provide books, school kits, uniforms, and mentorship',
      'Ensure regular nutritious meals and preventive healthcare',
      'Help school drop-out children return to classrooms',
      '80G tax-exempt contribution with transparent progress',
    ],
  },
};

const GetInvolvedPage = ({ slug = 'become-a-volunteer' }) => {
  const data = INVOLVED_DATA[slug] || INVOLVED_DATA['become-a-volunteer'];
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <main className="get-involved-page">
      <PageBanner
        title={data.title}
        subtitle={data.subtitle}
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: data.title }]}
      />

      <section className="involved-section">
        <div className="container">
          <div className="involved-grid">
            <div className="involved-info-col">
              <span className="section-eyebrow">Kinjal Bharat Foundation</span>
              <h2 className="section-heading">{data.title}</h2>
              <p className="involved-lead">{data.subtitle}</p>
              <ul className="involved-points">
                {data.points.map((pt) => (
                  <li key={pt}>
                    <i className="las la-check-circle" aria-hidden="true"></i>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <figure
                className="involved-photo-card"
                style={{ '--kb-photo': 'url(/assets/img/web/why-join.jpg)' }}
              >
                <div className="kb-photo-stage">
                  <img
                    src="/assets/img/web/why-join.jpg"
                    alt="Volunteers working together to support community programmes"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span>Make a difference</span>
                  <strong>Your time can change a life.</strong>
                </figcaption>
              </figure>
            </div>

            <div className="involved-form-col">
              <div className="involved-form-card">
                <h3>Join With Us</h3>
                {submitted && (
                  <div className="involved-success" role="status">
                    Thank you! Your interest for <strong>{data.title}</strong> has been received by
                    Kinjal Bharat Foundation.
                  </div>
                )}
                <form onSubmit={handleSubmit} className="involved-form">
                  <div className="input-group">
                    <label htmlFor="giName">Full Name *</label>
                    <input
                      id="giName"
                      type="text"
                      required
                      placeholder="Full Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="giEmail">Email Address *</label>
                    <input
                      id="giEmail"
                      type="email"
                      required
                      placeholder="Email Address"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="giPhone">Phone Number</label>
                    <input
                      id="giPhone"
                      type="tel"
                      placeholder="+91 95406 07360"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="giMsg">How would you like to contribute?</label>
                    <textarea
                      id="giMsg"
                      rows="4"
                      placeholder="Tell us about your interest or availability..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    ></textarea>
                  </div>
                  <button type="submit" className="btn-orange" style={{ width: '100%' }}>
                    Submit Application
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default GetInvolvedPage;
