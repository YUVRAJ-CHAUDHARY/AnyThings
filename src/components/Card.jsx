import React from 'react'

export default function Card({ 
  children, 
  variant = 'default', 
  interactive = false, 
  className = '',
  ...props 
}) {
  const baseClasses = 'card'
  const variantClasses = {
    default: 'card-default',
    elevated: 'card-elevated',
    outlined: 'card-outlined'
  }

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${interactive ? 'interactive' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

