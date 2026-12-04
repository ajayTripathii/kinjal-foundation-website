import React from "react";
import PageBanner from "../../components/PageBanner/PageBanner";
import { LEGAL_CERTIFICATES } from "../../data/siteData";
import "./CertificatesPage.css";

export default function CertificatesPage() {
  return (
    <main>
      <PageBanner
        title="Our Certificates"
        subtitle="Legal & Official Documents"
        breadcrumbs={[{ label: "Home", path: "/" }, { label: "Certificates" }]}
      />

      <section className="kb-cert-section">
        <div className="container">
          <div className="kb-cert-grid">
            {LEGAL_CERTIFICATES.map((cert) => (
              <article className="kb-cert-card" key={cert.title}>
                <div className="kb-cert-preview">
                  <img
                    src={cert.preview}
                    alt={`${cert.title} preview`}
                    loading="lazy"
                  />
                  <div className="kb-cert-preview-overlay">
                    <span>Certificate Preview</span>
                  </div>
                </div>

                <div className="kb-cert-content">
                  <h2>{cert.title}</h2>
                  <p>{cert.subtitle}</p>

                  <a
                    className="kb-cert-link"
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${cert.title} PDF`}
                  >
                    <i className="fas fa-file-pdf" aria-hidden="true" />
                    <span>View PDF</span>
                    <i
                      className="fas fa-arrow-up-right-from-square"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
