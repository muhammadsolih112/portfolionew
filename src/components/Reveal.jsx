import React, { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

// Measure a stationary wrapper so the animated child never moves its own trigger.
export default function Reveal({ children, className, side = 0 }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref, offset: ['start end', 'start 0.64']
  })
  const opacity = useTransform(scrollYProgress, [0, .75], [.12, 1])
  const y = useTransform(scrollYProgress, [0, 1], [50, 0])
  const x = useTransform(scrollYProgress, [0, 1], [side * 38, 0])
  const rotate = useTransform(scrollYProgress, [0, 1], [side * 3, 0])
  return <div ref={ref} className="relative min-w-0">
    <motion.div className={className} style={reduced ? {} : {opacity, y, x, rotate}}>
      {children}
    </motion.div>
  </div>
}
