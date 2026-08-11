"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react"
import ShinyText from "@/components/ui/shiny-text"

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/syaafeliany",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/resya-anugerah-feliany-265493381",
      label: "LinkedIn",
    },
    {
      icon: Mail,
      href: "mailto:anugerahfeliany@gmail.com",
      label: "Email",
    },
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative bg-[#17202e] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[35vh] bg-horizon-glow opacity-10 blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px] w-full px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        {/* Top: wordmark + social */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 mb-10"
        >
          <button onClick={scrollToTop} className="flex items-center gap-2.5 group self-start">
            <span
              className="text-[24px] sm:text-[28px] leading-none text-white"
              style={{
                fontFamily: "var(--font-dancing-script)",
                letterSpacing: "0.01em",
              }}
            >
              Resya Anugrah Feliany
            </span>
          </button>

          <div className="flex items-center gap-3">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={link.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center w-10 h-10 rounded-[80px] border border-[#6ae4ff]/40 text-[#6ae4ff] hover:border-[#6ae4ff] hover:bg-[#6ae4ff]/10 transition-colors duration-200"
              >
                <link.icon className="h-[18px] w-[18px]" strokeWidth={2} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Bottom bar — copyright only */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.06]"
        >
          <ShinyText
            text={`© ${currentYear} Resya Anugrah Feliany`}
            disabled={false}
            speed={3}
            className="text-[12px]"
          />
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-[12px] text-[#cdd0d6] hover:text-[#6ae4ff] transition-colors"
            style={{ fontFamily: "var(--font-source-sans-pro)" }}
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
