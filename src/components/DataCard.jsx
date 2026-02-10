import React from 'react';
import styles from '../styles/DataCard.module.css';

const DataCard = ({ project }) => {
  return (
    <div className={styles.card}>
      <div className={styles.topBar}>DATA_POINT_{project.id}</div>
      <h3>{project.title}</h3>
      <span className={styles.tag}>{project.tag}</span>
      <p className={styles.desc}>{project.desc}</p>
      <div className={styles.footer}>
        <span>CONFIDENCE: 0.95</span>
        <button className={styles.btn}>VIEW_SOURCE</button>
      </div>
    </div>
  );
};

export default DataCard;