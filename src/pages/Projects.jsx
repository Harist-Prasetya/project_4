import React, { useState } from 'react';
import styles from '../styles/Projects.module.css';
import DataCard from '../components/DataCard';
import { motion, AnimatePresence } from 'framer-motion';

const tagColors = {
  "Marine Science": "#00d4ff",
  "Chemistry": "#0f0",
  "Dev": "#d400ff"
};

const Projects = () => {
  const [activePoint, setActivePoint] = useState(null);
  const [lockedPoint, setLockedPoint] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const projectData = [
    { id: 1, title: "Oil Spill Model", tag: "Marine Science", val: "P<0.001", x: 20, y: 30, desc: "Modeling oil dispersion using Lagrangian particles." },
    { id: 2, title: "PAH Analysis", tag: "Chemistry", val: "R²=0.99", x: 50, y: 60, desc: "Statistical validation of Polycyclic Aromatic Hydrocarbons." },
    { id: 3, title: "React Dashboard", tag: "Dev", val: "N=250", x: 80, y: 25, desc: "Dynamic UI for real-time statistical monitoring." },
  ];

  const handleMouseMove = (e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div className={styles.wrapper} onMouseMove={handleMouseMove}>
      <div className={styles.scanLine}></div>

      <div className={styles.headerArea}>
        <h1>[ PROJECT_LOGS ]</h1>
        <p>Iterating through experimental results...</p>
      </div>

      <div className={styles.coordinateSystem}>
        <div className={styles.yAxis}><span>Complexity</span></div>
        <div className={styles.xAxis}><span>Innovation</span></div>

        {projectData.map((proj) => (
          <motion.div
            key={proj.id}
            className={styles.pointWrapper}
            style={{ '--x': `${proj.x}%`, '--y': `${proj.y}%` }}
            onMouseEnter={() => setActivePoint(proj)}
            onMouseLeave={() => setActivePoint(null)}
            onClick={() => setLockedPoint(proj.id === lockedPoint?.id ? null : proj)}
            whileHover={{ scale: 1.5 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <motion.div
              className={styles.pulseNode}
              style={{ backgroundColor: tagColors[proj.tag] }}
              animate={{ boxShadow: `0 0 20px ${tagColors[proj.tag]}` }}
            />
            <div className={styles.label} style={{ color: tagColors[proj.tag] }}>{proj.val}</div>
          </motion.div>
        ))}

        {/* Dynamic Data Card */}
        <AnimatePresence>
          {(activePoint || lockedPoint) && (
            <motion.div
              key={lockedPoint ? lockedPoint.id : activePoint.id}
              className={styles.activeDetail}
              style={{
                top: cursorPos.y + 20,
                left: cursorPos.x + 20
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <DataCard project={lockedPoint || activePoint} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile List */}
      <div className={styles.mobileList}>
        {projectData.map(proj => (
          <div key={proj.id} className={styles.mobileCard}>
            <h3>{proj.title}</h3>
            <code>{proj.tag}</code>
            <p>{proj.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
