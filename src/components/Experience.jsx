"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import useReducedMotionSafe from "@/hooks/useReducedMotionSafe"
import Reveal from "./Reveal"
import Certifications from "./Certifications"

const timeline = [
  {
    status: "ONGOING",
    role: "Informatics Undergraduate",
    company: "President University",
    description:
      "Exploring software development, information systems, and technology through academic and collaborative projects.",
  },
  {
    status: "ONGOING",
    role: "Web Developer Intern",
    company: "Worklit",
    description:
      "Contributing to website redesign, CMS development, CRM prototyping, frontend implementation, testing, and cross-functional collaboration.",
  },
]

const skillGroups = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Vite"],
    filled: [1, 3, 5],
  },
  {
    title: "Backend & Database",
    skills: ["PHP", "Python", "PostgreSQL", "Node.js", "FastAPI", "MySQL"],
    filled: [0, 2, 4],
  },
  {
    title: "Tools & Others",
    skills: ["Git", "GitHub", "REST API", "JWT", "Figma", "Canva"],
    filled: [1, 3, 5],
  },
]

export default function Experience() {
  const reduce = useReducedMotionSafe()
  const experienceRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: experienceRef,
    offset: ["start start", "end end"],
  })
  const lineProgress = useTransform(scrollYProgress, [0, 0.72], [0, 1])
  const firstItemProgress = useTransform(scrollYProgress, [0.08, 0.32], [0, 1])
  const secondItemProgress = useTransform(scrollYProgress, [0.4, 0.68], [0, 1])
  const firstItemY = useTransform(firstItemProgress, [0, 1], [18, 0])
  const secondItemY = useTransform(secondItemProgress, [0, 1], [18, 0])


  return (
    <section id="experience" className="relative">
      <div className="bg-[linear-gradient(180deg,#47073C_0%,#47073C_14%,#541249_26%,#653459_36%,#7A5170_45%,#93A3B8_54%,#B6DEE8_64%,#B6DEE8_100%)] pb-24 pt-24 sm:pt-28">
        <div ref={experienceRef} className="experience-stage container-page">
          <div className="experience-sticky">
          <Reveal>
            <h2 className="text-balance text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-tight tracking-[-0.03em] text-[#EFE9E7]">
              My journey so far.
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <span className="mt-6 inline-flex rounded-full bg-[#B6DEE8] px-6 py-2.5 text-[15px] font-semibold text-[#47073C]">
              Experience
            </span>
          </Reveal>

          <div className="relative mt-12">
            <div className="timeline-line hidden md:block" aria-hidden="true">
              <motion.span
                className="timeline-line-fill"
                style={reduce ? undefined : { scaleX: lineProgress }}
              />
            </div>

            <div className="grid gap-10 md:grid-cols-2 md:gap-16">
              {timeline.map((item, index) => {
                const itemProgress = index === 0 ? firstItemProgress : secondItemProgress
                const itemY = index === 0 ? firstItemY : secondItemY
                return (
                  <motion.article
                    key={item.role}
                    className="relative text-center"
                    style={reduce ? undefined : { opacity: itemProgress, y: itemY }}
                  >
                    <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#EFE9E7]">
                      {item.status}
                    </p>
                    <motion.div
                      className="timeline-node mt-3"
                      aria-hidden="true"
                      style={reduce ? undefined : { scale: itemProgress }}
                    />
                    <h3 className="mt-5 text-[19px] font-semibold text-[#EFE9E7] sm:text-[21px]">
                      {item.role}
                    </h3>
                    <p className="mt-1 font-serif text-[16px] italic text-[#B6DEE8]">
                      {item.company}
                    </p>
                    <p className="mx-auto mt-3 max-w-md text-[14px] leading-6 text-[#EFE9E7]/80">
                      {item.description}
                    </p>
                  </motion.article>
                )
              })}
            </div>
          </div>
          </div>
          </div>

          <div className="mx-auto mt-20 w-full max-w-[1120px]">
            <Reveal>
              <span className="inline-flex rounded-full bg-[#47073C] px-6 py-2.5 text-[15px] font-semibold text-[#EFE9E7] shadow-lg ring-1 ring-[#EFE9E7]/15">
                Technical Skills
              </span>
            </Reveal>

            <div className="skills-grid mx-auto mt-9 grid w-full max-w-[1120px] gap-8 md:grid-cols-3 md:gap-8">
              {skillGroups.map((group, groupIndex) => (
                <Reveal key={group.title} delay={groupIndex * 0.08}>
                  <h3 className="text-center text-[19px] font-semibold text-[#EFE9E7] [text-shadow:0_1px_3px_rgba(26,2,22,0.45)] sm:text-[20px]">
                    {group.title}
                  </h3>
                  <div className="mt-4 grid grid-cols-3 gap-2.5">
                    {group.skills.map((skill, skillIndex) => {
                      const filled = group.filled.includes(skillIndex)
                      return (
                        <span
                          key={skill}
                          className={`flex min-h-[42px] items-center justify-center rounded-full border px-2 py-2 text-center text-[11px] font-medium leading-tight transition sm:text-[13px] ${
                            filled
                              ? "border-[#47073C] bg-[#47073C] text-[#EFE9E7] shadow-[0_8px_18px_rgba(26,2,22,0.22)]"
                              : "border-[#EFE9E7]/60 bg-[#2E0327]/10 text-[#EFE9E7] [text-shadow:0_1px_2px_rgba(26,2,22,0.4)] hover:border-[#EFE9E7] hover:bg-[#2E0327]/20"
                          }`}
                        >
                          {skill}
                        </span>
                      )
                    })}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-[1120px]">
            <Certifications />
          </div>
        </div>
    </section>
  )
}
