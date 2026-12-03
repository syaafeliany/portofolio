"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import useReducedMotionSafe from "@/hooks/useReducedMotionSafe"

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("home")
  const [menuOpen, setMenuOpen] = useState(false)
  const reduce = useReducedMotionSafe()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)

      const probe = window.innerHeight * 0.35
      let current = "home"

      for (const item of navItems) {
        const element = document.getElementById(item.id)
        if (!element) continue
        if (element.getBoundingClientRect().top <= probe) current = item.id
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (nearBottom) current = "contact"

      setActive(current)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false)
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [menuOpen])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (!element) return
    element.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-250 ${
        menuOpen
          ? "border-b border-[#B6DEE8]/15 bg-[#47073C]/80 backdrop-blur-xl"
          : scrolled
            ? "border-b border-white/8 bg-[#47073C]/45 backdrop-blur-xl"
            : ""
      }`}
      style={scrolled && !menuOpen ? { WebkitBackdropFilter: "blur(12px)", backdropFilter: "blur(12px)" } : undefined}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#47073C] via-[#47073C]/70 to-transparent transition-opacity duration-300 ${
          menuOpen ? "opacity-0" : "opacity-100 lg:opacity-0"
        }`}
      />

      <div className="container-page relative flex h-[72px] items-center justify-center">
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                aria-current={isActive ? "true" : undefined}
                className={`group relative flex items-baseline gap-1.5 text-[16px] italic tracking-wide transition-colors ${
                  isActive
                    ? "text-[#B6DEE8]"
                    : "text-[#EFE9E7]/85 hover:text-[#EFE9E7]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`text-[13px] not-italic ${
                    isActive ? "text-[#B6DEE8]" : "text-[#B6DEE8]/60"
                  }`}
                >
                  //
                </span>
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-[#B6DEE8] transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </button>
            )
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="absolute right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#B6DEE8]/40 text-[#EFE9E7] transition hover:border-[#B6DEE8] hover:bg-[#B6DEE8]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6DEE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#47073C] sm:right-8 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={reduce ? {} : { height: "auto", opacity: 1 }}
            exit={reduce ? {} : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-[#B6DEE8]/10 bg-[#47073C]/95 backdrop-blur-xl md:hidden"
          >
            <div className="container-page flex flex-col py-3">
              {navItems.map((item) => {
                const isActive = active === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex items-baseline gap-2 rounded-lg px-3 py-3 text-left text-lg italic transition-colors ${
                      isActive
                        ? "bg-[#B6DEE8]/10 text-[#B6DEE8]"
                        : "text-[#EFE9E7]/85 hover:bg-[#B6DEE8]/5 hover:text-[#EFE9E7]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`text-sm not-italic ${
                        isActive ? "text-[#B6DEE8]" : "text-[#B6DEE8]/60"
                      }`}
                    >
                      //
                    </span>
                    {item.label}
                  </button>
                )
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
