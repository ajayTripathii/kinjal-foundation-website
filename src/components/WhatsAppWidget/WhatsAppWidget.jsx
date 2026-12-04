import React, { useEffect, useState } from "react";
import { SITE_INFO } from "../../data/siteData";
import "./WhatsAppWidget.css";

const TEAM_MEMBERS = [
  {
    id: "fundraising",
    name: SITE_INFO.fundraisingManagerName || "Fundraising Desk",
    role: "Fund-Raising Manager",
    avatar: SITE_INFO.fundraisingManagerAvatar || SITE_INFO.logo || "",
    phone: SITE_INFO.fundraisingWhatsapp || SITE_INFO.whatsappNumber,
    defaultMessage:
      "Namaste Kinjal Bharat Foundation! I would like assistance regarding donations and 80G tax receipts.",
  },
  {
    id: "coordinator",
    name: SITE_INFO.projectCoordinatorName || "Programme Desk",
    role: "Project Co-ordinator",
    avatar: SITE_INFO.projectCoordinatorAvatar || SITE_INFO.logo || "",
    phone: SITE_INFO.projectCoordinatorWhatsapp || SITE_INFO.whatsappNumber,
    defaultMessage:
      "Namaste Kinjal Bharat Foundation! I would like to connect regarding your programmes, volunteering, or partnership.",
  },
];

const buildWhatsAppUrl = (phone, message) => {
  const cleanPhone = String(phone || SITE_INFO.whatsappNumber || "").replace(
    /[^\d]/g,
    "",
  );
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
};

const WhatsAppWidget = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const foundationName = SITE_INFO.name || "Kinjal Bharat Foundation";

  return (
    <div className="ngo-wa-widget" id="ngoWaWidget">
      {open && (
        <div
          className="wa-popup"
          role="dialog"
          aria-modal="false"
          aria-label={`Start a WhatsApp conversation with ${foundationName}`}
        >
          <div className="wa-popup-header">
            <div className="wa-header-left">
              <span className="wa-header-wa-circle" aria-hidden="true">
                <i className="fab fa-whatsapp"></i>
              </span>
              <div className="wa-header-copy">
                <strong>Start a Conversation</strong>
                <p>
                  Hi! Click a team member below to chat on{" "}
                  <span className="wa-highlight">WhatsApp</span>
                </p>
              </div>
            </div>
            <button
              type="button"
              className="wa-close-btn"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp chat widget"
            >
              ×
            </button>
          </div>

          <div className="wa-popup-body">
            <div className="wa-status-banner" role="status" aria-live="polite">
              <span className="wa-status-dot" aria-hidden="true"></span>
              <span>The team typically replies in a few minutes.</span>
            </div>

            <div className="wa-member-list">
              {TEAM_MEMBERS.map((member) => (
                <a
                  key={member.id}
                  href={buildWhatsAppUrl(member.phone, member.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wa-member-card"
                  aria-label={`Chat with ${member.name}, ${member.role} on WhatsApp`}
                >
                  <div className="wa-member-avatar" aria-hidden="true">
                    {member.avatar ? (
                      <img src={member.avatar} alt="" />
                    ) : (
                      <span>{member.name.charAt(0).toUpperCase()}</span>
                    )}
                  </div>

                  <div className="wa-member-info">
                    <strong>{member.name}</strong>
                    <span>{member.role}</span>
                  </div>

                  <span className="wa-member-action-btn" aria-hidden="true">
                    <i className="fab fa-whatsapp"></i>
                  </span>
                </a>
              ))}
            </div>

            <div className="wa-footer-divider" aria-hidden="true"></div>

            <p className="wa-footer-text">
              {foundationName} — here to help with donations &amp; enquiries
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        className="wa-launcher-btn"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={
          open ? "Close WhatsApp chat widget" : "Open WhatsApp chat widget"
        }
      >
        <i
          className={open ? "fas fa-times" : "fab fa-whatsapp"}
          aria-hidden="true"
        ></i>
      </button>
    </div>
  );
};

export default WhatsAppWidget;
