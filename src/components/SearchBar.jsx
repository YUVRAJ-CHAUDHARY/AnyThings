import React from 'react'
import Button from './Button'

export default function SearchBar({ query, setQuery, onSearch, loading = false }) {
  return (
    <div className="search-container">
      <input
        className="input search-input focus-ring"
        placeholder="Search by provider or category (e.g., Plumber)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSearch?.()}
      />
      <Button 
        variant="primary" 
        onClick={onSearch}
        loading={loading}
        className="hover-lift"
      >
        Search
      </Button>
    </div>
  )
}


