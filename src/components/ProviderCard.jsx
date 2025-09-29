import React from 'react'
import { Link } from 'react-router-dom'

export default function ProviderCard({ provider, onBook }) {
  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{provider.name}</h3>
          <p className="text-sm text-gray-600">{provider.service} • {provider.experience}</p>
        </div>
        <div className="text-right">
          <div className="text-yellow-500">{'★'.repeat(Math.round(provider.rating))} <span className="text-gray-700 text-sm">({provider.rating.toFixed(1)})</span></div>
          <div className="text-sm text-gray-600">{provider.location}</div>
        </div>
      </div>
      <p className="text-gray-700 line-clamp-2">{provider.bio}</p>
      <div className="flex items-center justify-between pt-2">
        <div className="text-gray-900 font-medium">₹{provider.rate}/hr</div>
        <div className="flex items-center gap-2">
          <Link to={`/provider/${provider.id}`} className="text-primary hover:underline">View Profile</Link>
          <button className="btn-primary" onClick={() => onBook(provider)}>Book Now</button>
        </div>
      </div>
    </div>
  )
}


