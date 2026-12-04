import React, { useState } from "react";
import PageBanner from "../../components/PageBanner/PageBanner";
import { SITE_INFO } from "../../data/siteData";
import "./DonatePage.css";
import "./DonateRef.css";

const PURPOSES = [
  "Food Donation",
  "Education Support",
  "Medical Help",
  "Child Welfare",
];
const AMOUNTS = [100, 500, 1000, 5000];

const TRUST = [
  {
    icon: "las la-shield-alt",
    title: "100% Transparency",
    text: "Every rupee is tracked and used for the cause you choose.",
  },
  {
    icon: "las la-lock",
    title: "Secure Donation Process",
    text: "Your details are safe and never shared with anyone.",
  },
  {
    icon: "las la-users",
    title: "Helping Thousands of Families",
    text: "Your support reaches children and families who need it most.",
  },
];

const empty = { name: "", email: "", phone: "", purpose: "", message: "" };

const DonatePage = () => {
  const [form, setForm] = useState(empty);
  const [amount, setAmount] = useState(1000);
  const [custom, setCustom] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const finalAmount = custom ? Number(custom) || 0 : amount;
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.purpose || finalAmount < 10) return;
    setSubmitted(true);
  };

  const reset = () => {
    setSubmitted(false);
    setForm(empty);
    setCustom("");
    setAmount(1000);
  };

  return (
    <main className="donate-page dn-page">
      <PageBanner
        title="Donation"
        subtitle="Your small act of kindness can change a life."
        breadcrumbs={[{ label: "Home", path: "/" }, { label: "Donation" }]}
      />

      <section className="dn-section">
        <div className="container dn-grid">
          {/* Left content */}
          <div className="dn-info">
            <span className="dn-eyebrow">Support Our Mission</span>
            <h2 className="dn-title">Make a Difference Today</h2>
            <p className="dn-lead">
              Your contribution helps provide food, education, healthcare, and a
              brighter future for children and families in need. Every donation
              creates hope and positive change.
            </p>

            <ul className="dn-trust">
              {TRUST.map((t) => (
                <li key={t.title}>
                  <span className="dn-trust-icon">
                    <i className={t.icon} aria-hidden="true" />
                  </span>
                  <div>
                    <h4>{t.title}</h4>
                    <p>{t.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="dn-help">
              <span>Need assistance?</span>
              <a href={SITE_INFO.phoneHref}>
                <i className="fas fa-phone-alt" aria-hidden="true" />{" "}
                {SITE_INFO.phone}
              </a>
              <a href={SITE_INFO.emailHref}>
                <i className="fas fa-envelope" aria-hidden="true" />{" "}
                {SITE_INFO.email}
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="dn-form-card">
            {submitted ? (
              <div className="dn-success" role="status">
                <span className="dn-success-icon">
                  <i className="las la-check-circle" aria-hidden="true" />
                </span>
                <h3>Thank You, {form.name || "Friend"}!</h3>
                <p>
                  We have received your pledge of{" "}
                  <b>₹{finalAmount.toLocaleString("en-IN")}</b> for{" "}
                  <b>{form.purpose}</b>. Our team will contact you at{" "}
                  <b>{form.email}</b> with the next steps and your 80G receipt
                  details.
                </p>
                <button type="button" className="dn-submit" onClick={reset}>
                  Make Another Donation
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="dn-form"
                noValidate={false}
              >
                <h3 className="dn-form-title">Donate Now</h3>

                <div className="dn-field">
                  <label htmlFor="dn-name">Full Name</label>
                  <input
                    id="dn-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={set("name")}
                    autoComplete="name"
                  />
                </div>

                <div className="dn-row">
                  <div className="dn-field">
                    <label htmlFor="dn-email">Email Address</label>
                    <input
                      id="dn-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={set("email")}
                      autoComplete="email"
                    />
                  </div>
                  <div className="dn-field">
                    <label htmlFor="dn-phone">Phone Number</label>
                    <input
                      id="dn-phone"
                      type="tel"
                      required
                      placeholder="+91 00000 00000"
                      value={form.phone}
                      onChange={set("phone")}
                      autoComplete="tel"
                    />
                  </div>
                </div>

                <div className="dn-field">
                  <label htmlFor="dn-purpose">
                    Select Purpose <span>*</span>
                  </label>
                  <select
                    id="dn-purpose"
                    required
                    value={form.purpose}
                    onChange={set("purpose")}
                  >
                    <option value="">Select Purpose</option>
                    {PURPOSES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="dn-field">
                  <label>Choose Donation Amount</label>
                  <div className="dn-amounts">
                    {AMOUNTS.map((a) => (
                      <button
                        key={a}
                        type="button"
                        className={!custom && amount === a ? "active" : ""}
                        onClick={() => {
                          setAmount(a);
                          setCustom("");
                        }}
                      >
                        ₹{a.toLocaleString("en-IN")}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="dn-field">
                  <label htmlFor="dn-custom">Custom Amount</label>
                  <div className="dn-money">
                    <span>₹</span>
                    <input
                      id="dn-custom"
                      type="number"
                      min="10"
                      inputMode="numeric"
                      placeholder="Enter custom amount"
                      value={custom}
                      onChange={(e) => setCustom(e.target.value)}
                    />
                  </div>
                </div>

                <div className="dn-field">
                  <label htmlFor="dn-msg">Your Message</label>
                  <textarea
                    id="dn-msg"
                    rows="4"
                    placeholder="Write a message (optional)"
                    value={form.message}
                    onChange={set("message")}
                  />
                </div>

                <button type="submit" className="dn-submit">
                  Donate Now
                  {finalAmount >= 10
                    ? ` — ₹${finalAmount.toLocaleString("en-IN")}`
                    : ""}{" "}
                  <i className="las la-heart" aria-hidden="true" />
                </button>
                <p className="dn-note">
                  <i className="las la-lock" aria-hidden="true" /> Secure & 80G
                  tax-exempt donation
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default DonatePage;
