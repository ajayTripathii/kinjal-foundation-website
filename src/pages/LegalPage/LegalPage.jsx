import React from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import { SITE_INFO } from '../../data/siteData';
import './LegalPage.css';

const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How Kinjal Bharat Foundation collects, uses, and protects your information',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'We collect personal details such as your name, email address, phone number, and donation preferences only when voluntarily submitted through our donation, volunteer, or contact forms.',
      },
      {
        heading: 'How We Use Your Information',
        body: 'Your information is used strictly to process donations, issue 80G tax-exemption receipts, coordinate volunteering or CSR partnerships, and share updates on Kinjal Bharat Foundation programmes.',
      },
      {
        heading: 'Data Protection',
        body: 'Kinjal Bharat Foundation does not sell, rent, or trade donor or volunteer personal information with third parties.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Terms governing use of the Kinjal Bharat Foundation website and services',
    sections: [
      {
        heading: 'Use of Website',
        body: 'By accessing this website, you agree to use its content and services solely for lawful purposes supporting the charitable mission of Kinjal Bharat Foundation.',
      },
      {
        heading: 'Donations & Utilization',
        body: 'All donations received are utilized transparently towards education, healthcare, food distribution, women empowerment, child welfare, and rural development initiatives.',
      },
    ],
  },
  refund: {
    title: 'Refund Policy',
    subtitle: 'Donation cancellation and refund guidelines',
    sections: [
      {
        heading: 'Refund Requests',
        body: 'Donations made to Kinjal Bharat Foundation are generally non-refundable. However, in case of an accidental duplicate transaction or technical error, please contact us within 7 days with transaction details.',
      },
      {
        heading: 'Contact for Support',
        body: `For any refund or receipt queries, please email ${SITE_INFO.email} or call ${SITE_INFO.phone}.`,
      },
    ],
  },
  csr: {
    title: 'CSR Policy',
    subtitle: 'Corporate Social Responsibility framework of Kinjal Bharat Foundation',
    sections: [
      {
        heading: 'CSR Alignment',
        body: 'Kinjal Bharat Foundation partners with corporations to implement high-impact CSR initiatives aligned with education, healthcare, nutrition, women empowerment, disability inclusion, and sustainable rural livelihoods.',
      },
      {
        heading: 'Compliance & Reporting',
        body: 'We hold 12A and 80G certifications and provide transparent fund utilization certificates, beneficiary metrics, and impact documentation for every CSR project.',
      },
    ],
  },
};

const LegalPage = ({ type = 'privacy' }) => {
  const doc = LEGAL_CONTENT[type] || LEGAL_CONTENT.privacy;

  return (
    <main className="legal-page">
      <PageBanner
        title={doc.title}
        subtitle={doc.subtitle}
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: doc.title }]}
      />
      <section className="legal-section">
        <div className="container">
          <div className="legal-doc-card">
            {doc.sections.map((sec) => (
              <div key={sec.heading} className="legal-block">
                <h2>{sec.heading}</h2>
                <p>{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default LegalPage;
