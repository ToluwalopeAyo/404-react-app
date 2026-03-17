import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <nav className={styles.nav}>
        <span className={styles.logo}>acme<span>.</span></span>
        <div className={styles.links}>
          <Link to="/about">About</Link>
          <Link to="/missing-page">Trigger 404 →</Link>
        </div>
      </nav>
      <main className={styles.main}>
        <div className={styles.tag}>v2.4.1 — stable</div>
        <h1 className={styles.headline}>
          Everything<br />is here.<br /><em>Mostly.</em>
        </h1>
        <p className={styles.sub}>
          A minimal React app with a hand-crafted 404 experience.<br />
          Click <strong>"Trigger 404 →"</strong> above to see it.
        </p>
        <div className={styles.cardRow}>
          {['Home', 'About', 'Docs', 'Blog'].map((label, i) => (
            <Link
              key={label}
              to={i === 0 ? '/' : i === 1 ? '/about' : `/${label.toLowerCase()}`}
              className={styles.card}
            >
              <span className={styles.cardNum}>0{i + 1}</span>
              <span className={styles.cardLabel}>{label}</span>
            </Link>
          ))}
        </div>
      </main>
      <footer className={styles.footer}>
        &copy; {new Date().getFullYear()} Acme Inc. — all pages accounted for (mostly).
      </footer>
    </div>
  );
}
