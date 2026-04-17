import React, { useState } from 'react';
import { milestones } from '../data/milestones';
import MilestoneCard from '../components/MilestoneCard';
import styles from './Milestones.module.css';

function calcCorrectedAge(birthDate, gestWeeks) {
  if (!birthDate || !gestWeeks) return null;
  const birth = new Date(birthDate);
  const today = new Date();
  const weeksPreterm = 40 - parseInt(gestWeeks, 10);
  const correctedMs = today - birth - weeksPreterm * 7 * 24 * 60 * 60 * 1000;
  const correctedDays = Math.floor(correctedMs / (1000 * 60 * 60 * 24));
  if (correctedDays < 0) return 'Not yet born (corrected)';
  const months = Math.floor(correctedDays / 30);
  const days = correctedDays % 30;
  if (months === 0) return `${days} day${days !== 1 ? 's' : ''} (corrected)`;
  return `${months} month${months !== 1 ? 's' : ''}, ${days} day${days !== 1 ? 's' : ''} (corrected)`;
}

export default function Milestones() {
  const [babyName, setBabyName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [gestWeeks, setGestWeeks] = useState('');
  const [reached, setReached] = useState({});
  const [filter, setFilter] = useState('all');

  const correctedAge = calcCorrectedAge(birthDate, gestWeeks);
  const weeksPreterm = gestWeeks ? 40 - parseInt(gestWeeks, 10) : 0;

  const categories = ['all', ...new Set(milestones.map((m) => m.category))];

  const visible = filter === 'all'
    ? milestones
    : milestones.filter((m) => m.category === filter);

  const reachedCount = Object.values(reached).filter(Boolean).length;

  const toggleMilestone = (id) => {
    setReached((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2>Milestone tracker</h2>
          <p>Every milestone is a victory. Track them, photograph them, and print a memory card for their room.</p>
        </header>

        <div className={styles.setupCard}>
          <h3>Tell us about your little one</h3>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="baby-name">Baby's name</label>
              <input
                id="baby-name"
                type="text"
                placeholder="e.g. Lily"
                value={babyName}
                onChange={(e) => setBabyName(e.target.value)}
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="birth-date">Date of birth</label>
              <input
                id="birth-date"
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="gest-age">Gestational age at birth</label>
              <select
                id="gest-age"
                value={gestWeeks}
                onChange={(e) => setGestWeeks(e.target.value)}
              >
                <option value="">Select weeks…</option>
                {Array.from({ length: 15 }, (_, i) => 23 + i).map((w) => (
                  <option key={w} value={w}>{w} weeks{w >= 37 ? ' (full term)' : ''}</option>
                ))}
              </select>
            </div>
          </div>

          {correctedAge && (
            <div className={styles.correctedNote}>
              <span className={styles.correctedIcon}>🌱</span>
              <div>
                <strong>{babyName || 'Your baby'}'s corrected age:</strong> {correctedAge}
                {weeksPreterm > 0 && (
                  <span className={styles.correctedSub}>
                    {' '}· Born {weeksPreterm} week{weeksPreterm !== 1 ? 's' : ''} early. Corrected age counts from their original due date.
                  </span>
                )}
              </div>
            </div>
          )}

          <div className={styles.setupFooter}>
            <div className={styles.progressWrap}>
              <span className={styles.progressLabel}>
                {reachedCount} of {milestones.length} milestones reached
              </span>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${(reachedCount / milestones.length) * 100}%` }}
                />
              </div>
            </div>
            <button className={styles.printBtn} onClick={handlePrint}>
              ✦ Print memory card
            </button>
          </div>
        </div>

        <div className={styles.filterRow} role="group" aria-label="Filter milestones by category">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${filter === cat ? styles.active : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {visible.map((m) => (
            <MilestoneCard
              key={m.id}
              milestone={m}
              babyName={babyName}
              reached={!!reached[m.id]}
              onToggle={toggleMilestone}
            />
          ))}
        </div>

        <div className={styles.printCard} aria-hidden="true">
          <div className={styles.printHeader}>
            <h2>NICU Village · Milestone Record</h2>
            {babyName && <p className={styles.printName}>{babyName}</p>}
            {birthDate && <p className={styles.printMeta}>Born: {new Date(birthDate + 'T12:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}{gestWeeks ? ` · ${gestWeeks} weeks gestation` : ''}</p>}
            {correctedAge && <p className={styles.printMeta}>Corrected age today: {correctedAge}</p>}
          </div>
          <div className={styles.printGrid}>
            {milestones.map((m) => (
              <div key={m.id} className={`${styles.printItem} ${reached[m.id] ? styles.printReached : ''}`}>
                <span className={styles.printIcon}>{reached[m.id] ? '✅' : m.icon}</span>
                <span className={styles.printMilestoneName}>{m.name}</span>
              </div>
            ))}
          </div>
          <p className={styles.printFooter}>nicuvillage.org · Every milestone is a victory</p>
        </div>
      </div>
    </div>
  );
}
