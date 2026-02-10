import React, {useEffect, useState} from 'react';
import styles from '../styles/Analysis.module.css';

const generateBellPath = (width, height, mean, sigma) => {
  const points = [];
  const steps = 60;

  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * width;
    const normX = (x - mean) / sigma;
    const y = Math.exp(-0.5 * normX * normX);
    const scaledY = height - y * height * 0.9;
    points.push(`${x},${scaledY}`);
  }

  return `M ${points.join(' L ')}`;
};

const Analysis = () => {

    const [sigma, setSigma] = useState(30);

  useEffect(() => {
    let dir = 1;
    const interval = setInterval(() => {
      setSigma((s) => {
        if (s > 38) dir = -1;
        if (s < 22) dir = 1;
        return s + dir * 0.4;
      });
    }, 60);

    return () => clearInterval(interval);
  }, []);

  const path = generateBellPath(200, 90, 100, sigma);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <span className={styles.label}>[ FILE_TYPE: BIOGRAPHY.JSON ]</span>
        <h1 className={styles.title}>Descriptive Statistics</h1>
      </header>

      <div className={styles.bentoGrid}>
        {/* Profile Summary */}
        <div className={`${styles.card} ${styles.profile}`}>
          <div className={styles.cardHeader}>$ whoami</div>
          <p>
            An aspiring developer with a high <strong>variance</strong> in creativity. 
            Focused on building systems where <strong>Probability</strong> meets <strong>Functionality</strong>.
          </p>
        </div>

        {/* Dynamic Graph Section */}
        <div className={`${styles.card} ${styles.graphCard}`}>
          <div className={styles.cardHeader}>Bell Curve Distribution (Real-time)</div>
          <div className={styles.visualizer}>
            <svg viewBox="0 0 200 100" className={styles.bellCurve}>
                <path
                d={path}
                fill="none"
                stroke="var(--primary-math)"
                strokeWidth="2"
                />
                <line
                x1="100"
                y1="10"
                x2="100"
                y2="90"
                stroke="rgba(0,212,255,0.35)"
                strokeDasharray="4"
                />
            </svg>
            <div className={styles.axisLabel}>
                σ = {sigma.toFixed(1)} | Confidence: 99.9%
            </div>
          </div>
        </div>

        {/* Skill Matrix */}
        <div className={`${styles.card} ${styles.skills}`}>
          <div className={styles.cardHeader}>Variable Matrix</div>
          <ul className={styles.skillList}>
            <li>React.js <span>[σ=0.92]</span></li>
            <li>CSS3 / UI <span>[σ=0.88]</span></li>
            <li>Logic / Math <span>[σ=0.95]</span></li>
            <li>Vite / Tooling <span>[σ=0.85]</span></li>
          </ul>
        </div>

        {/* Observation/Trivia */}
        <div className={`${styles.card} ${styles.observation}`}>
          <div className={styles.cardHeader}>Final Observations</div>
          <p>The probability of this project failing is approaching zero as t ➔ ∞.</p>
        </div>
      </div>
    </div>
  );
};

export default Analysis;