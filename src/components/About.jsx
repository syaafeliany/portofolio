"use client"

import { useEffect } from "react"
import { motion } from "framer-motion"
import {
  Code2,
  Zap,
  Palette,
  Users,
  ArrowUpRight,
  Sparkles,
  MapPin,
  Languages,
  Clock,
  Focus,
  Download,
} from "lucide-react"
import AOS from "aos"

const skills = [
  {
    icon: Code2,
    title: "Frontend Development",
    description:
      "JavaScript, TypeScript, React.js, Next.js, HTML5, CSS3, Tailwind CSS, React Router, Context API, Vite",
  },
  {
    icon: Zap,
    title: "Backend Development",
    description:
      "Python, FastAPI, REST API design, SQLAlchemy, PostgreSQL (Supabase), JWT Authentication",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Figma (UI/UX design & design systems), social media & event visual design",
  },
  {
    icon: Users,
    title: "Tools & Others",
    description:
      "Git/GitHub, Vercel, Generative AI tools for development (IBM Granite, prompt engineering)",
  },
]

const milestones = [
  { value: "2,5+", label: "Years coding" },
  { value: "04", label: "Projects shipped" },
  { value: "07", label: "Certifications" },
  { value: "AI", label: "Concentration" },
]

const quickFacts = [
  { icon: MapPin, text: "Based in Cikarang, Indonesia" },
  { icon: Languages, text: "Indonesian & English" },
  { icon: Clock, text: "Available for internship" },
  { icon: Focus, text: "Currently focused on Frontend Engineering" },
]

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    })
  }, [])

  return (
    <section id="about" className="relative py-[80px] bg-[#17202e] overflow-hidden">
      {/* faint horizon glow behind section */}
      <div className="absolute top-0 right-[-20%] w-[60vw] h-[60vh] bg-horizon-glow opacity-15 blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px] w-full px-5 sm:px-8 lg:px-12">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 max-w-[680px]"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <Sparkles className="h-4 w-4 text-[#6ae4ff]" strokeWidth={2} />
            <span
              className="text-[12px] uppercase tracking-wider text-[#6ae4ff]"
              style={{ fontFamily: "var(--font-source-sans-pro)" }}
            >
              About
            </span>
          </div>
          <h2
            className="text-[28px] sm:text-[36px] lg:text-[56px] font-bold text-white tracking-[-0.036em] leading-[1.2] mb-5"
            style={{ fontFamily: "var(--font-lexend)" }}
          >
            Terminal-grade focus on the{" "}
            <span className="text-[#6ae4ff]">details that ship</span>.
          </h2>
          <p
            className="text-[16px] sm:text-[18px] text-[#cdd0d6] leading-[1.57] tracking-[-0.036em]"
            style={{ fontFamily: "var(--font-lexend)" }}
          >
            Informatics undergraduate with a concentration in Artificial
            Intelligence at President University. Hands-on experience building
            React/Next.js web applications and FastAPI backends, plus exposure
            to applied generative AI tools.
          </p>
        </motion.div>

        {/* Portrait + Quick Facts + Journey — one centered row */}
        <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-5 sm:gap-6 mb-16 max-w-[1100px] mx-auto">
          {/* Portrait card — circular, glassy */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            data-aos="zoom-in"
            className="relative shrink-0 flex items-center self-stretch"
          >
            <div className="relative aspect-square w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] rounded-full">
              <div
                className="absolute inset-0 rounded-full overflow-hidden"
                style={{
                  backgroundColor: "rgba(32, 42, 62, 0.6)",
                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",
                  border: "1px solid rgba(106, 228, 255, 0.25)",
                  boxShadow:
                    "0 0 0 1px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.06)",
                }}
              >
                <img
                  src="/me.jpeg"
                  alt="Portrait of Resya Anugrah Feliany"
                  className="w-full h-full object-cover rounded-full"
                />
                {/* glassy glossy overlay */}
                <div
                  className="absolute inset-0 pointer-events-none rounded-full"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 45%, rgba(106,228,255,0.06) 100%)",
                  }}
                />
              </div>
              {/* subtle cyan ring glow */}
              <div
                className="absolute -inset-2 rounded-full pointer-events-none -z-10"
                style={{
                  background:
                    "radial-gradient(circle, rgba(106,228,255,0.18) 0%, transparent 70%)",
                }}
              />
            </div>
          </motion.div>

          {/* Quick Facts card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            data-aos="fade-up"
            className="hairline-card p-5 w-full lg:w-[260px] shrink-0 flex flex-col"
          >
            <h3
              className="text-[20px] sm:text-[22px] font-bold text-white mb-4 tracking-[-0.036em]"
              style={{ fontFamily: "var(--font-lexend)" }}
            >
              Quick Facts
            </h3>
            <ul className="flex flex-col gap-4 flex-grow justify-center">
              {quickFacts.map((fact, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-5 h-5 mt-0.5 shrink-0 text-[#6ae4ff]">
                    <fact.icon className="h-[18px] w-[18px]" strokeWidth={2} />
                  </span>
                  <span
                    className="text-[13px] text-[#cdd0d6] leading-[1.5] tracking-[-0.02em]"
                    style={{ fontFamily: "var(--font-lexend)" }}
                  >
                    {fact.text}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Journey card — same row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            data-aos="fade-up"
            className="hairline-card p-7 sm:p-8 flex-1 min-w-0"
          >
            <h3
              className="text-[20px] sm:text-[22px] font-bold text-white mb-4 tracking-[-0.036em]"
              style={{ fontFamily: "var(--font-lexend)" }}
            >
              My journey
            </h3>
            <p
              className="text-[15px] sm:text-[16px] text-[#cdd0d6] leading-[1.7] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-lexend)" }}
            >
              I started in Informatics at President University with a
              concentration in Artificial Intelligence, exploring web
              development, backend systems, and UI/UX design. I built
              SafetyHazard (an AI capstone for workplace hazard detection using
              FastAPI and Next.js), led the Jagad&apos;s Coffee web rebuild as
              Project Manager, and contributed to the MTDD team designing
              visual content for community engagement projects. These
              experiences strengthened my skills in fullstack development, AI
              integration, UI design, and project leadership.
            </p>
          </motion.div>
        </div>

        {/* Stat blocks — large numeric anchor */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {milestones.map((m, index) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="text-center"
            >
              <div
                className="text-[56px] lg:text-[72px] font-bold text-white leading-none tracking-[-0.036em] mb-2"
                style={{ fontFamily: "var(--font-lexend)" }}
              >
                {m.value}
              </div>
              <div
                className="text-[14px] text-[#cdd0d6]"
                style={{ fontFamily: "var(--font-lexend)" }}
              >
                {m.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skill tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="hairline-card p-6 flex flex-col group"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#6ae4ff]/40 text-[#6ae4ff] mb-5 group-hover:border-[#6ae4ff] transition-colors">
                <skill.icon className="h-5 w-5" strokeWidth={2} />
              </span>
              <h4
                className="text-[18px] font-semibold text-white mb-2 tracking-[-0.036em]"
                style={{ fontFamily: "var(--font-lexend)" }}
              >
                {skill.title}
              </h4>
              <p
                className="text-[14px] text-[#cdd0d6] leading-[1.57] tracking-[-0.036em]"
                style={{ fontFamily: "var(--font-lexend)" }}
              >
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA row — consistent pill style, only color differs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-3 justify-center items-center mt-16"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })
            }}
            className="inline-flex items-center justify-center gap-2 rounded-[80px] px-6 py-3 text-[14px] font-semibold transition-all duration-200 w-full sm:w-auto"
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
            View projects
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </a>
          <a
            href="/Resya Anugerah Feliany CV.pdf"
            download
            className="inline-flex items-center justify-center gap-2 rounded-[80px] px-6 py-3 text-[14px] font-semibold transition-all duration-200 w-full sm:w-auto border"
            style={{
              fontFamily: "var(--font-lexend)",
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
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
            }}
            className="inline-flex items-center justify-center gap-2 rounded-[80px] px-6 py-3 text-[14px] font-semibold transition-all duration-200 w-full sm:w-auto border"
            style={{
              fontFamily: "var(--font-lexend)",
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
            Work with me
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default About
