import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Resources from './pages/Resources';
import Milestones from './pages/Milestones';
import Community from './pages/Community';
import Donate from './pages/Donate';
import styles from './App.module.css';

const PAGES = {
  home: Home,
  resources: Resources,
  milestones: Milestones,
  community: Community,
  donate: Donate,
};

export default function App() {
  const [activePage, setActivePage] = useState('home');

  const navigate = (page) => {
    if (PAGES[page]) {
      setActivePage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Update document title based on page
  useEffect(() => {
    const titles = {
      home: 'NICU Village — You are not alone',
      resources: 'NICU Village — Resources',
      milestones: 'NICU Village — Milestone Tracker',
      community: 'NICU Village — Community',
      donate: 'NICU Village — Give & Donate',
    };
    document.title = titles[activePage] || 'NICU Village';
  }, [activePage]);

  const PageComponent = PAGES[activePage] || Home;

  return (
    <div className={styles.app}>
      <Navbar activePage={activePage} onNavigate={navigate} />
      <main className={styles.main}>
        <PageComponent onNavigate={navigate} />
      </main>
      <footer className={styles.footer}>
        <p>
          NICU Village · Built with love by parents who've been there ·{' '}
          <a
            href="https://github.com/your-username/nicu-village"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open source on GitHub
          </a>
          {' '}·{' '}
          <button className={styles.footerLink} onClick={() => navigate('resources')}>
            Resources
          </button>
          {' '}·{' '}
          <button className={styles.footerLink} onClick={() => navigate('community')}>
            Community
          </button>
        </p>
        <p className={styles.footerSub}>
          Not a medical resource. For emergencies, contact your NICU care team.
        </p>
      </footer>
    </div>
  );
}
