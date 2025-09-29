import React, { useState } from 'react'

export default function RatingSystem({ rating, onRatingChange, interactive = false, size = 'medium' }) {
  const [hoverRating, setHoverRating] = useState(0)
  
  const sizeClasses = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg'
  }

  const handleClick = (value) => {
    if (interactive && onRatingChange) {
      onRatingChange(value)
    }
  }

  const handleMouseEnter = (value) => {
    if (interactive) {
      setHoverRating(value)
    }
  }

  const handleMouseLeave = () => {
    if (interactive) {
      setHoverRating(0)
    }
  }

  const displayRating = interactive ? (hoverRating || rating) : rating

  return (
    <div className={`rating-system ${sizeClasses[size]} ${interactive ? 'interactive' : ''}`}>
      {[1, 2, 3, 4, 5].map((value) => (
        <span
          key={value}
          className={`star ${value <= displayRating ? 'filled' : 'empty'} ${interactive ? 'clickable' : ''}`}
          onClick={() => handleClick(value)}
          onMouseEnter={() => handleMouseEnter(value)}
          onMouseLeave={handleMouseLeave}
        >
          ★
        </span>
      ))}
      {!interactive && (
        <span className="rating-text">({rating.toFixed(1)})</span>
      )}
    </div>
  )
}
