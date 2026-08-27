import './Header.css'

function Header({ onAddBooking }) {
  return (
    <header className="header">
      <div className="header-left">
        <div className="header-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M3 21h18" />
            <path d="M5 21V7l8-4v18" />
            <path d="M19 21V11l-6-4" />
            <path d="M9 9v.01" />
            <path d="M9 12v.01" />
            <path d="M9 15v.01" />
            <path d="M9 18v.01" />
          </svg>
        </div>
        <div className="header-text">
          <h1>Hall Booking Manager</h1>
          <p className="header-subtitle">Manage your venue bookings</p>
        </div>
      </div>
      
      <button className="fab-button" onClick={onAddBooking} title="New Booking">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    </header>
  )
}

export default Header
