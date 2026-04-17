import React, { useState } from 'react';
import { resources } from '../data/resources';
import ResourceCard from '../components/ResourceCard';
import styles from './Resources.module.css';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'mental', label: 'Mental health' },
  { id: 'housing', label: 'Housing' },
  { id: 'financial', label: 'Financial' },
  { id: 'milk', label: 'Milk banks' },
  { id: 'community', label: 'Community' },
];

export default function Resources() {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = resources.filter((r) => {
    const matchesCat = activeFilter === 'all' || r.category === activeFilter;
    const matchesQuery =
      query === '' ||
      r.title.toLowerCase().includes(query.toLowerCase()) ||
      r.description.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2>Find resources near you</h2>
          <p>Search by name or category. All resources are verified and free to access.</p>
        </header>

        <div className={styles.searchRow}>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Search resources…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search resources"
          />
          <div className={styles.filters} role="group" aria-label="Filter by category">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                className={`${styles.filterBtn} ${activeFilter === f.id ? styles.active : ''}`}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className={styles.empty}>No resources found — try a different search or filter.</p>
        ) : (
          <div className={styles.grid}>
            {filtered.map((r) => (
              <ResourceCard key={r.id} resource={r} />
            ))}
          </div>
        )}

        <div className={styles.contribute}>
          <h3>Know a resource we're missing?</h3>
          <p>
            NICU Village is open source. Submit a resource via GitHub Issues and we'll review and
            add it.
          </p>
          <a
            className={styles.contributeLink}
            href="https://github.com/your-username/nicu-village/issues"
            target="_blank"
            rel="noopener noreferrer"
          >
            Submit a resource →
          </a>
        </div>
      </div>
    </div>
  );
}
