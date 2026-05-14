import React from 'react'
import { usePortfolioData } from './hooks/usePortfolioData'
import Header from './components/Header'
import KPIStrip from './components/KPIStrip'
import TierAllocation from './components/TierAllocation'
import NAVChart from './components/NAVChart'
import RiskDashboard from './components/RiskDashboard'
import PositionsTable from './components/PositionsTable'
import SectorExposure from './components/SectorExposure'
import Footer from './components/Footer'

const styles = {
  wrapper: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 32px',
  },
  loading: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    flexDirection: 'column',
    gap: '16px',
  },
  spinner: {
    width: '32px',
    height: '32px',
    border: '3px solid var(--border)',
    borderTopColor: 'var(--gold)',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  error: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    flexDirection: 'column',
    gap: '12px',
    color: 'var(--red)',
  },
}

const spinKeyframes = `
@keyframes spin {
  to { transform: rotate(360deg); }
}
`

export default function App() {
  const { data, loading, error } = usePortfolioData()

  if (loading) {
    return (
      <div style={styles.loading}>
        <style>{spinKeyframes}</style>
        <div style={styles.spinner} />
        <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Loading Portfolio Data
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div style={styles.error}>
        <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>Error Loading Data</div>
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{error}</div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '8px' }}>
          Check that public/data.json exists and is valid JSON.
        </div>
      </div>
    )
  }

  if (!data) return null

  return (
    <div style={styles.wrapper}>
      <Header lastUpdated={data.lastUpdated} />
      <KPIStrip
        latestNAV={data.latestNAV}
        ytdReturn={data.ytdReturn}
        activeCount={data.activeCount}
        unrealizedPnL={data.unrealizedPnL}
      />
      <TierAllocation tierPcts={data.tierPcts} cashPct={data.cashPct} />
      <NAVChart navHistory={data.navHistory} />
      <RiskDashboard
        grossExposure={data.grossExposure}
        cashPct={data.cashPct}
        drawdown={data.drawdown}
        largestPosition={data.largestPosition}
        tierBalance={data.tierBalance}
      />
      <PositionsTable positions={data.positions} />
      <SectorExposure sectorAllocations={data.sectorAllocations} />
      <Footer />
    </div>
  )
}
