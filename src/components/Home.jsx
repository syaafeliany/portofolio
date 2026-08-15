"use client"

import { useEffect } from "react"
import { motion } from "framer-motion"
import {
  ArrowRight,
  ArrowDown,
  Github,
  Linkedin,
  Mail,
  Code2,
  Rocket,
  Award,
  Cpu,
  Download,
} from "lucide-react"
import AOS from "aos"
import "aos/dist/aos.css"

const stats = [
  {
    icon: Code2,
    label: "Years coding",
    value: "2,5+",
    caption: "React · Next.js · FastAPI",
  },
  {
    icon: Rocket,
    label: "Projects shipped",
    value: "04",
    caption: "Fullstack · AI · Design",
  },
  {
    icon: Award,
    label: "Certifications",
    value: "07",
    caption: "IBM · Coursera · DQLab",
  },
  {
    icon: Cpu,
    label: "Technologies",
    value: "15+",
    caption: "TS · Python · SQL",
  },
]

const socials = [
  { icon: Github, href: "https://github.com/syaafeliany", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/resya-anugerah-feliany-265493381",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:anugerahfeliany@gmail.com", label: "Email" },
]

const MainHome = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    })
  }, [])

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#17202e] pt-[68px]"
    >
      {/* Horizon glow — single soft bloom, drifting */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[90vw] h-[70vh] bg-horizon-glow opacity-50 animate-bloom-drift rounded-full blur-[140px]" />
      </div>

      {/* Terminal grid overlay — subtle */}
      <div className="absolute inset-0 terminal-grid opacity-40 pointer-events-none" aria-hidden="true" />

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-b from-transparent to-[#17202e] pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1440px] w-full px-5 sm:px-8 lg:px-12">
        {/* Hero headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center font-bold text-white tracking-[-0.036em] leading-[1.05] mb-6"
          style={{
            fontFamily: "var(--font-open-sans)",
            fontSize: "clamp(38px, 8vw, 100px)",
          }}
        >
          I build digital
          <br className="hidden sm:block" />{" "}
          <span className="text-[#6ae4ff]">signal</span> in the dark.
        </motion.h1>

        {/* Sub-statement */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center text-[15px] sm:text-[17px] text-[#cdd0d6] max-w-[600px] mx-auto mb-10 leading-[1.6] tracking-[-0.02em]"
          style={{ fontFamily: "var(--font-open-sans)" }}
        >
          Informatics undergraduate with Artificial Intelgence concentration shipping fullstack web
          apps with React, Next.js, and FastAPI. Data-forward interfaces,
          terminal-grade detail.
        </motion.p>

        {/* CTA row — consistent pill style, only color differs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-8"
        >
          <button
            onClick={scrollToProjects}
            className="inline-flex items-center justify-center gap-2 rounded-[80px] px-6 py-3 text-[14px] font-semibold transition-all duration-200 w-full sm:w-auto"
            style={{
              fontFamily: "var(--font-open-sans)",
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
            View my work
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </button>
          <a
            href="/Resya Anugerah Feliany CV.pdf"
            download
            className="inline-flex items-center justify-center gap-2 rounded-[80px] px-6 py-3 text-[14px] font-semibold transition-all duration-200 w-full sm:w-auto border"
            style={{
              fontFamily: "var(--font-open-sans)",
              backgroundColor: "transparent",
              color: "#6ae4ff",
              borderColor: "#6ae4ff",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(106,228,255,0.1)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent"
            }}
          >
            Download CV
            <Download className="h-4 w-4" strokeWidth={2} />
          </a>
          <button
            onClick={scrollToContact}
            className="inline-flex items-center justify-center gap-2 rounded-[80px] px-6 py-3 text-[14px] font-semibold transition-all duration-200 w-full sm:w-auto border"
            style={{
              fontFamily: "var(--font-open-sans)",
              backgroundColor: "transparent",
              color: "#6ae4ff",
              borderColor: "#6ae4ff",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(106,228,255,0.1)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent"
            }}
          >
            Get in touch
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </motion.div>

        {/* Social ghost links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex justify-center gap-3 mb-14 sm:mb-16"
        >
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={s.label}
              className="inline-flex items-center justify-center w-10 h-10 rounded-[80px] border border-[#6ae4ff]/40 text-[#6ae4ff] hover:border-[#6ae4ff] hover:bg-[#6ae4ff]/10 transition-colors duration-200"
            >
              <s.icon className="h-[18px] w-[18px]" strokeWidth={2} />
            </a>
          ))}
        </motion.div>

        {/* Stat card row — dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
          data-aos="fade-up"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="hairline-card p-5 sm:p-6 flex flex-col"
            >
              <div className="flex items-center gap-2.5 mb-5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#6ae4ff]/40 text-[#6ae4ff]">
                  <stat.icon className="h-4 w-4" strokeWidth={2} />
                </span>
                <span
                  className="text-[11px] sm:text-[12px] text-[#cdd0d6] uppercase tracking-wider"
                  style={{ fontFamily: "var(--font-source-sans-pro)" }}
                >
                  {stat.label}
                </span>
              </div>

              <div
                className="text-[36px] sm:text-[40px] font-bold text-white leading-none tracking-[-0.036em] mb-3"
                style={{ fontFamily: "var(--font-open-sans)" }}
              >
                {stat.value}
              </div>

              <div
                className="text-[12px] text-[#cdd0d6] mt-auto"
                style={{ fontFamily: "var(--font-source-sans-pro)" }}
              >
                {stat.caption}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        onClick={scrollToProjects}
        aria-label="Scroll to projects"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 text-[#cdd0d6] hover:text-[#6ae4ff] transition-colors"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-5 w-5" strokeWidth={2} />
        </motion.div>
      </motion.button>
    </section>
  )
}

export default MainHome
