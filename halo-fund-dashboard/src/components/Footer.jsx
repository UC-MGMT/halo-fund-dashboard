import React from 'react'

const styles = {
  footer: {
    padding: '32px 0 24px',
    borderTop: '1px solid var(--border)',
    marginTop: '16px',
    textAlign: 'center',
  },
  text: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    lineHeight: 1.8,
  },
  divider: {
    display: 'inline-block',
    margin: '0 10px',
    color: 'var(--text-muted)',
    opacity: 0.4,
  },
}

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.text}>
        Ursus Capital Management
        <span style={styles.divider}>—</span>
        HALO Fund
        <span style={styles.divider}>—</span>
        Simulation Environment
        <span style={styles.divider}>—</span>
        Not Investment Advice
      </div>
    </footer>
  )
}
