import React, { useEffect, useRef, useState } from 'react';
import { IMPACT_STATS } from '../../data/siteData';
import './ImpactStats.css';

const AnimatedCounter = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1400;
          const startTime = performance.now();

          const tick = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
};

const ImpactStats = () => {
  return (
    <section className="ngo-home-impact">
      <div className="container">
        <div className="impact-grid">
          {IMPACT_STATS.map((stat) => (
            <div key={stat.label} className="impact-stat-card">
              <div className="impact-stat-icon">
                <i className={stat.icon} aria-hidden="true"></i>
              </div>
              <div className="impact-stat-value">
                {stat.numericTarget ? (
                  <AnimatedCounter target={stat.numericTarget} suffix={stat.suffix || ''} />
                ) : (
                  stat.value
                )}
              </div>
              <div className="impact-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;
