import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

// Fades a block up as it enters the viewport. Renders a plain div when the visitor prefers reduced motion.
export const Reveal = ({ as = 'div', delay = 0, className, children, ...rest }) => {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  if (reduce) {
    const Plain = as
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    )
  }
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
