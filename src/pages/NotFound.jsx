import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './NotFound.module.css';

const GLITCH_CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`ABCDEFabcdef0123456789';

function useGlitch(text, active) {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef(null);
  const iterRef = useRef(0);

  useEffect(() => {
    if (!active) { setDisplay(text); return; }
    iterRef.current = 0;
    const totalFrames = text.length * 3;
    const tick = () => {
      iterRef.current++;
      setDisplay(
        text.split('').map((char, i) => {
          if (char === ' ') return ' ';
          if (i < iterRef.current / 3) return char;
          return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
        }).join('')
      );
      if (iterRef.current < totalFrames) frameRef.current = requestAnimationFrame(tick);
      else setDisplay(text);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [active, text]);

  return display;
}

export default function NotFound() {
  const navigate = useNavigate();
  const location = useLocation();
  const [glitchActive, setGlitchActive] = useState(false);
  const path = location.pathname;
  const glitchedPath = useGlitch(path, glitchActive);
  const glitchedCode = useGlitch('404', glitchActive);

  useEffect(() => {
    const run = () => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 900);
    };
    run();
    const id = setInterval(run, 5000);
    return () => clearInterval(id);
  }, []);

  const consoleLines = [
    `GET ${path} HTTP/1.1`,
    `Host: acme.io`,
    `──────────────────────────`,
    `STATUS  404 Not Found`,
    `REASON  Route not registered`,
    `PATH    "${path}"`,
    `──────────────────────────`,
    `HINT    Check the URL or go home`,
  ];

  return (
    <div className={styles.root}>
      <div className={styles.noise} />

      <header className={styles.topbar}>
        <button className={styles.backBtn} onClick={() => navigate('/')}>← acme.</button>
        <span className={styles.topTag}>HTTP ERROR</span>
      </header>

      <div className={styles.layout}>
        <div className={styles.left}>
          <div className={styles.codeWrap}>
            <span
              className={`${styles.bigCode} ${glitchActive ? styles.glitching : ''}`}
              onMouseEnter={() => setGlitchActive(true)}
              onMouseLeave={() => setGlitchActive(false)}
            >
              {glitchedCode}
            </span>
            <span className={styles.codeLabel}>NOT FOUND</span>
          </div>

          <p className={styles.message}>
            The page at <code className={styles.pathPill}>{glitchedPath}</code> doesn't
            exist, never existed, or wandered off.
          </p>

          <div className={styles.actions}>
            <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={() => navigate('/')}>
              <span>⌂</span> Go home
            </button>
            <button className={`${styles.btn} ${styles.btnGhost}`} onClick={() => navigate(-1)}>
              <span>↩</span> Go back
            </button>
          </div>

          <div className={styles.stamp}>
            <span>ERR_ROUTE_MISSING</span>
            <span>{new Date().toISOString().split('T')[0]}</span>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.consoleTitleBar}>
            <div className={styles.consoleDots}>
              <span className={styles.dotR} /><span className={styles.dotY} /><span className={styles.dotG} />
            </div>
            <span className={styles.consoleTitle}>request.log</span>
          </div>
          <div className={styles.consoleBody}>
            {consoleLines.map((line, i) => (
              <div key={i} className={styles.consoleLine} style={{ animationDelay: `${i * 0.08}s` }}>
                {line.startsWith('STATUS') ? <span className={styles.errLine}>{line}</span>
                  : line.startsWith('──') ? <span className={styles.dimLine}>{line}</span>
                  : line}
              </div>
            ))}
            <div className={styles.consoleLine}><span className={styles.cursor}>▋</span></div>
          </div>
          <div className={styles.grid}>
            {Array.from({ length: 64 }).map((_, i) => (
              <div key={i} className={styles.gridCell} style={{ opacity: Math.random() > 0.65 ? 0.06 + Math.random() * 0.1 : 0 }} />
            ))}
          </div>
        </div>
      </div>

      <div className={styles.bottomStrip}>
        {Array.from({ length: 20 }).map((_, i) => (
          <span key={i} className={styles.stripItem}>404 NOT FOUND</span>
        ))}
      </div>
    </div>
  );
}
