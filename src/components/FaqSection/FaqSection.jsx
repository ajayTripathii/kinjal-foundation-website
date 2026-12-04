import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FAQ_LIST } from '../../data/siteData';
import './FaqSection.css';

const FaqSection = () => {
  const [open, setOpen] = useState(0);
  return (
    <section className="kb-faq">
      <div className="container kb-faq-grid">
        <div className="kb-faq-media">
          <img src="/assets/img/web/why-join.jpg" alt="Kinjal Bharat Foundation volunteers" loading="lazy" />
          <div className="kb-faq-help">
            <i className="las la-headset" aria-hidden="true"></i>
            <span>Still have questions?<strong>+91 95406 07360</strong></span>
          </div>
        </div>
        <div className="kb-faq-content">
          <span className="section-eyebrow">FAQs</span>
          <h2 className="section-heading">Answers To Your Questions About Kinjal Bharat Foundation</h2>
          <div className="kb-faq-list">
            {FAQ_LIST.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={faq.question} className={`kb-faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button type="button" className="kb-faq-q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span>{faq.question}</span>
                    <i className="las la-angle-down" aria-hidden="true"></i>
                  </button>
                  <div className="kb-faq-a"><div><p>{faq.answer}</p></div></div>
                </div>
              );
            })}
          </div>
          <Link to="/contact" className="btn-green kb-faq-cta">Ask A Question</Link>
        </div>
      </div>
    </section>
  );
};
export default FaqSection;
