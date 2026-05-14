import React from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts'

const SECTOR_COLORS = {
  'Energy Infrastructure': '#C5A55A',
  'Transport & Logistics': '#6BB8E0',
  'Industrial Mfg': '#A78BFA',
  'Mining & Resources': '#F59E0B',
  'Essential Services': '#4ADE80',
  'Real Assets': '#EC4899',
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
    marginBottom: '20px',
  },
  flag: {
    display: 'inline-block',
    marginLeft: '12px',
    fontSize: '0.6rem',
    padding: '2px 6px',
    borderRadius: '3px',
    background: 'rgba(248,113,113,0.1)',
    color: 'var(--red)',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div style={{ background: '#1a2230', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border)', fontSize: '0.8rem' }}>
      <div style={{ color: 'var(--text-primary)', marginBottom: '2px' }}>{d.payload.sector}</div>
      <div style={{ color: d.payload.color, fontWeight: 600 }}>{d.value.toFixed(1)}%</div>
    </div>
  )
}

export default function SectorExposure({ sectorAllocations }) {
  if (!sectorAllocations || sectorAllocations.length === 0) {
    return (
      <div style={styles.container}>
        <div style={styles.title}>HALO Sector Exposure</div>
        <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '40px 0' }}>
          No sector data available
        </div>
      </div>
    )
  }

  const chartData = sectorAllocations.map(s => ({
    ...s,
    color: SECTOR_COLORS[s.sector] || '#6BB8E0',
  }))

  const hasConcentration = chartData.some(d => d.pct > 30)

  return (
    <div style={styles.container} className="animate-in delay-8">
      <div style={styles.title}>
        HALO Sector Exposure
        {hasConcentration && <span style={styles.flag}>Concentration Limit Breached</span>}
      </div>
      <ResponsiveContainer width="100%" height={Math.max(200, chartData.length * 48 + 40)}>
        <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 40, left: 10, bottom: 5 }}>
          <XAxis
            type="number"
            domain={[0, 'auto']}
            tick={{ fill: '#484F58', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={v => v + '%'}
          />
          <YAxis
            dataKey="sector"
            type="category"
            tick={{ fill: '#8B949E', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={160}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
          <ReferenceLine
            x={30}
            stroke="rgba(248,113,113,0.4)"
            strokeDasharray="4 4"
            label={{ value: '30% Limit', fill: '#F87171', fontSize: 10, position: 'top' }}
          />
          <Bar dataKey="pct" radius={[0, 4, 4, 0]} barSize={24}>
            {chartData.map((entry, i) => (
              <Cell
                key={i}
                fill={entry.pct > 30 ? '#F87171' : entry.color}
                fillOpacity={0.85}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
