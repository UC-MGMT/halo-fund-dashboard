import React from 'react'
import { formatCurrency, formatPct } from '../utils/formatters'

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '16px',
    marginBottom: '32px',
  },
  card: {
    background: 'var(--bg-card)',
    borderRadius: '10px',
    padding: '20px 24px',
    border: '1px solid var(--border)',
    position: 'relative',
    overflow: 'hidden',
  },
  accent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '2px',
    background: 'linear-gradient(90deg, var(--gold), transparent)',
  },
  label: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    fontWeight: 500,
    marginBottom: '8px',
  },
  value: {
    fontSize: '1.6rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
    lineHeight: 1.2,
  },
}

function KPICard({ label, value, color, delay }) {
  return (
    <div style={styles.card} className={`animate-in delay-${delay}`}>
      <div style={{ ...styles.accent, background: color ? `linear-gradient(90deg, ${color}, transparent)` : styles.accent.background }} />
      <div style={styles.label}>{label}</div>
      <div style={{ ...styles.value, color: color || 'var(--text-primary)' }}>{value}</div>
    </div>
  )
}

export default function KPIStrip({ latestNAV, ytdReturn, activeCount, unrealizedPnL }) {
  return (
    <div style={styles.grid}>
      <KPICard
        label="Net Asset Value"
        value={formatCurrency(latestNAV, true)}
        color="var(--gold)"
        delay={1}
      />
      <KPICard
        label="YTD Return"
        value={formatPct(ytdReturn)}
        color={ytdReturn >= 0 ? 'var(--green)' : 'var(--red)'}
        delay={2}
      />
      <KPICard
        label="Active Positions"
        value={activeCount}
        delay={3}
      />
      <KPICard
        label="Unrealized P&L"
        value={formatCurrency(unrealizedPnL, true)}
        color={unrealizedPnL >= 0 ? 'var(--green)' : 'var(--red)'}
        delay={4}
      />
    </div>
  )
}
