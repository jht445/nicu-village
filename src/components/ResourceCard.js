import React from 'react';
import { categoryColors } from '../data/resources';
import styles from './ResourceCard.module.css';

export default function ResourceCard({ resource }) {
  const colors = categoryColors[resource.category] || categoryColors.community;

  return (
    <article className={styles.card}>
      <span
        className={styles.tag}
        style={{ background: colors.bg, color: colors.color }}
      >
        {resource.tag}
      </span>
      <h3 className={styles.title}>{resource.title}</h3>
      <p className={styles.desc}>{resource.description}</p>
      {resource.url && (
        <a
          className={styles.link}
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {resource.urlLabel} →
        </a>
      )}
    </article>
  );
}
