import { useState, useEffect } from 'react'
import Header from './components/Header'
import MetricsGrid from './components/MetricsGrid'
import Calendar from './components/Calendar'
import BookingModal from './components/BookingModal'
import './App.css'

function App() {
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('hallBookings')
    return saved ? JSON.parse(saved) : []
  })
  
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState(null)
  const [editingBooking, setEditingBooking] = useState(null)

  useEffect(() => {
    localStorage.setItem('hallBookings', JSON.stringify(bookings))
  }, [bookings])

  const handleAddBooking = (bookingData) => {
    if (editingBooking) {
      setBookings(bookings.map(b => 
        b.id === editingBooking.id ? { ...bookingData, id: editingBooking.id } : b
      ))
      setEditingBooking(null)
    } else {
      const newBooking = {
        ...bookingData,
        id: Date.now(),
        createdAt: new Date().toISOString()
      }
      setBookings([...bookings, newBooking])
    }
    setIsModalOpen(false)
    setSelectedDate(null)
  }

  const handleEditBooking = (booking) => {
    setEditingBooking(booking)
    setSelectedDate(booking.date)
    setIsModalOpen(true)
  }

  const handleDeleteBooking = (id) => {
    if (confirm('Are you sure you want to delete this booking?')) {
      setBookings(bookings.filter(b => b.id !== id))
    }
  }

  const openModalWithDate = (date) => {
    setSelectedDate(date)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedDate(null)
    setEditingBooking(null)
  }

  return (
    <div className="app">
      <Header onAddBooking={() => openModalWithDate(null)} />
      
      <div className="dashboard-content">
        <MetricsGrid bookings={bookings} />
        <Calendar 
          bookings={bookings}
          onDateClick={openModalWithDate}
          onEditBooking={handleEditBooking}
          onDeleteBooking={handleDeleteBooking}
        />
      </div>

      {isModalOpen && (
        <BookingModal
          selectedDate={selectedDate}
          editingBooking={editingBooking}
          onSave={handleAddBooking}
          onClose={closeModal}
        />
      )}
    </div>
  )
}

export default App
