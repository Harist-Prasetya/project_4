import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/Nav.module.css';

const FloatingNodeNav = () => {
  return (
    <nav className={styles.navContainer}>
      <Link to="/" className={`${styles.node} ${styles.homeNode}`}>μ</Link>
      <Link to="/projects" className={`${styles.node} ${styles.projectNode}`}>Σ</Link>
      <Link to="/about" className={`${styles.node} ${styles.aboutNode}`}>σ²</Link>
    </nav>
  );
};

export default FloatingNodeNav;