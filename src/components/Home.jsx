"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react"
import DenimReveal from "./DenimReveal"
import useReducedMotionSafe from "@/hooks/useReducedMotionSafe"

const socials = [
  {
    icon: Github,
    href: "https://github.com/syaafeliany",
    label: "GitHub",
    external: true,
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/resya-anugerah-feliany-265493381",
    label: "LinkedIn",
    external: true,
  },
  {
    icon: Mail,
    href: "mailto:resyaafeliany@gmail.com",
    label: "Email",
  },
  {
    icon: Download,
    href: "/Resya Anugerah Feliany CV.pdf",
    label: "Download CV",
    download: true,
  },
]

export default function MainHome() {
  const reduce = useReducedMotionSafe()
  const { scrollY } = useScroll()

  const leftX = useTransform(scrollY, (value) => value * -0.18)
  const leftY = useTransform(scrollY, (value) => value * -0.08)
  const topX = useTransform(scrollY, (value) => value * -0.1)
  const topY = useTransform(scrollY, (value) => value * -0.04)
  const rightX = useTransform(scrollY, (value) => value * 0.18)
  const rightY = useTransform(scrollY, (value) => value * 0.1)

  const reveal = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
        }

  const scrollToWork = () => {
    document
      .getElementById("work")
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
  }

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 sm:pt-32"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <DenimReveal
          src="/assets/homebawahkanan.png"
          from="left"
          style={reduce ? undefined : { x: leftX, y: leftY }}
          className="absolute -left-20 -top-24 w-[min(78vw,620px)] rotate-180 opacity-95"
          loading="eager"
        />
        <DenimReveal
          src="/assets/homeataskiri.png"
          from="left"
          style={reduce ? undefined : { x: topX, y: topY }}
          className="absolute -left-10 -top-10 w-[min(55vw,440px)] opacity-30 mix-blend-screen"
          loading="eager"
        />
        <DenimReveal
          src="/assets/homebawahkanan.png"
          from="right"
          style={reduce ? undefined : { x: rightX, y: rightY }}
          className="absolute -bottom-24 -right-20 w-[min(68vw,540px)] opacity-95"
          loading="eager"
        />
      </div>

      <div className="container-page relative z-10 text-center">
        <motion.div {...reveal(0.05)} className="relative inline-block">
          <h1 className="font-script text-[clamp(4.5rem,13vw,9.5rem)] leading-[0.9] text-[#EFE9E7]">
            Portfolio
          </h1>
          <img
            src="/assets/homeporto.png"
            alt=""
            aria-hidden="true"
            className="absolute -right-8 -top-2 w-14 animate-float sm:-right-12 sm:w-20"
            loading="eager"
            decoding="async"
          />
        </motion.div>

        <motion.h2
          {...reveal(0.15)}
          className="mx-auto mt-6 max-w-4xl text-balance text-[clamp(1.4rem,2.6vw,2.2rem)] font-light leading-[1.3] tracking-[-0.02em] text-[#B6DEE8]"
        >
          Building digital experiences, one solution at a time.
        </motion.h2>

        <motion.p
          {...reveal(0.25)}
          className="mx-auto mt-6 max-w-3xl text-pretty text-[15px] leading-7 text-[#EFE9E7]/80 sm:text-[17px]"
        >
          I&apos;m Resya Feliany, a Web Developer passionate about creating functional,
          user-centered, and scalable digital experiences. I enjoy transforming ideas and
          business requirements into practical digital solutions through web development,
          system integration, and thoughtful interface design.
        </motion.p>

        <motion.div
          {...reveal(0.35)}
          className="mt-9 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-6"
        >
          <button
            type="button"
            onClick={scrollToWork}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#B6DEE8] px-7 py-3.5 text-[15px] font-semibold text-[#47073C] transition hover:bg-[#EFE9E7] hover:shadow-[0_12px_30px_rgba(182,222,232,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6DEE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#47073C] sm:w-auto"
          >
            view my work
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.external ? "_blank" : undefined}
                rel={social.external ? "noopener noreferrer" : undefined}
                download={social.download}
                aria-label={social.label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#EFE9E7]/40 text-[#EFE9E7] transition hover:border-[#B6DEE8] hover:bg-[#B6DEE8] hover:text-[#47073C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6DEE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#47073C]"
              >
                <social.icon className="h-[18px] w-[18px]" strokeWidth={2} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[#EFE9E7]/70 transition hover:text-[#B6DEE8]"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  )
}
