import React, { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { providers } from '../data/providers'
import BookingModal from '../components/BookingModal'
import Card from '../components/Card'
import Button from '../components/Button'
import RatingSystem from '../components/RatingSystem'

const dummyReviews = [
  { id: 1, user: 'Arjun', rating: 5, text: 'Great service and very professional!' },
  { id: 2, user: 'Meera', rating: 4, text: 'On time and helpful. Recommended.' },
  { id: 3, user: 'Rajesh', rating: 5, text: 'Excellent work quality and reasonable pricing.' },
]

const dummyJobs = [
  { id: 1, title: 'Kitchen sink repair', date: '2024-02-12' },
  { id: 2, title: 'Bathroom fitting installation', date: '2024-03-05' },
  { id: 3, title: 'Pipe replacement', date: '2024-01-20' },
]

export default function ProviderProfile() {
  const { id } = useParams()
  const provider = useMemo(() => providers.find(p => String(p.id) === String(id)), [id])
  const [open, setOpen] = useState(false)

  if (!provider) {
    return (
      <div className="container-page" style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
        <Card variant="outlined" className="text-center">
          <h2>Provider Not Found</h2>
          <p style={{ color: '#6b7280', marginTop: '0.5rem' }}>
            The provider you're looking for doesn't exist or has been removed.
          </p>
        </Card>
      </div>
    )
  }

  return (
    <div className="container-page" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div className="profile-grid">
        <Card variant="elevated" className="profile-main slide-in-left">
          <h2>{provider.name}</h2>
          <p className="profile-meta">{provider.service} • {provider.experience} • {provider.location}</p>
          <div className="profile-rating">
            <RatingSystem rating={provider.rating} size="medium" />
          </div>
          <p className="profile-bio">{provider.bio}</p>

          <div style={{ marginTop: '1.5rem' }}>
            <h3 className="section-title">Past Jobs</h3>
            <ul className="jobs-list">
              {dummyJobs.map(j => (
                <li key={j.id} className="job-item">{j.title} — <span className="job-date">{j.date}</span></li>
              ))}
            </ul>
          </div>
        </Card>

        <Card variant="elevated" className="profile-sidebar slide-in-right">
          <div className="rate-section">Rate</div>
          <div className="rate-amount">₹{provider.rate}<span className="rate-unit">/hr</span></div>
          <Button 
            variant="primary" 
            size="large"
            className="book-button hover-lift" 
            onClick={() => setOpen(true)}
          >
            Book Now
          </Button>

          <div className="reviews-section">
            <h3 className="section-title">Customer Reviews</h3>
            <div>
              {dummyReviews.map(r => (
                <div key={r.id} className="review-item hover-lift">
                  <div className="review-header">
                    <div className="review-user">{r.user}</div>
                    <RatingSystem rating={r.rating} size="small" />
                  </div>
                  <p className="review-text">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <BookingModal open={open} onClose={() => setOpen(false)} provider={provider} />
    </div>
  )
}


