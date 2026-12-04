import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AnimatedProgress from "../AnimatedProgress/AnimatedProgress";
import "./CustomDonate.css";

const AMOUNTS = [10, 20, 30, 40, 50];

const CustomDonate = () => {
  const navigate = useNavigate();

  const [amount, setAmount] = useState(10);
  const [custom, setCustom] = useState("");

  const value = custom.trim() !== "" ? Number(custom) || 0 : amount;

  const handleAmount = (selectedAmount) => {
    setAmount(selectedAmount);
    setCustom("");
  };

  const handleCustomAmount = (e) => {
    const enteredValue = e.target.value;
    setCustom(enteredValue);
  };

  const submit = (e) => {
    e.preventDefault();

    if (!Number.isFinite(value) || value < 1) {
      return;
    }

    navigate(`/donate-now?amount=${value}`);
  };

  return (
    <section className="kb-cd">
      <div className="kb-cd-decoration kb-cd-decoration-one" />
      <div className="kb-cd-decoration kb-cd-decoration-two" />

      <div className="container kb-cd-container">
        <div className="kb-cd-grid">
          {/* LEFT: DONATION CARD */}

          <form className="kb-cd-form" onSubmit={submit}>
            <div className="kb-cd-form-top">
              <span className="kb-cd-form-kicker">
                <i className="las la-hand-holding-heart" />
                Make A Difference
              </span>

              <span className="kb-cd-form-icon">
                <i className="las la-heart" />
              </span>
            </div>

            <h3>Custom Donate Now</h3>

            <p className="kb-cd-form-intro">
              Every contribution matters. Choose an amount and become a part of
              someone's brighter future.
            </p>

            <div className="kb-cd-form-divider">
              <span />
              <i className="las la-star" />
              <span />
            </div>

            <label className="kb-cd-field-label">Select Donation Amount</label>

            <div className="kb-cd-amounts">
              {AMOUNTS.map((a) => (
                <button
                  type="button"
                  key={a}
                  className={!custom && amount === a ? "active" : ""}
                  aria-pressed={!custom && amount === a}
                  onClick={() => handleAmount(a)}
                >
                  ₹{a}
                </button>
              ))}
            </div>

            <label className="kb-cd-field-label" htmlFor="kb-custom-amount">
              Or Enter Your Own Amount
            </label>

            <div className="kb-cd-input-wrap">
              <span className="kb-cd-currency">₹</span>

              <input
                id="kb-custom-amount"
                type="number"
                min="1"
                step="1"
                placeholder="Enter custom amount"
                value={custom}
                onChange={handleCustomAmount}
              />
            </div>

            <div className="kb-cd-selected">
              <span>Your Contribution</span>
              <strong>
                ₹{Number.isFinite(value) ? value.toLocaleString("en-IN") : 0}
              </strong>
            </div>

            <button
              type="submit"
              className="kb-cd-submit"
              disabled={!Number.isFinite(value) || value < 1}
            >
              <span>Donate Now</span>
              <i className="las la-arrow-right" />
            </button>

            <div className="kb-cd-secure-note">
              <i className="las la-shield-alt" />
              Every contribution makes a difference
            </div>
          </form>

          {/* RIGHT: DONATION INFORMATION */}

          <div className="kb-cd-info">
            <div className="kb-cd-info-top">
              <div className="kb-cd-icon-circle">
                <img
                  src="/assets/img/donate-form-vector.svg"
                  alt=""
                  aria-hidden="true"
                  className="kb-cd-vector"
                />
              </div>

              <span className="kb-cd-info-label">
                Your Kindness Creates Change
              </span>
            </div>

            <h2 className="kb-cd-heading">
              Give Hope.
              <span> Build A Brighter Tomorrow.</span>
            </h2>

            <p className="kb-cd-description">
              Your generosity can transform lives. Help us provide quality
              education, nutritious food, healthcare and essential care to
              children who need it most.
            </p>

            <div className="kb-cd-impact-points">
              <div className="kb-cd-impact-item">
                <span className="kb-cd-impact-icon">
                  <i className="las la-graduation-cap" />
                </span>
                <span>Education</span>
              </div>

              <div className="kb-cd-impact-item">
                <span className="kb-cd-impact-icon">
                  <i className="las la-heartbeat" />
                </span>
                <span>Healthcare</span>
              </div>

              <div className="kb-cd-impact-item">
                <span className="kb-cd-impact-icon">
                  <i className="las la-utensils" />
                </span>
                <span>Nutrition</span>
              </div>
            </div>

            <div className="kb-cd-progress-card">
              <div className="kb-cd-progress-heading">
                <div>
                  <span className="kb-cd-progress-kicker">Together We Can</span>
                  <h4>Our Fundraising Progress</h4>
                </div>

                <span className="kb-cd-progress-percent">83%</span>
              </div>

              <AnimatedProgress
                percent={83}
                raised="₹25,000"
                goal="₹30,000"
                label="Funds Raised"
              />
            </div>

            <div className="kb-cd-bottom-note">
              <i className="las la-quote-left" />
              Small acts of kindness can create a lifetime of change.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomDonate;
