import React, { useState } from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import { SITE_INFO } from '../../data/siteData';
import './ContactPage.css';

const ContactPage = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSent(true);
    setForm({ name: '', email: '', subject: '' });
  };

  return (
    <main className="contact-page">
      <PageBanner
        title="Contact Us"
        subtitle="Feel Free To Write Us Anytime — Get in Touch with Kinjal Bharat Foundation"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Contact Us' }]}
      />

      <section className="contact-section">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-info-col">
              <span className="section-eyebrow">Reach Out</span>
              <h2 className="section-heading">Get in Touch</h2>
              <p className="contact-lead">
                Reach out to Kinjal Bharat Foundation for donations, volunteering, CSR
                partnerships, or support.
              </p>

              <div className="contact-cards-list">
                <div className="contact-info-card">
                  <div className="contact-info-icon">
                    <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
                  </div>
                  <div>
                    <h4>Office Address</h4>
                    <p>{SITE_INFO.headOffice}</p>
                  </div>
                </div>

                <div className="contact-info-card">
                  <div className="contact-info-icon">
                    <i className="fas fa-phone-alt" aria-hidden="true"></i>
                  </div>
                  <div>
                    <h4>Phone Number</h4>
                    <a href={SITE_INFO.phoneHref}>{SITE_INFO.phone}</a>
                  </div>
                </div>

                <div className="contact-info-card">
                  <div className="contact-info-icon">
                    <i className="fas fa-envelope" aria-hidden="true"></i>
                  </div>
                  <div>
                    <h4>Email Address</h4>
                    <a href={SITE_INFO.emailHref}>{SITE_INFO.email}</a>
                    <br />
                    <a href={SITE_INFO.secondaryEmailHref}>{SITE_INFO.secondaryEmail}</a>
                  </div>
                </div>
              </div>

              <div className="contact-map-wrap">
                <iframe
                  title="Kinjal Bharat Foundation Office Location"
                  src={SITE_INFO.mapEmbedUrl}
                  width="100%"
                  height="260"
                  style={{ border: 0, borderRadius: '14px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            <div className="contact-form-col">
              <div className="contact-form-card">
                <h2>Feel Free To Write Us Anytime</h2>
                {sent && (
                  <div className="contact-success-toast" role="status">
                    Thank you. Please contact us by email or phone to complete your enquiry.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="input-group">
                    <label htmlFor="cName">Full Name *</label>
                    <input
                      id="cName"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="cEmail">Email Address *</label>
                    <input
                      id="cEmail"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div className="input-group"><label htmlFor="cSubject">Subject</label>
                    <input
                      id="cSubject"
                      type="text"
                      placeholder="Donation / Volunteering / Partnership"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn-orange" style={{ width: '100%' }}>
                    Send Message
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

export default ContactPage;
