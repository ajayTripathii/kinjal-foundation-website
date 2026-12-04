import React, { useEffect, useRef, useState } from "react";
import "./AnimatedProgress.css";

const toNumber = (v) => Number(String(v ?? "").replace(/[^0-9.]/g, "")) || 0;
const formatINR = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const MILESTONES = [25, 50, 75];

const AnimatedProgress = ({
  percent = 0,
  raised,
  goal,
  label = "Progress",
}) => {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const [p, setP] = useState(0);
  const [pulsePct, setPulsePct] = useState(false);

  const target = Math.max(0, Math.min(100, Number(percent) || 0));
  const raisedNum = toNumber(raised);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setActive(true);
      return undefined;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return undefined;

    const reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setP(1);
      return undefined;
    }

    let raf;
    const duration = 2000;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3.2);
      setP(eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  const currentPct = p * target;
  const value = Math.round(currentPct);
  const done = p >= 1;
  const bubblePos = Math.min(94, Math.max(6, currentPct));

  // Subtle living motion on the bubble while counting up
  useEffect(() => {
    if (!active || done) {
      setPulsePct(false);
      return undefined;
    }
    setPulsePct(true);
    const id = setTimeout(() => setPulsePct(false), 110);
    return () => clearTimeout(id);
  }, [value, active, done]);

  return (
    <div
      className={`appeal-progress-block kb-progress ${active ? "is-active" : ""} ${
        done ? "is-done" : ""
      }`}
      ref={ref}
    >
      <div className="progress-top-row">
        <span className="kb-progress-title">{label}</span>
        <span className={`kb-progress-value ${pulsePct ? "is-ticking" : ""}`}>
          {value}%
        </span>
      </div>

      <div className="kb-progress-wrap">
        <div
          className={`kb-progress-bubble ${active ? "is-active" : ""} ${
            pulsePct ? "is-moving" : ""
          }`}
          style={{ left: `${bubblePos}%` }}
          aria-hidden="true"
        >
          <span className="kb-bubble-text">{value}%</span>
        </div>

        <div
          className="progress-bar-track kb-progress-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
        >
          <div
            className="progress-bar-fill kb-progress-fill"
            style={{
              width: `${currentPct}%`,
              "--kb-target": `${target}%`,
            }}
          >
            <span className="kb-progress-glow" aria-hidden="true" />
            <span className="kb-progress-knob" aria-hidden="true" />
          </div>

          {MILESTONES.map((tick) => (
            <span
              key={tick}
              className={`kb-progress-tick ${currentPct >= tick ? "is-reached" : ""}`}
              style={{ left: `${tick}%` }}
              aria-hidden="true"
            />
          ))}
        </div>
      </div>

      {(raised || goal) && (
        <div className="progress-stats-row">
          <span>
            Raised:{" "}
            <strong>{raisedNum ? formatINR(p * raisedNum) : raised}</strong>
          </span>
          <span>
            Goal: <strong>{goal}</strong>
          </span>
        </div>
      )}
    </div>
  );
};

export default AnimatedProgress;
