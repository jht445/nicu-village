import React, { useState } from 'react';
import styles from './Donate.module.css';

const DONATE_OPTIONS = [
  {
    id: 'milk',
    icon: '🍼',
    title: 'Donate breast milk',
    desc: 'Excess donor milk is lifesaving for micro-preemies. We\'ll connect you to your nearest HMBANA-accredited milk bank and walk you through screening and donation.',
    cta: 'Find a milk bank',
    url: 'https://www.hmbana.org',
  },
  {
    id: 'clothes',
    icon: '👶',
    title: 'Baby clothes drive',
    desc: 'NICUs always need preemie-sized clothes — most standard newborn sizes are too big for tiny fighters. Find a drive near your hospital or start one.',
    cta: 'Find a drive',
    url: null,
  },
  {
    id: 'wishlists',
    icon: '🎁',
    title: 'NICU wish lists',
    desc: 'Hospitals curate wish lists of items they need most — snacks for exhausted families, comfort items, preemie supplies. Every single item matters.',
    cta: 'Browse wish lists',
    url: null,
  },
  {
    id: 'sponsor',
    icon: '🎗️',
    title: 'Sponsor a family',
    desc: 'Help cover parking, meals, or lodging for a family currently in the NICU. $25 buys a week of hospital parking that keeps a parent by their baby\'s side.',
    cta: 'Sponsor a family',
    url: null,
  },
];

const GRADUATE_STEPS = [
  { step: '1', text: 'Tell us what you have — clothes, milk, supplies, time' },
  { step: '2', text: 'We match you to a NICU or family in need near you' },
  { step: '3', text: 'Drop off, ship, or connect directly — you choose' },
];

export default function Donate() {
  const [kitRequested, setKitRequested] = useState(false);
  const [graduateForm, setGraduateForm] = useState(false);

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.hero}>
          <p className={styles.heroEyebrow}>Give back when you're ready</p>
          <h2>
            Grief and gratitude <em>can both live here</em>
          </h2>
          <p className={styles.heroSub}>
            Whether you're still in the NICU, freshly graduated, or years out — there's a way
            to give that feels right for where you are. No pressure. No timeline.
          </p>
        </div>

        <div className={styles.donateGrid}>
          {DONATE_OPTIONS.map((opt) => (
            <article key={opt.id} className={styles.donateCard}>
              <span className={styles.donateIcon}>{opt.icon}</span>
              <h3>{opt.title}</h3>
              <p>{opt.desc}</p>
              {opt.url ? (
                <a href={opt.url} target="_blank" rel="noopener noreferrer" className={styles.donateCta}>
                  {opt.cta} →
                </a>
              ) : (
                <button className={styles.donateCta}>{opt.cta} →</button>
              )}
            </article>
          ))}

          <article className={styles.pizzaCard}>
            <span className={styles.pizzaEmoji}>🍕</span>
            <div className={styles.pizzaBody}>
              <h3>Host a pizza party at your NICU</h3>
              <p>
                This was the thing we wished someone had done for us. We've made it easy — a
                hosting kit, a budget guide, a coordination checklist, and a list of what to
                bring. You don't need to be a nonprofit. Just a person who's been there.
              </p>
              <button
                className={styles.pizzaBtn}
                onClick={() => setKitRequested(true)}
              >
                {kitRequested ? '🎉 Kit on its way!' : 'Get the free hosting kit'}
              </button>
            </div>
          </article>
        </div>

        <div className={styles.graduateSection}>
          <div className={styles.graduateHeader}>
            <h3>NICU graduate? Here's how to pay it forward.</h3>
            <p>
              You made it out. When you're ready — and only when you're ready — here's how to
              use what you have left to help the family still in the waiting room.
            </p>
          </div>
          <div className={styles.graduateSteps}>
            {GRADUATE_STEPS.map((s) => (
              <div key={s.step} className={styles.graduateStep}>
                <div className={styles.stepNum}>{s.step}</div>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <button
            className={styles.graduateBtn}
            onClick={() => setGraduateForm(!graduateForm)}
          >
            {graduateForm ? 'Close form' : 'I want to help →'}
          </button>
          {graduateForm && (
            <div className={styles.graduateForm}>
              <p className={styles.formNote}>
                🌱 This feature is coming soon. In the meantime, reach out directly to your
                NICU's family support coordinator or visit{' '}
                <a href="https://hmbana.org" target="_blank" rel="noopener noreferrer">
                  hmbana.org
                </a>{' '}
                for milk donation.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
