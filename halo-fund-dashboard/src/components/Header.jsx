import React from 'react'
import { formatDate } from '../utils/formatters'

const styles = {
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '24px 0',
    borderBottom: '1px solid var(--border)',
    marginBottom: '32px',
    flexWrap: 'wrap',
    gap: '16px',
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  logo: {
    height: '48px',
    width: 'auto',
    maxWidth: '180px',
    objectFit: 'contain',
  },
  divider: {
    width: '1px',
    height: '36px',
    background: 'var(--border-bright)',
  },
  fundInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  fundName: {
    fontSize: '1.35rem',
    fontWeight: 700,
    color: 'var(--gold)',
    letterSpacing: '0.02em',
  },
  fundSub: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    fontWeight: 500,
  },
  right: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '2px',
  },
  updated: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
  },
  live: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
  },
  dot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: 'var(--green)',
    animation: 'pulseGlow 2s ease-in-out infinite',
  },
}

export default function Header({ lastUpdated }) {
  return (
    <header style={styles.header} className="animate-in">
      <div style={styles.left}>
        <img src="/LOGO.png" alt="Ursus Capital Management" style={styles.logo} />
        <div style={styles.divider} />
        <div style={styles.fundInfo}>
          <div style={styles.fundName}>HALO Fund</div>
          <div style={styles.fundSub}>Heavy Assets, Low Obsolescence</div>
        </div>
      </div>
      <div style={styles.right}>
        <div style={styles.updated}>Last Updated: {formatDate(lastUpdated)}</div>
        <div style={styles.live}>
          <span style={styles.dot} />
          Simulation Active
        </div>
      </div>
    </header>
  )
}
