import React from 'react';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <main className={styles.page}>

      {/* ================= HERO SYSTEM ================= */}
      <section className={styles.systemRow}>
        <aside className={styles.hud}>
          <h4>SIGNALS</h4>
          <ul>
            <li>Intent Clarity</li>
            <li>Interaction Logic</li>
            <li>Motion Discipline</li>
          </ul>
        </aside>

        <div className={styles.core}>
          <svg viewBox="0 0 600 240" className={styles.curve}>
            <path d="M0,150 Q150,40 300,120 T600,100" />
            <path d="M0,180 Q200,220 360,90 T600,140" />
            <circle cx="300" cy="120" r="5" className={styles.pulse} />
          </svg>

          <h1 className={styles.title}>
            PROBABILITY
            <span>OF EXCELLENCE</span>
          </h1>

          <p className={styles.subtitle}>
            Designing interfaces as systems — reducing uncertainty through structure.
          </p>
        </div>

        <aside className={styles.hud}>
          <h4>STATE</h4>
          <div className={styles.kv}><span>Noise</span><strong>LOW</strong></div>
          <div className={styles.kv}><span>Confidence</span><strong>98.7%</strong></div>
        </aside>
      </section>

      {/* ================= SYSTEM PHILOSOPHY ================= */}
      <section className={styles.band}>
        <div className={styles.bandInner}>
          <h2>SYSTEM PHILOSOPHY</h2>
          <p>
            Every interface is a probabilistic system.  
            My work reduces entropy by aligning motion, hierarchy, and logic.
          </p>

          <div className={styles.metricRow}>
            <div className={styles.metric}>LOW ENTROPY</div>
            <div className={styles.metric}>HIGH SIGNAL</div>
            <div className={styles.metric}>STRUCTURED MOTION</div>
          </div>
        </div>
      </section>

      {/* ================= METHOD GRID ================= */}
      <section className={styles.gridSection}>
        <div className={styles.gridItem}>
          <h3>STRUCTURE</h3>
          <p>Clear hierarchy, predictable flow, intentional spacing.</p>
        </div>
        <div className={styles.gridItem}>
          <h3>MOTION</h3>
          <p>Animation as feedback — never decoration.</p>
        </div>
        <div className={styles.gridItem}>
          <h3>LOGIC</h3>
          <p>State-driven UI, deterministic behavior.</p>
        </div>
      </section>

      {/* ================= ANALYTICS STRIP ================= */}
      <section className={styles.dataStrip}>
        <div className={styles.dataCell}>
          <span>Δ Complexity</span>
          <strong>-42%</strong>
        </div>
        <div className={styles.dataCell}>
          <span>User Confidence</span>
          <strong>+61%</strong>
        </div>
        <div className={styles.dataCell}>
          <span>Error Rate</span>
          <strong>-38%</strong>
        </div>
      </section>

      {/* ================= CTA SYSTEM ================= */}
      <section className={styles.cta}>
        <h2>BUILD WITH INTENT</h2>
        <p>
          If the system makes sense, the interface disappears.
        </p>
      </section>

    </main>
  );
}
