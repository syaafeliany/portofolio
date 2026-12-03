"use client"

import { useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import useReducedMotionSafe from "@/hooks/useReducedMotionSafe"
import { X } from "lucide-react"

export default function Modal({ open, onClose, labelledBy, children, panelClassName = "" }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const reduce = useReducedMotionSafe()

  onCloseRef.current = onClose

  useEffect(() => {
    if (!open) return

    const previous = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60)

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault()
        onCloseRef.current?.()
        return
      }

      if (event.key !== "Tab" || !panelRef.current) return

      const focusable = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), video[controls], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", handleKeyDown)
      window.clearTimeout(focusTimer)
      if (previous && typeof previous.focus === "function") previous.focus()
    }
  }, [open])

  if (typeof document === "undefined") return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="absolute inset-0 bg-[#1A0216]/80 backdrop-blur-sm"
            onClick={() => onCloseRef.current?.()}
            aria-hidden="true"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            className={`modal-panel relative z-10 max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-[#F8F4F2] text-[#47073C] shadow-2xl ${panelClassName}`}
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 14 }}
            animate={reduce ? {} : { opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? {} : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => onCloseRef.current?.()}
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#47073C] text-[#EFE9E7] transition hover:bg-[#5A174E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47073C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F4F2]"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" />
            </button>

            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
