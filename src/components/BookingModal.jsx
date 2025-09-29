import React, { useState } from 'react'
import { addBooking } from '../data/bookings'
import Button from './Button'
import Card from './Card'

export default function BookingModal({ open, onClose, provider, onBooked }) {
  const [customerName, setCustomerName] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [success, setSuccess] = useState(null)
  const [loading, setLoading] = useState(false)

  if (!open) return null

  const submit = async () => {
    if (!customerName || !date || !time) return
    
    setLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const saved = addBooking({
      providerId: provider.id,
      providerName: provider.name,
      service: provider.service,
      location: provider.location,
      rate: provider.rate,
      customerName,
      date,
      time,
      createdAt: new Date().toISOString(),
    })
    
    setSuccess(saved)
    onBooked?.(saved)
    setLoading(false)
    
    setTimeout(() => {
      onClose?.()
      setSuccess(null)
      setCustomerName('')
      setDate('')
      setTime('')
    }, 2000)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content slide-in-down" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Book {provider?.name}</h3>
          <button className="modal-close clickable" onClick={onClose}>✕</button>
        </div>

        {success ? (
          <div className="success-message bounce">
            <div className="success-icon">✅</div>
            <div>
              <h4>Booking Confirmed!</h4>
              <p>Your booking has been saved. Check it in Booking History.</p>
            </div>
          </div>
        ) : (
          <div className="form-grid">
            <div>
              <label className="label">Your Name</label>
              <input 
                className="input focus-ring" 
                value={customerName} 
                onChange={(e) => setCustomerName(e.target.value)} 
                placeholder="Enter your name" 
              />
            </div>
            <div className="form-grid">
              <div>
                <label className="label">Date</label>
                <input 
                  type="date" 
                  className="input focus-ring" 
                  value={date} 
                  onChange={(e) => setDate(e.target.value)} 
                />
              </div>
              <div>
                <label className="label">Time Slot</label>
                <input 
                  type="time" 
                  className="input focus-ring" 
                  value={time} 
                  onChange={(e) => setTime(e.target.value)} 
                />
              </div>
            </div>
            <Button 
              variant="primary" 
              onClick={submit} 
              disabled={!customerName || !date || !time}
              loading={loading}
              className="hover-lift"
            >
              Confirm Booking
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}


