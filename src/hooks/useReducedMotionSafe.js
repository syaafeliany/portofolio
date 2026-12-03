"use client"

import { useEffect, useState } from "react"

/**
 * SSR-safe reduced-motion preference.
 *
 * Framer Motion's useReducedMotion can return a different value during
 * hydration, which makes conditional styles/rendering mismatch the server
 * HTML. This hook starts with `false` on both the server and the first client
 * render, then reads the media query after mount.
 */
export default function useReducedMotionSafe() {
  const [reduce, setReduce] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")

    const update = () => setReduce(query.matches)
    update()

    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  return reduce
}
