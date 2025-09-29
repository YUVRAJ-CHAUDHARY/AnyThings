import React, { useEffect, useState } from 'react'
import { getBookings, clearBookings } from '../data/bookings'
import Card from '../components/Card'
import Button from '../components/Button'

export default function BookingHistory() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setBookings(getBookings())
      setLoading(false)
    }, 500)
  }, [])

  const reset = () => {
    clearBookings()
    setBookings([])
  }

  if (loading) {
    return (
      <div className="container-page" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
        <div className="text-center">
          <div className="loading-spinner">
            <div className="spinner spinner-lg"></div>
          </div>
          <p style={{ marginTop: '1rem', color: '#6b7280' }}>Loading your bookings...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container-page" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div className="history-header">
        <h2 className="history-title">Your Bookings</h2>
        {bookings.length > 0 && (
          <Button 
            variant="outline" 
            size="small"
            onClick={reset}
            className="clear-button"
          >
            Clear All
          </Button>
        )}
      </div>

      <div className="history-grid">
        {bookings.length === 0 ? (
          <Card variant="outlined" className="text-center">
            <div style={{ padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📅</div>
              <h3>No Bookings Yet</h3>
              <p style={{ color: '#6b7280', marginTop: '0.5rem' }}>
                Go to Home to book a service provider.
              </p>
            </div>
          </Card>
        ) : (
          bookings.map((b, index) => (
            <Card 
              key={b.id} 
              variant="elevated" 
              className="slide-in-up" 
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="booking-item">
                <div className="booking-info">
                  <h4>{b.providerName} — {b.service}</h4>
                  <div className="booking-meta">{b.location} • ₹{b.rate}/hr</div>
                </div>
                <div className="booking-date">{new Date(b.createdAt).toLocaleString()}</div>
              </div>
              <div className="booking-details">Booked by {b.customerName} for {b.date} at {b.time}</div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}


