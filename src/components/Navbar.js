import React from 'react';
import styles from './Navbar.module.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'resources', label: 'Resources' },
  { id: 'milestones', label: 'Milestones' },
  { id: 'community', label: 'Community' },
  { id: 'donate', label: 'Give & Donate' },
];

export default function Navbar({ activePage, onNavigate }) {
  return (
    <header className={styles.header}>
      <button
        className={styles.logo}
        onClick={() => onNavigate('home')}
        aria-label="NICU Village home"
      >
        NICU <span>Village</span>
      </button>
      <nav className={styles.nav} aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`${styles.navBtn} ${activePage === item.id ? styles.active : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <button
        className={styles.mobileMenuBtn}
        onClick={() => onNavigate('menu')}
        aria-label="Open menu"
      >
        ☰
      </button>
    </header>
  );
}
