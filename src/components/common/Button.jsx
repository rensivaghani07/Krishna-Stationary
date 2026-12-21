import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const VARIANTS = {
  primary:
    'bg-royal text-white hover:bg-royal-dark shadow-sm hover:shadow-md border border-transparent',
  orange:
    'bg-orange text-ink hover:bg-orange-dark shadow-sm hover:shadow-md border border-transparent font-semibold',
  green:
    'bg-green text-white hover:bg-green-dark shadow-sm hover:shadow-md border border-transparent',
  outline:
    'bg-white text-royal border border-royal/25 hover:border-royal hover:bg-cream-soft',
  outlineLight:
    'bg-white/10 text-white border border-white/35 hover:bg-white hover:text-royal backdrop-blur-sm',
  ghost:
    'bg-transparent text-royal hover:bg-cream-soft border border-transparent',
}

const SIZES = {
  sm: 'px-4 py-2 text-sm gap-1.5 rounded-full',
  md: 'px-6 py-3 text-sm sm:text-[15px] gap-2 rounded-full',
  lg: 'px-7 py-3.5 text-base gap-2.5 rounded-full',
}

const MotionLink = motion.create(Link)

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  type = 'button',
  onClick,
  disabled = false,
  ...rest
}) {
  const classes = `inline-flex items-center justify-center font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`

  const motionProps = {
    whileHover: disabled ? undefined : { y: -1.5 },
    whileTap: disabled ? undefined : { scale: 0.98 },
    transition: { type: 'spring', stiffness: 420, damping: 26 },
  }

  if (to) {
    return (
      <MotionLink to={to} className={classes} {...motionProps} {...rest}>
        {children}
      </MotionLink>
    )
  }

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps} {...rest}>
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...motionProps}
      {...rest}
    >
      {children}
    </motion.button>
  )
}
