import './MetricsGrid.css'

function MetricsGrid({ bookings }) {
  const today = new Date()
  const currentMonth = today.getMonth()
  const currentYear = today.getFullYear()
  
  // Filter bookings for current month
  const monthlyBookings = bookings.filter(b => {
    const bookingDate = new Date(b.date)
    return bookingDate.getMonth() === currentMonth && bookingDate.getFullYear() === currentYear
  })
  
  // Calculate metrics
  const totalBookings = monthlyBookings.length
  const totalRevenue = monthlyBookings.reduce((sum, b) => sum + (parseFloat(b.totalAmount) || 0), 0)
  const collected = monthlyBookings.reduce((sum, b) => sum + (parseFloat(b.advanceAmount) || 0), 0)
  const pending = totalRevenue - collected
  const confirmed = monthlyBookings.filter(b => b.status === 'confirmed' || b.paymentStatus === 'full').length
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const metrics = [
    {
      title: 'Total Bookings',
      value: totalBookings,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      ),
      color: '#7C3AED',
      subtitle: 'This month'
    },
    {
      title: 'Total Revenue',
      value: formatCurrency(totalRevenue),
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2">
          <line x1="12" y1="1" x2="12" y2="23" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
      color: '#10B981',
      subtitle: 'Monthly income'
    },
    {
      title: 'Collected',
      value: formatCurrency(collected),
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
      color: '#3B82F6',
      subtitle: pending > 0 ? `₹${pending.toLocaleString('en-IN')} pending` : 'All collected'
    },
    {
      title: 'Confirmed',
      value: confirmed,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
      color: '#F59E0B',
      subtitle: 'Advance paid'
    }
  ]

  return (
    <div className="metrics-grid">
      {metrics.map((metric, index) => (
        <div key={index} className="metric-card" style={{ '--accent-color': metric.color }}>
          <div className="metric-icon">
            {metric.icon}
          </div>
          <div className="metric-info">
            <h3 className="metric-title">{metric.title}</h3>
            <p className="metric-value">{metric.value}</p>
            <p className="metric-subtitle">{metric.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default MetricsGrid
