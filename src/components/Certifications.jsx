"use client"

import { useEffect, useState, useRef } from "react"
import { motion } from "framer-motion"
import { Award, BadgeCheck, Calendar, Sparkles } from "lucide-react"
import AOS from "aos"

const certifications = [
  {
    name: "Code Generation and Optimization Using IBM Granite",
    issuer: "IBM SkillsBuild",
    date: "Oct 2025",
    image: "/certificate/ibm-granite-codegen.pdf",
  },
  {
    name: "Use Generative AI for Software Development",
    issuer: "IBM SkillsBuild",
    date: "Oct 2025",
    image: "/certificate/ibm-genai-software-dev.pdf",
  },
  {
    name: "IBM Granite Models for Software Development",
    issuer: "IBM SkillsBuild",
    date: "Oct 2025",
    image: "/certificate/ibm-granite-models.pdf",
  },
  {
    name: "Making Design System (Figma for UI/UX Design)",
    issuer: "MySkill",
    date: "Feb 2025",
    image: "/certificate/myskill-design-system.pdf",
  },
  {
    name: "Python Fundamental for Data Science",
    issuer: "DQLab",
    date: "Jan 2025",
    image: "/certificate/dqlab-python-fundamental.pdf",
  },
  {
    name: "Guide to Learn Python with AI",
    issuer: "DQLab",
    date: "Jan 2025",
    image: "/certificate/dqlab-python-ai.pdf",
  },
  {
    name: "AI Fundamentals",
    issuer: "Coursera",
    date: "",
    image: "/certificate/coursera-ai-fundamentals.pdf",
  },
]

// Generic fallback SVG (data URI) jika PDF tidak ditemukan
const FALLBACK_THUMB =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'><rect width='800' height='600' fill='#202a3e'/><rect x='24' y='24' width='752' height='552' fill='none' stroke='#000000' stroke-width='2' rx='12'/><text x='400' y='300' font-family='Lexend, Segoe UI, sans-serif' font-size='28' font-weight='700' fill='#6ae4ff' text-anchor='middle'>Certificate</text><text x='400' y='340' font-family='Source Sans Pro, Segoe UI, sans-serif' font-size='15' fill='#cdd0d6' text-anchor='middle' letter-spacing='2'>PREVIEW UNAVAILABLE</text></svg>`
  )

function CertThumb({ src, alt }) {
  const canvasRef = useRef(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function renderPdf() {
      try {
        const pdfjs = await import("pdfjs-dist/build/pdf.mjs")
        // Set worker path (CDN matching installed version)
        pdfjs.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs`
        const loadingTask = pdfjs.getDocument(src)
        const pdf = await loadingTask.promise
        const page = await pdf.getPage(1)
        const canvas = canvasRef.current
        if (!canvas || cancelled) return
        const ctx = canvas.getContext("2d")
        // Render at 1.4x scale for crispness
        const scale = 1.4
        const viewport = page.getViewport({ scale })
        canvas.width = viewport.width
        canvas.height = viewport.height
        await page.render({ canvasContext: ctx, viewport }).promise
      } catch (e) {
        if (!cancelled) setError(true)
      }
    }
    renderPdf()
    return () => {
      cancelled = true
    }
  }, [src])

  if (error) {
    return (
      <img
        src={FALLBACK_THUMB}
        alt={alt}
        className="w-full h-full object-cover"
      />
    )
  }

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
  )
}

const Certifications = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    })
  }, [])

  return (
    <section
      id="certifications"
      className="relative py-[80px] bg-[#17202e] overflow-hidden"
    >
      <div className="absolute bottom-0 left-[-20%] w-[60vw] h-[50vh] bg-horizon-glow opacity-12 blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px] w-full px-5 sm:px-8 lg:px-12">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 max-w-[680px]"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <Award className="h-4 w-4 text-[#6ae4ff]" strokeWidth={2} />
            <span
              className="text-[12px] uppercase tracking-wider text-[#6ae4ff]"
              style={{ fontFamily: "var(--font-source-sans-pro)" }}
            >
              Certifications
            </span>
          </div>
          <h2
            className="text-[28px] sm:text-[36px] lg:text-[56px] font-bold text-white tracking-[-0.036em] leading-[1.2] mb-5"
            style={{ fontFamily: "var(--font-lexend)" }}
          >
            Credentials backed by{" "}
            <span className="text-[#6ae4ff]">verifiable proof</span>.
          </h2>
          <p
            className="text-[16px] sm:text-[18px] text-[#cdd0d6] leading-[1.57] tracking-[-0.036em]"
            style={{ fontFamily: "var(--font-lexend)" }}
          >
            Professional certifications and courses completed to sharpen my
            skills in AI, software development, and design.
          </p>
        </motion.div>

        {/* Certification grid — 4 columns, 2 rows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              viewport={{ once: true }}
              data-aos="fade-up"
              data-aos-delay={index * 80}
              className="hairline-card overflow-hidden flex flex-col group"
            >
              {/* Certificate thumbnail */}
              <div className="relative overflow-hidden border-b border-black/60">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#17202e]">
                  <CertThumb src={cert.image} alt={cert.name} />
                </div>
                <span className="absolute top-3 left-3 inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#6ae4ff]/50 bg-[#17202e]/70 backdrop-blur-sm text-[#6ae4ff]">
                  <BadgeCheck className="h-4 w-4" strokeWidth={2} />
                </span>
                {cert.date && (
                  <span
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-[80px] bg-[#17202e]/70 backdrop-blur-sm px-2.5 py-1 text-[11px] text-[#cdd0d6]"
                    style={{ fontFamily: "var(--font-source-sans-pro)" }}
                  >
                    <Calendar className="h-3 w-3 text-[#6ae4ff]" strokeWidth={2} />
                    {cert.date}
                  </span>
                )}
              </div>

              <div className="p-5 flex flex-col flex-grow">
                <h3
                  className="text-[15px] sm:text-[16px] font-semibold text-white mb-3 tracking-[-0.02em] leading-[1.4] flex-grow"
                  style={{ fontFamily: "var(--font-lexend)" }}
                >
                  {cert.name}
                </h3>

                {/* Issuer chain badge */}
                <div className="flex items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-[80px] border border-[#6ae4ff]/40 bg-transparent px-3 py-1 text-[12px] text-[#6ae4ff]"
                    style={{ fontFamily: "var(--font-source-sans-pro)" }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6ae4ff]" />
                    {cert.issuer}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Placeholder tile — completes the 4x2 grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: certifications.length * 0.08 }}
            viewport={{ once: true }}
            data-aos="fade-up"
            data-aos-delay={certifications.length * 80}
            className="hairline-card p-5 flex flex-col items-center justify-center text-center min-h-[220px]"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#6ae4ff]/40 text-[#6ae4ff] mb-4">
              <Sparkles className="h-4 w-4" strokeWidth={2} />
            </span>
            <h3
              className="text-[14px] font-semibold text-white mb-1 tracking-[-0.02em] leading-[1.4]"
              style={{ fontFamily: "var(--font-lexend)" }}
            >
              More in progress
            </h3>
            <p
              className="text-[12px] text-[#cdd0d6]"
              style={{ fontFamily: "var(--font-source-sans-pro)" }}
            >
              Continuously learning
            </p>
          </motion.div>
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <div className="inline-flex items-center gap-2 text-[14px] text-[#cdd0d6]">
            <Sparkles className="h-4 w-4 text-[#6ae4ff]" strokeWidth={2} />
            <span style={{ fontFamily: "var(--font-lexend)" }}>
              Continuously learning — more in progress.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Certifications
