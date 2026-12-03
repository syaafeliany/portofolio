"use client"

import { ArrowUp } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
  }

  return (
    <footer className="border-t border-[#B6DEE8]/10 bg-[#2E0327] py-8">
      <div className="container-page flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="text-[13px] text-[#EFE9E7]/70">
          © {currentYear} Resya Anugerah Feliany
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 rounded-full border border-[#B6DEE8]/30 px-4 py-2 text-[12px] font-medium text-[#EFE9E7]/80 transition hover:border-[#B6DEE8] hover:text-[#B6DEE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6DEE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2E0327]"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  )
}
