import React, { useState } from 'react';
import styles from './MilestoneCard.module.css';

export default function MilestoneCard({ milestone, babyName, reached, onToggle }) {
  const [showDetail, setShowDetail] = useState(false);
  const name = babyName || 'Baby';

  return (
    <article className={`${styles.card} ${reached ? styles.reached : ''}`}>
      <div
        className={styles.photoZone}
        style={{ background: milestone.bg }}
        onClick={() => setShowDetail(!showDetail)}
        role="button"
        tabIndex={0}
        aria-label={`${milestone.name} - tap for details`}
        onKeyDown={(e) => e.key === 'Enter' && setShowDetail(!showDetail)}
      >
        <span className={styles.icon}>{reached ? '✅' : milestone.icon}</span>
        {reached && (
          <span className={styles.celebrateLabel}>🎉 {name} did it!</span>
        )}
        {!reached && (
          <span className={styles.photoLabel}>tap for info</span>
        )}
      </div>

      {showDetail && (
        <div className={styles.detail}>
          <p>{milestone.detail}</p>
          <button className={styles.closeDetail} onClick={() => setShowDetail(false)}>
            close ×
          </button>
        </div>
      )}

      <div className={styles.info}>
        <h4 className={styles.name}>{milestone.name}</h4>
        <p className={styles.desc}>{milestone.description}</p>
        <label className={styles.checkRow}>
          <input
            type="checkbox"
            checked={reached}
            onChange={() => onToggle(milestone.id)}
            aria-label={`Mark ${milestone.name} as reached`}
          />
          <span>{reached ? 'Reached ✓' : 'Mark as reached'}</span>
        </label>
      </div>
    </article>
  );
}
