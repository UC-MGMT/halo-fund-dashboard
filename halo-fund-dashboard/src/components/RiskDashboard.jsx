import React from 'react'
import { formatPct } from '../utils/formatters'

const styles = {
  container: {
    background: 'var(--bg-card)',
    borderRadius: '10px',
    padding: '28px',
    border: '1px solid var(--border)',
    marginBottom: '32px',
  },
  title: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    fontWeight: 600,
    marginBottom: '20px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: '16px',
  },
  metric: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '16px',
    borderRadius: '8px',
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid var(--border)',
  },
  metricLabel: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    fontWeight: 500,
  },
  metricValue: {
    fontSize: '1.3rem',
    fontWeight: 700,
  },
  metricSub: {
    fontSize: '0.65rem',
    color: 'var(--text-muted)',
  },
}

function getDrawdownLevel(dd) {
  if (dd >= 15) return { level: 3, color: 'var(--red)', label: 'LEVEL 3 — Emergency' }
  if (dd >= 10) return { level: 2, color: 'var(--red)', label: 'Level 2 — Reduce' }
  if (dd >= 5) return { level: 1, color: 'var(--gold)', label: 'Level 1 — Monitor' }
  return { level: 0, color: 'var(--green)', label: 'Normal' }
}

export default function RiskDashboard({ grossExposure, cashPct, drawdown, largestPosition, tierBalance }) {
  const dd = getDrawdownLevel(drawdown)

  const metrics = [
    {
      label: 'Gross Exposure',
      value: grossExposure.toFixed(1) + '%',
      color: grossExposure > 150 ? 'var(--red)' : grossExposure > 120 ? 'var(--gold)' : 'var(--green)',
      sub: 'Max 150%',
    },
    {
      label: 'Cash Reserve',
      value: cashPct.toFixed(1) + '%',
      color: cashPct < 10 ? 'var(--red)' : 'var(--green)',
      sub: 'Min 10%',
    },
    {
      label: 'Drawdown',
      value: drawdown > 0 ? '-' + drawdown.toFixed(2) + '%' : '0.00%',
      color: dd.color,
      sub: dd.label,
    },
    {
      label: 'Largest Position',
      value: largestPosition.toFixed(1) + '%',
      color: largestPosition > 25 ? 'var(--red)' : largestPosition > 20 ? 'var(--gold)' : 'var(--green)',
      sub: 'Concentration check',
    },
    {
      label: 'Tier Balance',
      value: tierBalance ? 'PASS' : 'FAIL',
      color: tierBalance ? 'var(--green)' : 'var(--red)',
      sub: 'T3 must not exceed T1',
    },
  ]

  return (
    <div style={styles.container} className="animate-in delay-7">
      <div style={styles.title}>Risk Dashboard</div>
      <div style={styles.grid}>
        {metrics.map((m, i) => (
          <div key={i} style={{
            ...styles.metric,
            borderColor: m.color === 'var(--red)' ? 'rgba(248,113,113,0.3)' : 'var(--border)',
          }}>
            <div style={styles.metricLabel}>{m.label}</div>
            <div style={{ ...styles.metricValue, color: m.color }}>{m.value}</div>
            <div style={styles.metricSub}>{m.sub}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
