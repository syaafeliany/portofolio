"use client"

import { motion } from "framer-motion"
import useReducedMotionSafe from "@/hooks/useReducedMotionSafe"
import DenimReveal from "./DenimReveal"
import Reveal from "./Reveal"

const tags = [
  "Web Development",
  "Frontend & Backend Development",
  "UI Design",
  "Database Management",
]

export default function About() {
  const reduce = useReducedMotionSafe()

  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-28 lg:pb-44">
      <DenimReveal
        src="/assets/wavy.png"
        from="left"
        className="pointer-events-none absolute -bottom-2 -left-24 hidden w-[min(42vw,430px)] lg:block"
      />

      <div className="container-page relative z-10 grid items-center gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
        <Reveal>
          <div className="relative inline-block">
            <img
              src="/assets/aboutmebf.png"
              alt=""
              aria-hidden="true"
              className="absolute -top-9 left-0 w-10 animate-float-slow sm:-left-12 sm:-top-7 sm:w-14"
              loading="lazy"
              decoding="async"
            />
            <h2 className="font-script text-[clamp(2.5rem,4.6vw,3.6rem)] leading-none text-[#EFE9E7]">
              Hi, I&apos;m Resya!
            </h2>
          </div>

          <p className="mt-8 max-w-2xl text-[16px] leading-8 text-[#EFE9E7]/85 sm:text-[17px]">
            <strong className="font-semibold text-[#EFE9E7]">
              Informatics Undergraduate Student at President University
            </strong>{" "}
            and an aspiring <strong className="font-semibold text-[#EFE9E7]">Web Developer</strong>{" "}
            passionate about building functional, user-friendly digital experiences and turning
            ideas into practical technology solutions.
          </p>

          <p className="mt-5 max-w-2xl text-[16px] leading-8 text-[#EFE9E7]/85 sm:text-[17px]">
            With <strong className="font-semibold text-[#EFE9E7]">hands-on experience</strong>{" "}
            developing web applications, content management systems, and digital platforms, I
            combine technical problem-solving, creativity, and user-centered thinking to build
            meaningful solutions.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {tags.map((tag, index) => (
              <motion.span
                key={tag}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                whileInView={reduce ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="rounded-full border border-[#EFE9E7]/45 px-4 py-2 text-[13px] font-medium text-[#EFE9E7] transition hover:border-[#B6DEE8] hover:bg-[#B6DEE8]/10 hover:text-[#B6DEE8]"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative flex justify-center lg:justify-end">
          <div className="relative">
            <div
              className="absolute -inset-6 rounded-[3rem] bg-[#B6DEE8]/10 blur-2xl"
              aria-hidden="true"
            />
            <img
              src="/assets/aboutresya.png"
              alt="Resya Anugerah Feliany"
              className="relative w-64 drop-shadow-[0_24px_50px_rgba(26,2,22,0.45)] sm:w-80 lg:w-[22rem]"
              loading="lazy"
              decoding="async"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
