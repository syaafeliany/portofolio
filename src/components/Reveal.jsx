"use client"

import { motion } from "framer-motion"
import useReducedMotionSafe from "@/hooks/useReducedMotionSafe"

export default function Reveal({ children, delay = 0, y = 24, className = "" }) {
  const reduce = useReducedMotionSafe()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
