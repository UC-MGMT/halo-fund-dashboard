import { useState, useEffect, useMemo } from 'react'

export function usePortfolioData() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/data.json')
      .then(r => {
        if (!r.ok) throw new Error('Failed to load data')
        return r.json()
      })
      .then(d => { setData(d); setLoading(false) })
      .catch(e => { setError(e.message); setLoading(false) })
  }, [])

  const computed = useMemo(() => {
    if (!data) return null

    const { fund, navHistory, positions } = data
    const activePositions = positions.filter(p => p.status === 'active')
    const latestNAV = navHistory.length > 0 ? navHistory[navHistory.length - 1].nav : fund.startingNAV
    const lastUpdated = navHistory.length > 0 ? navHistory[navHistory.length - 1].date : fund.inceptionDate

    // YTD Return
    const ytdReturn = ((latestNAV - fund.startingNAV) / fund.startingNAV) * 100

    // Position values
    const positionsWithCalcs = activePositions.map(p => {
      const marketValue = p.currentPrice * p.shares
      const costBasis = p.entryPrice * p.shares
      const pnl = marketValue - costBasis
      const returnPct = ((p.currentPrice - p.entryPrice) / p.entryPrice) * 100
      const allocationPct = (marketValue / latestNAV) * 100
      return { ...p, marketValue, costBasis, pnl, returnPct, allocationPct }
    })

    const totalInvested = positionsWithCalcs.reduce((s, p) => s + p.marketValue, 0)
    const unrealizedPnL = positionsWithCalcs.reduce((s, p) => s + p.pnl, 0)
    const cashValue = latestNAV - totalInvested
    const cashPct = (cashValue / latestNAV) * 100

    // Tier allocations
    const tierValues = { 1: 0, 2: 0, 3: 0 }
    positionsWithCalcs.forEach(p => { tierValues[p.tier] = (tierValues[p.tier] || 0) + p.marketValue })
    const tierPcts = {
      1: (tierValues[1] / latestNAV) * 100,
      2: (tierValues[2] / latestNAV) * 100,
      3: (tierValues[3] / latestNAV) * 100,
    }

    // Sector allocations
    const sectorMap = {}
    positionsWithCalcs.forEach(p => {
      sectorMap[p.sector] = (sectorMap[p.sector] || 0) + p.marketValue
    })
    const sectorAllocations = Object.entries(sectorMap)
      .map(([sector, value]) => ({ sector, value, pct: (value / latestNAV) * 100 }))
      .sort((a, b) => b.pct - a.pct)

    // Risk metrics
    const peakNAV = Math.max(...navHistory.map(n => n.nav))
    const drawdown = ((peakNAV - latestNAV) / peakNAV) * 100
    const grossExposure = (totalInvested / latestNAV) * 100
    const largestPosition = positionsWithCalcs.length > 0
      ? Math.max(...positionsWithCalcs.map(p => p.allocationPct))
      : 0
    const tierBalance = tierPcts[3] <= tierPcts[1]

    return {
      fund,
      navHistory,
      latestNAV,
      lastUpdated,
      ytdReturn,
      positions: positionsWithCalcs,
      activeCount: activePositions.length,
      unrealizedPnL,
      cashValue,
      cashPct,
      tierValues,
      tierPcts,
      sectorAllocations,
      peakNAV,
      drawdown,
      grossExposure,
      largestPosition,
      tierBalance,
    }
  }, [data])

  return { data: computed, loading, error }
}
