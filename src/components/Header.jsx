"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Certs", href: "#certifications" },
  { name: "Work", href: "#projects" },
  { name: "Contact", href: "#contact" },
]

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)

      // active section tracking
      const sections = ["home", "about", "certifications", "projects", "contact"]
      const offset = window.innerHeight * 0.35
      let current = "home"
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const top = el.getBoundingClientRect().top
          if (top - offset <= 0) current = id
        }
      }
      setActiveSection(current)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1440px] w-full px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-[68px] gap-4">
          {/* Wordmark — Plus Jakarta Sans Bold, white→cyan gradient */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            onClick={() => scrollToSection("#home")}
            className="flex items-center shrink-0 min-w-0"
          >
            <span
              className="text-[15px] sm:text-[18px] lg:text-[20px] leading-none font-bold tracking-[-0.02em] whitespace-nowrap truncate"
              style={{
                fontFamily: "var(--font-plus-jakarta)",
                background:
                  "linear-gradient(90deg, #ffffff 0%, #ffffff 55%, #6ae4ff 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Resya Anugerah Feliany
            </span>
          </motion.button>

          {/* Desktop Navigation — centered, // prefix style */}
          <motion.nav
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="hidden md:flex items-center gap-7 absolute left-1/2 -translate-x-1/2"
          >
            {navItems.map((item, index) => {
              const isActive = activeSection === item.href.replace("#", "")
              return (
                <motion.button
                  key={item.name}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + index * 0.06 }}
                  onClick={() => scrollToSection(item.href)}
                  className="text-[15px] font-medium tracking-wide transition-colors duration-200 flex items-baseline gap-1"
                  style={{
                    fontFamily: "var(--font-lexend)",
                    color: isActive ? "#ffffff" : "#cdd0d6",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.color = "#ffffff"
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.color = "#cdd0d6"
                  }}
                >
                  <span
                    className="text-[#6ae4ff] text-[14px] font-semibold"
                    style={{ opacity: isActive ? 1 : 0.5 }}
                  >
                    //
                  </span>
                  {item.name}
                </motion.button>
              )
            })}
          </motion.nav>

          {/* Right action — consistent pill */}
          <motion.button
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            onClick={() => scrollToSection("#contact")}
            className="hidden md:inline-flex items-center rounded-[80px] px-5 py-2.5 text-[14px] font-semibold transition-all duration-200 shrink-0"
            style={{
              fontFamily: "var(--font-lexend)",
              backgroundColor: "#ffffff",
              color: "#000000",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#6ae4ff"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#ffffff"
            }}
          >
            Let&apos;s talk
          </motion.button>

          {/* Mobile Menu Button (right) */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2 -mr-2 shrink-0"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden backdrop-blur-xl"
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace("#", "")
                return (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="text-left py-3 text-[16px] transition-colors duration-200 flex items-center gap-2"
                    style={{
                      fontFamily: "var(--font-lexend)",
                      color: isActive ? "#ffffff" : "#cdd0d6",
                    }}
                  >
                    <span
                      className="text-[#6ae4ff] text-[15px] font-semibold"
                      style={{ opacity: isActive ? 1 : 0.5 }}
                    >
                      //
                    </span>
                    {item.name}
                  </button>
                )
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Header
