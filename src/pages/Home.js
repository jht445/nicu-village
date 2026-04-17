import React from 'react';
import styles from './Home.module.css';

const FEATURE_PILLS = [
  { icon: '🗺', label: 'Resource finder', page: 'resources' },
  { icon: '⭐', label: 'Milestone tracker', page: 'milestones' },
  { icon: '🤝', label: 'Community', page: 'community' },
  { icon: '📅', label: 'PSI Webinars', page: 'community' },
  { icon: '🍕', label: 'Pizza parties', page: 'donate' },
  { icon: '🍼', label: 'Milk banks', page: 'donate' },
  { icon: '👕', label: 'Baby clothes', page: 'donate' },
];

const CARDS = [
  {
    tag: 'Community',
    tagStyle: { background: '#e8f0e9', color: '#4a6b4e' },
    title: 'You needed a pizza party too',
    desc: "We know the loneliness. NICU Village connects you with other parents at your hospital and beyond — because nobody should eat a granola bar alone in a waiting room again.",
    link: 'Find parents near you →',
    page: 'community',
  },
  {
    tag: 'Milestones',
    tagStyle: { background: '#f0ebf7', color: '#7b5fa0' },
    title: 'Every gram is a victory',
    desc: 'Track corrected-age milestones, upload a photo, and print a beautiful memory card for their room. Because every milestone — even the tiny ones — deserves to be celebrated.',
    link: 'Start tracking →',
    page: 'milestones',
  },
  {
    tag: 'Give & Donate',
    tagStyle: { background: '#e8eef7', color: '#3a5fa0' },
    title: 'Pay it forward when you\'re ready',
    desc: 'Donate milk, baby clothes, or host a pizza party for the NICU you graduated from. Grief and gratitude can both live here.',
    link: 'See how to give →',
    page: 'donate',
  },
  {
    tag: 'Financial Aid',
    tagStyle: { background: '#fdf3e3', color: '#9a6b1a' },
    title: "Help with the bills you didn't expect",
    desc: 'Ronald McDonald Houses, NICU-specific financial aid, milk bank programs, and more — searchable by your state.',
    link: 'Search resources →',
    page: 'resources',
  },
];

export default function Home({ onNavigate }) {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>For every family in the NICU</p>
        <h1 className={styles.headline}>
          You are not <em>alone</em> in this village
        </h1>
        <p className={styles.subhead}>
          Everything you need during your NICU journey — resources, milestones,
          community, and connection — in one place built by parents who've been there.
        </p>
        <div className={styles.heroBtns}>
          <button className={styles.btnPrimary} onClick={() => onNavigate('resources')}>
            Find resources near you
          </button>
          <button className={styles.btnGhost} onClick={() => onNavigate('milestones')}>
            Track milestones
          </button>
        </div>
      </section>

      <div className={styles.featureStrip}>
        {FEATURE_PILLS.map((p) => (
          <button key={p.label} className={styles.pill} onClick={() => onNavigate(p.page)}>
            <span className={styles.pillIcon}>{p.icon}</span>
            {p.label}
          </button>
        ))}
      </div>

      <div className={styles.main}>
        <div className={styles.cardGrid}>
          {CARDS.map((c) => (
            <article key={c.title} className={styles.card} onClick={() => onNavigate(c.page)}>
              <span className={styles.cardTag} style={c.tagStyle}>{c.tag}</span>
              <h3 className={styles.cardTitle}>{c.title}</h3>
              <p className={styles.cardDesc}>{c.desc}</p>
              <span className={styles.cardLink}>{c.link}</span>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
