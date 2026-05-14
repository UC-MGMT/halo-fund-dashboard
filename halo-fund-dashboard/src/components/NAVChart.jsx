import React from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { formatCurrency } from '../utils/formatters'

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
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: '#1a2230',
      padding: '10px 14px',
      borderRadius: '6px',
      border: '1px solid var(--border-bright)',
      fontSize: '0.8rem',
    }}>
      <div style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>{label}</div>
      <div style={{ color: 'var(--gold)', fontWeight: 600 }}>{formatCurrency(payload[0].value, true)}</div>
    </div>
  )
}

export default function NAVChart({ navHistory }) {
  if (!navHistory || navHistory.length === 0) {
    return (
      <div style={styles.container}>
        <div style={styles.title}>NAV Over Time</div>
        <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '40px 0' }}>
          No NAV history available yet
        </div>
      </div>
    )
  }

  const chartData = navHistory.map(d => ({
    date: new Date(d.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    nav: d.nav,
  }))

  const navValues = navHistory.map(d => d.nav)
  const minNav = Math.min(...navValues)
  const maxNav = Math.max(...navValues)
  const padding = (maxNav - minNav) * 0.15 || maxNav * 0.01
  const domainMin = Math.floor((minNav - padding) / 100000) * 100000
  const domainMax = Math.ceil((maxNav + padding) / 100000) * 100000

  return (
    <div style={styles.container} className="animate-in delay-6">
      <div style={styles.title}>NAV Over Time</div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
          <defs>
            <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C5A55A" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#C5A55A" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="date"
            tick={{ fill: '#484F58', fontSize: 11 }}
            axisLine={{ stroke: '#484F58', strokeOpacity: 0.3 }}
            tickLine={false}
          />
          <YAxis
            domain={[domainMin, domainMax]}
            tick={{ fill: '#484F58', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={v => (v / 1e6).toFixed(1) + 'M'}
            width={55}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="nav"
            stroke="#C5A55A"
            strokeWidth={2}
            fill="url(#goldGrad)"
            dot={false}
            activeDot={{ r: 4, fill: '#C5A55A', stroke: '#0D1117', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
