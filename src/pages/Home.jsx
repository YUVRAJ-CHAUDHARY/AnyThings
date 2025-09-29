import React, { useMemo, useState } from 'react'
import { providers as allProviders } from '../data/providers'
import SearchBar from '../components/SearchBar'
import Filters from '../components/Filters'
import ProviderCard from '../components/ProviderCard'
import BookingModal from '../components/BookingModal'

export default function Home() {
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState({ category: '', location: '', maxRate: '', experience: '' })
  const [bookingFor, setBookingFor] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allProviders.filter(p => {
      const matchesQuery = !q || p.name.toLowerCase().includes(q) || p.service.toLowerCase().includes(q)
      const byCategory = !filters.category || p.service === filters.category
      const byLocation = !filters.location || p.location === filters.location
      const byRate = !filters.maxRate || p.rate <= Number(filters.maxRate)
      
      // Experience filtering
      let byExperience = true
      if (filters.experience) {
        const expYears = parseInt(p.experience)
        switch (filters.experience) {
          case '1-3':
            byExperience = expYears >= 1 && expYears <= 3
            break
          case '4-6':
            byExperience = expYears >= 4 && expYears <= 6
            break
          case '7-10':
            byExperience = expYears >= 7 && expYears <= 10
            break
          case '10+':
            byExperience = expYears >= 10
            break
          default:
            byExperience = true
        }
      }
      
      return matchesQuery && byCategory && byLocation && byRate && byExperience
    })
  }, [query, filters])

  return (
    <div className="home-page">
      {/* Hero Section with Gradient Background */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-pattern"></div>
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">⭐</span>
            <span>Trusted by 1000+ customers</span>
          </div>
          <h1 className="hero-title">
            Find <span className="gradient-text">trusted</span> local service providers
          </h1>
          <p className="hero-subtitle">
            Connect with skilled professionals in your area. Quality services, reliable professionals, easy booking.
          </p>
          <div className="search-section">
            <SearchBar query={query} setQuery={setQuery} onSearch={() => {}} />
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Service Providers</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">4.8★</div>
              <div className="stat-label">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container-page">
          <h2 className="section-title">Popular Services</h2>
          <div className="services-grid">
            {['Plumber', 'Electrician', 'Carpenter', 'House Cleaning', 'Painter', 'Gardener', 'AC Repair', 'Beauty Services'].map((service, index) => (
              <div key={service} className="service-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="service-icon">
                  {service === 'Plumber' && '🔧'}
                  {service === 'Electrician' && '⚡'}
                  {service === 'Carpenter' && '🔨'}
                  {service === 'House Cleaning' && '🧹'}
                  {service === 'Painter' && '🎨'}
                  {service === 'Gardener' && '🌱'}
                  {service === 'AC Repair' && '❄️'}
                  {service === 'Beauty Services' && '💄'}
                </div>
                <h3 className="service-name">{service}</h3>
                <p className="service-count">
                  {allProviders.filter(p => p.service === service).length} providers
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters and Results Section */}
      <section className="results-section">
        <div className="container-page">
          <div className="filters-section">
            <Filters filters={filters} setFilters={setFilters} />
          </div>

          <div className="results-header">
            <h2 className="results-title">
              {filtered.length} {filtered.length === 1 ? 'Provider' : 'Providers'} Found
            </h2>
            <div className="results-sort">
              <select className="sort-select">
                <option value="rating">Sort by Rating</option>
                <option value="rate">Sort by Price</option>
                <option value="name">Sort by Name</option>
              </select>
            </div>
          </div>

          <div className="providers-grid">
            {filtered.map((p, index) => (
              <ProviderCard 
                key={p.id} 
                provider={p} 
                onBook={setBookingFor}
                style={{ animationDelay: `${index * 0.1}s` }}
              />
            ))}
            {filtered.length === 0 && (
              <div className="no-results">
                <div className="no-results-icon">🔍</div>
                <h3>No providers found</h3>
                <p>Try adjusting your filters or search terms</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <BookingModal open={!!bookingFor} onClose={() => setBookingFor(null)} provider={bookingFor} onBooked={() => {}} />
    </div>
  )
}


