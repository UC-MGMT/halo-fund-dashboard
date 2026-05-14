import React from 'react'
import { formatCurrency, formatPct } from '../utils/formatters'

const TIER_COLORS = {
  1: { bg: 'rgba(197,165,90,0.12)', color: '#C5A55A', label: 'TIER 1' },
  2: { bg: 'rgba(107,184,224,0.12)', color: '#6BB8E0', label: 'TIER 2' },
  3: { bg: 'rgba(167,139,250,0.12)', color: '#A78BFA', label: 'TIER 3' },
}

const styles = {
  container: {
    background: 'var(--bg-card)',
    borderRadius: '10px',
    padding: '28px',
    border: '1px solid var(--border)',
    marginBottom: '32px',
    overflowX: 'auto',
  },
  title: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    fontWeight: 600,
    marginBottom: '20px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.82rem',
  },
  th: {
    textAlign: 'left',
    padding: '10px 12px',
    fontSize: '0.65rem',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    fontWeight: 600,
    borderBottom: '1px solid var(--border)',
    whiteSpace: 'nowrap',
  },
  thRight: {
    textAlign: 'right',
  },
  td: {
    padding: '12px',
    borderBottom: '1px solid rgba(255,255,255,0.03)',
    whiteSpace: 'nowrap',
  },
  tdRight: {
    textAlign: 'right',
  },
  ticker: {
    fontWeight: 700,
    color: 'var(--gold)',
    fontSize: '0.9rem',
  },
  name: {
    color: 'var(--text-secondary)',
    fontSize: '0.75rem',
    marginTop: '1px',
  },
  badge: {
    display: 'inline-block',
    padding: '2px 8px',
    borderRadius: '4px',
    fontSize: '0.6rem',
    fontWeight: 700,
    letterSpacing: '0.06em',
  },
  sector: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
  },
  row: {
    transition: 'background 0.2s',
  },
}

export default function PositionsTable({ positions }) {
  if (!positions || positions.length === 0) {
    return (
      <div style={styles.container}>
        <div style={styles.title}>Active Positions</div>
        <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '40px 0' }}>
          No active positions
        </div>
      </div>
    )
  }

  const sorted = [...positions].sort((a, b) => a.tier - b.tier || b.allocationPct - a.allocationPct)

  return (
    <div style={styles.container} className="animate-in delay-8">
      <div style={styles.title}>Active Positions</div>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Ticker</th>
            <th style={styles.th}>Tier</th>
            <th style={styles.th}>Sector</th>
            <th style={{ ...styles.th, ...styles.thRight }}>Alloc %</th>
            <th style={{ ...styles.th, ...styles.thRight }}>Entry</th>
            <th style={{ ...styles.th, ...styles.thRight }}>Current</th>
            <th style={{ ...styles.th, ...styles.thRight }}>P&L</th>
            <th style={{ ...styles.th, ...styles.thRight }}>Return</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map(p => {
            const tc = TIER_COLORS[p.tier]
            const pnlColor = p.pnl >= 0 ? 'var(--green)' : 'var(--red)'
            return (
              <tr key={p.ticker} style={styles.row}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={styles.td}>
                  <div style={styles.ticker}>{p.ticker}</div>
                  <div style={styles.name}>{p.name}</div>
                </td>
                <td style={styles.td}>
                  <span style={{ ...styles.badge, background: tc.bg, color: tc.color }}>{tc.label}</span>
                </td>
                <td style={styles.td}>
                  <span style={styles.sector}>{p.sector}</span>
                </td>
                <td style={{ ...styles.td, ...styles.tdRight, fontWeight: 600 }}>
                  {p.allocationPct.toFixed(1)}%
                </td>
                <td style={{ ...styles.td, ...styles.tdRight, color: 'var(--text-secondary)' }}>
                  ${p.entryPrice.toFixed(2)}
                </td>
                <td style={{ ...styles.td, ...styles.tdRight, fontWeight: 600 }}>
                  ${p.currentPrice.toFixed(2)}
                </td>
                <td style={{ ...styles.td, ...styles.tdRight, color: pnlColor, fontWeight: 600 }}>
                  {formatCurrency(p.pnl, true)}
                </td>
                <td style={{ ...styles.td, ...styles.tdRight, color: pnlColor, fontWeight: 600 }}>
                  {formatPct(p.returnPct)}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
