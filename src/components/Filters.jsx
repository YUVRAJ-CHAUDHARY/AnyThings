import React from 'react'
import { categories, locations } from '../data/providers'

export default function Filters({ filters, setFilters }) {
  const update = (key, value) => setFilters(prev => ({ ...prev, [key]: value }))

  return (
    <div className="card filters-grid">
      <div>
        <label className="label">Category</label>
        <select className="input" value={filters.category} onChange={(e) => update('category', e.target.value)}>
          <option value="">All Services</option>
          {categories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="label">Location</label>
        <select className="input" value={filters.location} onChange={(e) => update('location', e.target.value)}>
          <option value="">All Locations</option>
          {locations.map(l => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="label">Max Rate/hour (₹)</label>
        <input
          type="number"
          min="0"
          className="input"
          value={filters.maxRate}
          onChange={(e) => update('maxRate', e.target.value)}
          placeholder="e.g., 600"
        />
      </div>

      <div>
        <label className="label">Experience</label>
        <select className="input" value={filters.experience} onChange={(e) => update('experience', e.target.value)}>
          <option value="">Any Experience</option>
          <option value="1-3">1-3 years</option>
          <option value="4-6">4-6 years</option>
          <option value="7-10">7-10 years</option>
          <option value="10+">10+ years</option>
        </select>
      </div>
    </div>
  )
}


