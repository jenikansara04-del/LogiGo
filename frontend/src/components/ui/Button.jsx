import { motion } from 'framer-motion'

const base =
  'group relative inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-wide whitespace-nowrap transition-colors duration-200 focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-60'

const variants = {
  primary: 'bg-royal text-white shadow-glow hover:bg-royal-600',
  accent: 'bg-accent text-navy shadow-[0_12px_32px_-10px_rgb(245_158_11_/_0.6)] hover:bg-[#fbb024]',
  outline: 'border border-slate-300 bg-white text-navy hover:border-navy hover:bg-surface',
  light: 'border border-white/25 bg-white/5 text-white backdrop-blur hover:border-white/50 hover:bg-white/10',
  dark: 'bg-navy text-white hover:bg-navy-800',
}

const sizes = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-sm',
  lg: 'h-14 px-7 text-[0.95rem]',
  xl: 'h-14 px-5 text-sm xl:px-6',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  leadingIcon: LeadingIcon,
  className = '',
  children,
  type = 'button',
  ...rest
}) {
  return (
    <motion.button
      type={type}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {LeadingIcon && <LeadingIcon className="size-[18px] shrink-0" aria-hidden="true" />}
      {children}
      {Icon && (
        <Icon
          className="size-[18px] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </motion.button>
  )
}
