import { useState, useMemo } from 'react'
import './Calendar.css'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

function Calendar({ bookings, onDateClick, onEditBooking, onDeleteBooking }) {
  const today = new Date()
  const [currentMonth, setCurrentMonth] = useState(today.getMonth())
  const [currentYear, setCurrentYear] = useState(today.getFullYear())
  const [selectedDay, setSelectedDay] = useState(null)

  const goToToday = () => {
    setCurrentMonth(today.getMonth())
    setCurrentYear(today.getFullYear())
    setSelectedDay(null)
  }

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear(currentYear - 1)
    } else {
      setCurrentMonth(currentMonth - 1)
    }
    setSelectedDay(null)
  }

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear(currentYear + 1)
    } else {
      setCurrentMonth(currentMonth + 1)
    }
    setSelectedDay(null)
  }

  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1).getDay()
  }

  const getBookingsForDate = (dateStr) => {
    return bookings.filter(b => b.date === dateStr)
  }

  const getDateStatus = (dateStr) => {
    const dateBookings = getBookingsForDate(dateStr)
    const dateObj = new Date(dateStr)
    const todayStr = new Date(today.getFullYear(), today.getMonth(), today.getDate()).toISOString().split('T')[0]
    
    if (dateStr < todayStr) return 'past'
    if (dateBookings.length === 0) return 'available'
    
    const hasFull = dateBookings.some(b => b.paymentStatus === 'full')
    const hasAdvance = dateBookings.some(b => b.paymentStatus === 'advance')
    
    if (hasFull) return 'booked'
    if (hasAdvance) return 'partial'
    return 'available'
  }

  const calendarDays = useMemo(() => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear)
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear)
    const days = []
    
    // Empty cells for days before the first day
    for (let i = 0; i < firstDay; i++) {
      days.push(null)
    }
    
    // Actual days
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
      days.push({
        day,
        dateStr,
        status: getDateStatus(dateStr),
        bookings: getBookingsForDate(dateStr)
      })
    }
    
    return days
  }, [currentMonth, currentYear, bookings])

  const handleDayClick = (dayData) => {
    if (!dayData || dayData.status === 'past') return
    
    if (dayData.bookings.length > 0) {
      setSelectedDay(dayData.day === selectedDay ? null : dayData.day)
    } else {
      onDateClick(dayData.dateStr)
    }
  }

  const statusLabel = {
    available: 'Available',
    booked: 'Booked',
    partial: 'Partial',
    past: 'Past'
  }

  return (
    <div className="calendar-container">
      {/* Calendar Header */}
      <div className="calendar-header">
        <div className="calendar-nav">
          <button className="cal-nav-btn" onClick={prevMonth}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <h2 className="calendar-title">{MONTHS[currentMonth]} {currentYear}</h2>
          <button className="cal-nav-btn" onClick={nextMonth}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
        <button className="goto-today" onClick={goToToday}>Go to Today</button>
      </div>

      {/* Status Legend */}
      <div className="calendar-legend">
        <div className="legend-item">
          <span className="legend-dot available"></span>
          <span>Available</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot booked"></span>
          <span>Booked</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot partial"></span>
          <span>Partial</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot past"></span>
          <span>Past</span>
        </div>
      </div>

      {/* Days Header */}
      <div className="calendar-weekdays">
        {DAYS.map(day => (
          <div key={day} className="weekday-label">{day}</div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="calendar-grid">
        {calendarDays.map((dayData, index) => (
          <div
            key={index}
            className={`calendar-day ${dayData ? `status-${dayData.status}` : 'empty'} ${dayData && dayData.day === selectedDay ? 'selected' : ''}`}
            onClick={() => dayData && handleDayClick(dayData)}
          >
            {dayData && (
              <>
                <span className="day-number">{dayData.day}</span>
                {dayData.bookings.length > 0 && (
                  <span className="booking-indicator">{dayData.bookings.length}</span>
                )}
              </>
            )}
          </div>
        ))}
      </div>

      {/* Bookings for selected day */}
      {selectedDay && (
        <div className="day-bookings">
          <h3>Bookings for {selectedDay} {MONTHS[currentMonth]}</h3>
          {calendarDays.filter(d => d && d.day === selectedDay)[0]?.bookings.map(booking => (
            <div key={booking.id} className="booking-item">
              <div className="booking-info">
                <span className="booking-name">{booking.customerName}</span>
                <span className="booking-event">{booking.eventType} • ₹{booking.totalAmount}</span>
                <span className={`booking-status-badge ${booking.paymentStatus}`}>
                  {booking.paymentStatus === 'full' ? 'Fully Paid' : 'Advance Paid'}
                </span>
              </div>
              <div className="booking-actions">
                <button className="btn-edit" onClick={() => onEditBooking(booking)}>Edit</button>
                <button className="btn-delete" onClick={() => onDeleteBooking(booking.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Calendar
