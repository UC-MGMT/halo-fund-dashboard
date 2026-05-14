export function formatCurrency(value, compact = false) {
  if (compact && Math.abs(value) >= 1e6) {
    return '$' + (value / 1e6).toFixed(2) + 'M'
  }
  if (compact && Math.abs(value) >= 1e3) {
    return '$' + (value / 1e3).toFixed(1) + 'K'
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: value >= 1e6 ? 0 : 2,
    maximumFractionDigits: value >= 1e6 ? 0 : 2,
  }).format(value)
}

export function formatPct(value, digits = 2) {
  const sign = value > 0 ? '+' : ''
  return sign + value.toFixed(digits) + '%'
}

export function formatDate(dateStr) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value)
}
