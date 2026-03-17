import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

export default function About() {
  return (
    <div className={styles.page}>
      <nav className={styles.nav}>
        <Link to="/" className={styles.logo}>acme<span>.</span></Link>
        <div className={styles.links}>
          <Link to="/">Home</Link>
          <Link to="/missing-page">Trigger 404 →</Link>
        </div>
      </nav>
      <main className={styles.main}>
        <div className={styles.tag}>About this project</div>
        <h1 className={styles.headline}>
          Simple.<br />Purposeful.<br /><em>Crafted.</em>
        </h1>
        <p className={styles.sub}>
          A demo React + Vite app showcasing a custom 404 page with an editorial aesthetic.
          Built with React Router v6 and containerised with Docker + nginx.
        </p>
      </main>
      <footer className={styles.footer}>&copy; {new Date().getFullYear()} Acme Inc.</footer>
    </div>
  );
}
