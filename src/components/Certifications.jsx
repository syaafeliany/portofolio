"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ExternalLink } from "lucide-react"
import Modal from "./ui/Modal"
import Reveal from "./Reveal"
import useReducedMotionSafe from "@/hooks/useReducedMotionSafe"

const certificates = [
  {
    name: "IBM Granite Models for Software Development",
    issuer: "IBM SkillsBuild",
    date: "Oct 2025",
    file: "/certificate/ibm-granite-models.pdf",
    type: "pdf",
  },
  {
    name: "Code Generation and Optimization Using IBM Granite",
    issuer: "IBM SkillsBuild",
    date: "Oct 2025",
    file: "/certificate/ibm-granite-codegen.pdf",
    type: "pdf",
  },
  {
    name: "Use Generative AI for Software Development",
    issuer: "IBM SkillsBuild",
    date: "Oct 2025",
    file: "/certificate/ibm-genai-software-dev.pdf",
    type: "pdf",
  },
  {
    name: "Guide to Learn Python with AI",
    issuer: "DQLab",
    date: "Jan 2025",
    file: "/certificate/dqlab-python-ai.pdf",
    type: "pdf",
  },
  {
    name: "Digital Innovation Bootcamp 2026 — Safety Hazard",
    issuer: "Mattel PTMI",
    date: "2026",
    file: "/certificate/ptmi sertif.jpeg",
    type: "image",
  },
  {
    name: "Python Fundamental for Data Science",
    issuer: "DQLab",
    date: "Jan 2025",
    file: "/certificate/dqlab-python-fundamental.pdf",
    type: "pdf",
  },
  {
    name: "Making Design System (Figma for UI/UX Design)",
    issuer: "MySkill",
    date: "Feb 2025",
    file: "/certificate/myskill-design-system.pdf",
    type: "pdf",
  },
  {
    name: "AI Fundamentals",
    issuer: "Coursera",
    date: "",
    file: "/certificate/coursera-ai-fundamentals.pdf",
    type: "pdf",
  },
]

function PdfPreview({ src, alt, scale = 1, lazy = true, className = "" }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!lazy) {
      // Defer one tick so React strict-mode's double effect cannot start two
      // renders on the same canvas at once (which leaves the modal blank).
      const timer = window.setTimeout(() => setVisible(true), 0)
      return () => window.clearTimeout(timer)
    }

    const element = wrapRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: "300px" }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [lazy])

  useEffect(() => {
    if (!visible) return

    let cancelled = false

    async function renderPdf() {
      try {
        const pdfjs = await import("pdfjs-dist/build/pdf.mjs")
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs"

        const loadingTask = pdfjs.getDocument(src)
        const pdf = await loadingTask.promise

        try {
          const page = await pdf.getPage(1)
          const canvas = canvasRef.current
          if (!canvas || cancelled) return

          await new Promise((resolve) => window.setTimeout(resolve, 0))
          if (cancelled) return

          const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
          const viewport = page.getViewport({ scale: scale * dpr })
          canvas.width = Math.floor(viewport.width)
          canvas.height = Math.floor(viewport.height)

          const context = canvas.getContext("2d")
          await page.render({ canvasContext: context, viewport }).promise
        } finally {
          pdf.destroy()
        }
      } catch {
        if (!cancelled) setFailed(true)
      }
    }

    renderPdf()

    return () => {
      cancelled = true
    }
  }, [visible, src, scale])

  return (
    <div ref={wrapRef} className={`cert-thumb ${className}`}>
      {failed ? (
        <span className="px-4 text-center text-xs font-medium text-[#47073C]/60">
          Preview unavailable
        </span>
      ) : (
        <canvas ref={canvasRef} role="img" aria-label={alt} />
      )}
    </div>
  )
}

function CertModal({ certificate, onClose }) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (certificate) setActive(certificate)
  }, [certificate])

  return (
    <Modal open={!!certificate} onClose={onClose} labelledBy="cert-modal-title">
      {active && (
        <div className="p-4 sm:p-6">
          <h3
            id="cert-modal-title"
            className="pr-12 text-lg font-semibold leading-tight text-[#47073C] sm:text-xl"
          >
            {active.name}
          </h3>
          <p className="mt-1 text-sm text-[#47073C]/70">
            {active.issuer}
            {active.date ? ` · ${active.date}` : ""}
          </p>

          <div className="mt-4 overflow-hidden rounded-xl border border-[#47073C]/10 bg-white">
            {active.type === "image" ? (
              <img
                src={active.file}
                alt={active.name}
                className="mx-auto max-h-[65vh] w-auto max-w-full object-contain"
              />
            ) : (
              <PdfPreview
                src={active.file}
                alt={active.name}
                scale={2}
                lazy={false}
                className="max-h-[65vh] w-full"
              />
            )}
          </div>

          <div className="mt-4 flex justify-end">
            <a
              href={active.file}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#47073C] px-5 py-2.5 text-sm font-semibold text-[#EFE9E7] transition hover:bg-[#5A174E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47073C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F4F2]"
            >
              Open file
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </Modal>
  )
}

export default function Certifications() {
  const [selected, setSelected] = useState(null)
  const closeModal = useCallback(() => setSelected(null), [])
  const reduce = useReducedMotionSafe()
  const galleryRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ["start start", "end end"],
  })

  return (
    <div className="mt-20">
      <Reveal>
        <span className="inline-flex rounded-full bg-[#B6DEE8] px-6 py-3 text-[17px] font-semibold text-[#47073C] shadow-[0_12px_30px_rgba(26,2,22,0.18)] ring-1 ring-[#47073C]/25 sm:text-[19px]">
          Certifications &amp; Achievements
        </span>
      </Reveal>

      <div ref={galleryRef} className="certificates-stage mt-8">
        <div className="certificates-grid relative min-h-[1100px]">
        {certificates.map((certificate, index) => {
          const enterStart = (index / certificates.length) * 0.82
          const enterEnd = enterStart + 0.07
          const progress = useTransform(scrollYProgress, [enterStart, enterEnd], [0, 1])
          const opacity = useTransform(scrollYProgress, [enterStart, enterEnd, 1], [0, 1, 1])
          
          const scatterOffsets = [
            { x: 0, y: 0 },
            { x: 12, y: -15 },
            { x: -8, y: 8 },
            { x: 18, y: -5 },
            { x: -14, y: 12 },
            { x: 6, y: -10 },
            { x: -20, y: 6 },
            { x: 10, y: -8 },
          ]
          const scatter = scatterOffsets[index] || { x: 0, y: 0 }
          const x = useTransform(progress, [0, 1], [index % 2 === 0 ? -360 : 360, scatter.x])
          const y = useTransform(progress, [0, 1], [-480, scatter.y])
          const rotate = useTransform(progress, [0, 1], [index % 2 === 0 ? -22 : 22, 0])
          
          return (
          <motion.div
            key={certificate.file}
            style={
              reduce
                ? undefined
                : {
                    opacity,
                    x,
                    y,
                    rotate,
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    paddingTop: "2rem",
                  }
            }
          >
            <button
              type="button"
              onClick={() => setSelected(certificate)}
              className="cert-card group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47073C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#B6DEE8]"
              aria-label={`Open certificate ${certificate.name}`}
            >
              {certificate.type === "image" ? (
                <div className="cert-thumb">
                  <img
                    src={certificate.file}
                    alt={certificate.name}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ) : (
                <PdfPreview src={certificate.file} alt={certificate.name} />
              )}

              <div className="px-2 pb-2 pt-3">
                <p className="text-[13px] font-semibold leading-5 text-[#47073C]">
                  {certificate.name}
                </p>
                <p className="mt-1 text-[11px] text-[#47073C]/65">
                  {certificate.issuer}
                  {certificate.date ? ` · ${certificate.date}` : ""}
                </p>
              </div>
            </button>
          </motion.div>
          )
        })}
        </div>
      </div>

      <CertModal certificate={selected} onClose={closeModal} />
    </div>
  )
}
