import React, { useState } from 'react';
import { events } from '../data/events';
import styles from './Community.module.css';

const COMMUNITY_CARDS = [
  {
    icon: '🤝',
    bg: 'var(--sage-light)',
    title: 'Parent meetups',
    desc: 'Find or host a gathering for NICU parents at your hospital. Even a pizza party in the family room counts — we\'ll help you set it up.',
    cta: 'Find meetups near you',
  },
  {
    icon: '💬',
    bg: '#f0ebf7',
    title: 'Discussion boards',
    desc: 'Moderated, safe spaces organized by gestational age, diagnosis, and stage of the NICU journey. Anonymous sharing always welcome.',
    cta: 'Browse discussions',
  },
  {
    icon: '❤️',
    bg: '#fce8ea',
    title: 'Mentor matching',
    desc: '"I\'ve been there" parents matched by gestational age and experience. Someone who really understands what 28 weeks feels like.',
    cta: 'Find a mentor',
  },
  {
    icon: '✨',
    bg: '#fdf3e3',
    title: 'NICU graduate stories',
    desc: 'Real families who came out the other side. Read their stories, see their kids thrive, and hold onto hope on the hard nights.',
    cta: 'Read stories',
  },
];

export default function Community() {
  const [rsvpd, setRsvpd] = useState({});

  const toggleRsvp = (id) => {
    setRsvpd((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2>Your village</h2>
          <p>You should never have to eat a granola bar alone in a waiting room. Find your people.</p>
        </header>

        <div className={styles.communityGrid}>
          {COMMUNITY_CARDS.map((card) => (
            <article key={card.title} className={styles.communityCard}>
              <div className={styles.cardIcon} style={{ background: card.bg }}>
                {card.icon}
              </div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <button className={styles.cardCta}>{card.cta} →</button>
            </article>
          ))}
        </div>

        <div className={styles.psiBanner}>
          <div className={styles.psiBannerContent}>
            <div className={styles.psiBadge}>PSI Partner</div>
            <h3>Postpartum Support International</h3>
            <p>
              NICU Village partners with PSI to bring you free, expert-led webinars and peer
              support groups. Every session is free and available to all NICU families.
            </p>
            <a
              href="https://postpartum.net"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.psiLink}
            >
              Visit postpartum.net →
            </a>
          </div>
        </div>

        <div className={styles.eventsSection}>
          <h3 className={styles.eventsTitle}>Upcoming events & webinars</h3>
          <div className={styles.eventsList}>
            {events.map((ev) => (
              <div key={ev.id} className={styles.eventRow}>
                <div className={styles.eventDate}>
                  <span className={styles.eventMonth}>{ev.month}</span>
                  <span className={styles.eventDay}>{ev.day}</span>
                </div>
                <div className={styles.eventInfo}>
                  <h4>{ev.title}</h4>
                  <p>
                    <span className={`${styles.eventTypeBadge} ${ev.type === 'Webinar' ? styles.webinar : styles.inPerson}`}>
                      {ev.type}
                    </span>
                    {' '}{ev.host} · {ev.location}
                  </p>
                </div>
                <button
                  className={`${styles.rsvpBtn} ${rsvpd[ev.id] ? styles.rsvpd : ''}`}
                  onClick={() => toggleRsvp(ev.id)}
                >
                  {rsvpd[ev.id] ? 'Going ✓' : 'RSVP'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.pizzaCallout}>
          <span className={styles.pizzaEmoji}>🍕</span>
          <div>
            <h3>Want to host a pizza party at your NICU?</h3>
            <p>
              We'll send you a free hosting kit — what to bring, how to coordinate with the
              hospital, and how to make parents feel less alone for an hour. No nonprofit
              required. Just a person who's been there.
            </p>
            <button className={styles.pizzaBtn}>Get the hosting kit</button>
          </div>
        </div>
      </div>
    </div>
  );
}
