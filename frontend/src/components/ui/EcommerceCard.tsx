import React from 'react'

interface EcommerceCardProps {
  children: React.ReactNode
  className?: string
  hoverEffect?: boolean
  shadow?: 'sm' | 'md' | 'lg'
  border?: boolean
}

const EcommerceCard: React.FC<EcommerceCardProps> = ({
  children,
  className = '',
  hoverEffect = true,
  shadow = 'md',
  border = true
}) => {
  const baseClasses = 'rounded-xl bg-white transition-all duration-300'
  
  const shadowClasses = {
    sm: 'shadow-sm',
    md: 'shadow-lg',
    lg: 'shadow-xl'
  }
  
  const borderClasses = border ? 'border border-secondary-200' : ''
  const hoverClasses = hoverEffect ? 'hover:shadow-2xl hover:scale-105' : ''
  
  const classes = [
    baseClasses,
    shadowClasses[shadow],
    borderClasses,
    hoverClasses,
    className
  ].join(' ')

  return (
    <div className={classes}>
      {children}
    </div>
  )
}

export default EcommerceCard