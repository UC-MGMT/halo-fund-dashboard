import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { formatPct } from '../utils/formatters'

const TIER_CONFIG = {
  1: { label: 'Tier 1 — Strategic Core', color: 'var(--tier1)', colorHex: '#C5A55A', min: 40, max: 60 },
  2: { label: 'Tier 2 — Thematic', color: 'var(--tier2)', colorHex: '#6BB8E0', min: 25, max: 35 },
  3: { label: 'Tier 3 — Tactical', color: 'var(--tier3)', colorHex: '#A78BFA', min: 10, max: 20 },
  cash: { label: 'Cash Reserve', color: 'var(--cash)', colorHex: '#3F4247', min: 10, max: 100 },
}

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
    marginBottom: '24px',
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '280px 1fr',
    gap: '40px',
    alignItems: 'center',
  },
  chartWrap: {
    position: 'relative',
    width: '280px',
    height: '280px',
  },
  centerLabel: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    textAlign: 'center',
  },
  centerValue: {
    fontSize: '1.1rem',
    fontWeight: 700,
    color: 'var(--gold)',
  },
  centerSub: {
    fontSize: '0.65rem',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
  },
  bars: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  barRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  barHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  barLabel: {
    fontSize: '0.85rem',
    fontWeight: 500,
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '3px',
    flexShrink: 0,
  },
  barRange: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
  },
  barTrack: {
    width: '100%',
    height: '8px',
    background: 'rgba(255,255,255,0.04)',
    borderRadius: '4px',
    position: 'relative',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: '4px',
    transition: 'width 1s ease-out',
  },
  rangeMarker: {
    position: 'absolute',
    top: 0,
    height: '100%',
    borderLeft: '2px solid rgba(255,255,255,0.2)',
    borderRight: '2px solid rgba(255,255,255,0.2)',
    background: 'rgba(255,255,255,0.03)',
  },
  barValue: {
    fontSize: '0.85rem',
    fontWeight: 600,
  },
  status: {
    fontSize: '0.65rem',
    fontWeight: 500,
    padding: '2px 6px',
    borderRadius: '3px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div style={{ background: '#1a2230', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border)', fontSize: '0.8rem' }}>
      <span style={{ color: d.payload.fill }}>{d.name}</span>: {d.value.toFixed(1)}%
    </div>
  )
}

export default function TierAllocation({ tierPcts, cashPct }) {
  const chartData = [
    { name: 'Tier 1', value: tierPcts[1], fill: TIER_CONFIG[1].colorHex },
    { name: 'Tier 2', value: tierPcts[2], fill: TIER_CONFIG[2].colorHex },
    { name: 'Tier 3', value: tierPcts[3], fill: TIER_CONFIG[3].colorHex },
    { name: 'Cash', value: cashPct, fill: TIER_CONFIG.cash.colorHex },
  ]

  const invested = 100 - cashPct

  const tiers = [
    { key: 1, pct: tierPcts[1] },
    { key: 2, pct: tierPcts[2] },
    { key: 3, pct: tierPcts[3] },
    { key: 'cash', pct: cashPct },
  ]

  return (
    <div style={styles.container} className="animate-in delay-5">
      <div style={styles.title}>Tier Allocation Breakdown</div>
      <div style={styles.content}>
        <div style={styles.chartWrap}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={85}
                outerRadius={130}
                paddingAngle={2}
                dataKey="value"
                strokeWidth={0}
              >
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div style={styles.centerLabel}>
            <div style={styles.centerValue}>{invested.toFixed(1)}%</div>
            <div style={styles.centerSub}>Invested</div>
          </div>
        </div>

        <div style={styles.bars}>
          {tiers.map(({ key, pct }) => {
            const cfg = TIER_CONFIG[key]
            const inRange = pct >= cfg.min && pct <= cfg.max
            const isOver = pct > cfg.max
            const statusColor = inRange ? 'var(--green)' : isOver ? 'var(--red)' : 'var(--gold)'
            const statusText = inRange ? 'In Range' : isOver ? 'Over' : 'Under'

            return (
              <div style={styles.barRow} key={key}>
                <div style={styles.barHeader}>
                  <div style={styles.barLabel}>
                    <span style={{ ...styles.dot, background: cfg.color }} />
                    {cfg.label}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ ...styles.barValue, color: cfg.color }}>{pct.toFixed(1)}%</span>
                    <span style={{
                      ...styles.status,
                      color: statusColor,
                      background: statusColor.replace('var(--', '').replace(')', '') === 'green'
                        ? 'rgba(74, 222, 128, 0.1)' : statusColor === 'var(--red)'
                        ? 'rgba(248, 113, 113, 0.1)' : 'rgba(197, 165, 90, 0.1)',
                    }}>{statusText}</span>
                  </div>
                </div>
                <div style={styles.barTrack}>
                  <div style={{
                    ...styles.rangeMarker,
                    left: `${cfg.min}%`,
                    width: `${cfg.max - cfg.min}%`,
                  }} />
                  <div style={{
                    ...styles.barFill,
                    width: `${Math.min(pct, 100)}%`,
                    background: `linear-gradient(90deg, ${cfg.colorHex}, ${cfg.colorHex}88)`,
                  }} />
                </div>
                <div style={styles.barRange}>Target: {cfg.min}%–{cfg.max}%</div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
