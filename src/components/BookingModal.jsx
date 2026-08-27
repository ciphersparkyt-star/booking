import { useState, useEffect } from 'react'
import './BookingModal.css'

const EVENT_TYPES = [
  'Wedding', 'Birthday', 'Corporate Event', 'Conference',
  'Engagement', 'Reception', 'Seminar', 'Party', 'Other'
]

function BookingModal({ selectedDate, editingBooking, onSave, onClose }) {
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    eventType: 'Wedding',
    guests: '',
    totalAmount: '',
    advanceAmount: '',
    paymentStatus: 'advance',
    notes: ''
  })

  useEffect(() => {
    if (editingBooking) {
      setFormData({
        customerName: editingBooking.customerName || '',
        phone: editingBooking.phone || '',
        email: editingBooking.email || '',
        date: editingBooking.date || '',
        time: editingBooking.time || '',
        eventType: editingBooking.eventType || 'Wedding',
        guests: editingBooking.guests || '',
        totalAmount: editingBooking.totalAmount || '',
        advanceAmount: editingBooking.advanceAmount || '',
        paymentStatus: editingBooking.paymentStatus || 'advance',
        notes: editingBooking.notes || ''
      })
    } else {
      setFormData(prev => ({
        ...prev,
        date: selectedDate || ''
      }))
    }
  }, [editingBooking, selectedDate])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.customerName || !formData.date || !formData.totalAmount) {
      alert('Please fill in all required fields')
      return
    }
    
    onSave(formData)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{editingBooking ? 'Edit Booking' : 'New Booking'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Customer Name *</label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              placeholder="Enter customer name"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="email@example.com"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Booking Date *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Time</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Event Type</label>
              <select name="eventType" value={formData.eventType} onChange={handleChange}>
                {EVENT_TYPES.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Number of Guests</label>
              <input
                type="number"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                placeholder="Guests count"
                min="0"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Total Amount (₹) *</label>
              <input
                type="number"
                name="totalAmount"
                value={formData.totalAmount}
                onChange={handleChange}
                placeholder="₹ 0"
                required
                min="0"
              />
            </div>
            <div className="form-group">
              <label>Advance Paid (₹)</label>
              <input
                type="number"
                name="advanceAmount"
                value={formData.advanceAmount}
                onChange={handleChange}
                placeholder="₹ 0"
                min="0"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Payment Status</label>
            <select name="paymentStatus" value={formData.paymentStatus} onChange={handleChange}>
              <option value="advance">Advance Paid</option>
              <option value="full">Fully Paid</option>
            </select>
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Any additional notes..."
            />
          </div>

          <button type="submit" className="btn-primary">
            {editingBooking ? 'Update Booking' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default BookingModal
