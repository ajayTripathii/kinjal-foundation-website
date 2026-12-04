import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AnimatedProgress from '../AnimatedProgress/AnimatedProgress';
import './CustomDonate.css';

const AMOUNTS = [10, 20, 30, 40, 50];

const CustomDonate = () => {
  const navigate = useNavigate();
  const [amount, setAmount] = useState(10);
  const [custom, setCustom] = useState('');
  const value = custom ? Number(custom) || 0 : amount;
  const submit = (e) => {
    e.preventDefault();
    if (value >= 1) navigate(`/donate-now?amount=${value}`);
  };
  return (
    <section className="kb-cd">
      <div className="container kb-cd-grid">
        <form className="kb-cd-form" onSubmit={submit}>
          <span className="kb-cd-form-kicker">Make A Difference</span>
          <h3>Custom Donate Now</h3>
          <p className="kb-cd-form-intro">Choose an amount that feels right. Every contribution helps a child move towards a brighter future.</p>
          <div className="kb-cd-amounts">
            {AMOUNTS.map((a) => (
              <button type="button" key={a} className={!custom && amount === a ? 'active' : ''} onClick={() => { setAmount(a); setCustom(''); }}>₹{a}</button>
            ))}
          </div>
          <input type="number" min="1" placeholder="Enter custom amount (₹)" value={custom} onChange={(e) => setCustom(e.target.value)} />
          <button type="submit" className="btn-orange kb-cd-submit">Donate Now{value ? ` — ₹${value}` : ''}</button>
        </form>
        <div className="kb-cd-info">
          <img src="/assets/img/donate-form-vector.svg" alt="" aria-hidden="true" className="kb-cd-vector" />
          <span className="section-eyebrow">Your Kindness Creates Change</span>
          <h2 className="section-heading">Give Hope. Build A Brighter Tomorrow.</h2>
          <p className="kb-cd-description">Your support can help provide education, nutritious food, healthcare and essential care to children who need it most.</p>
          <div className="kb-cd-impact-points">
            <span><i className="las la-graduation-cap" /> Education</span>
            <span><i className="las la-heartbeat" /> Healthcare</span>
            <span><i className="las la-utensils" /> Nutrition</span>
          </div>
          <AnimatedProgress percent={83} raised="₹25,000" goal="₹30,000" label="Funds Raised" />
        </div>
      </div>
    </section>
  );
};
export default CustomDonate;
