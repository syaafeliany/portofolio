"use client"

import { motion } from "framer-motion"
import useReducedMotionSafe from "@/hooks/useReducedMotionSafe"

export default function DenimReveal({
  src,
  className = "",
  from = "left",
  loading = "lazy",
  style,
}) {
  const reduce = useReducedMotionSafe()
  const offset = from === "right" ? 72 : -72

  return (
    <motion.img
      src={src}
      alt=""
      aria-hidden="true"
      loading={loading}
      decoding="async"
      initial={reduce ? false : { opacity: 0, x: offset, scale: 0.94 }}
      whileInView={reduce ? {} : { opacity: 1, x: 0, scale: 1 }}
      viewport={{ amount: 0.2, once: false }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={style}
      className={className}
    />
  )
}
