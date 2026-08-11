"use client"

import { useEffect, useState, useMemo } from "react"
import { motion } from "framer-motion"
import {
  Github,
  ExternalLink,
  ArrowUpRight,
  Star,
  FolderGit2,
} from "lucide-react"
import AOS from "aos"

const projects = [
  {
    title: "SafetyVision — AI-Powered Workplace Hazard Detection System",
    role: "Fullstack Developer, Group Project",
    category: "Web",
    description:
      "AI coursework capstone simulating a Mattel EHSS workplace safety monitoring platform. Backend built with FastAPI, PostgreSQL (Supabase), SQLAlchemy ORM, and JWT-based role authentication (Inspector, Manager, Admin). Next.js + TypeScript frontend consuming REST APIs and integrating third-party YOLO and RAG AI microservices for automated hazard analysis and PDF report generation.",
    image: "/safetyvision.svg",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "SQLAlchemy",
      "JWT",
      "Next.js",
      "TypeScript",
      "YOLO",
      "RAG",
    ],
    githubFrontend: "https://github.com/syaafeliany/safetyhazard-frontend",
    githubBackend: "https://github.com/syaafeliany/safetyhazard-backend",
    demo: "https://safetyhazard-delta.vercel.app/",
    featured: true,
  },
  {
    title: "Jagad's Coffee Web",
    role: "Frontend Developer, Group Project Leader",
    category: "Web",
    description:
      "Led a student team as Project Manager to rebuild a PHP + MySQL coffee ordering system into a React 18 + Vite single-page application. Implemented client-side routing (React Router v6) and state management (Context API) for cart, checkout, and authentication flows. Built a custom design system using CSS variables and hand-written CSS, without third-party CSS frameworks.",
    image: "/jagad.png",
    technologies: ["React", "Vite", "React Router", "Context API", "CSS"],
    github: "https://github.com/syaafeliany/Jagad-Coffee",
    demo: "https://vercel.com/anugerahfeliany-9253s-projects/jagad-coffee",
  },
  {
    title: "E-Tech Education Web",
    role: "Web Developer, Group Project",
    category: "Web",
    description:
      "An e-learning platform developed with PHP, MySQL, JavaScript, and CSS, providing features for courses, tutors, user management, and video-based learning.",
    image: "/edu.png",
    technologies: ["PHP", "JavaScript", "MySQL", "CSS"],
    github: "https://github.com/syaafeliany/edutech",
  },
  {
    title: "Klik Klik Coddoc — SD President",
    role: "Coding Tutor & Media Design (MTDD Team), Group Social Project",
    category: "Design",
    description:
      "Taught basic programming logic to elementary school students using Scratch, as a tutor for a university community engagement project. As part of the MTDD team, designed Instagram feed content, live event report visuals, and event lanyard designs.",
    image: "/lanyard.png",
    technologies: ["Scratch", "Canva", "Design", "Teaching"],
  },
]

const filters = ["All", "Web", "Design"]

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All")

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    })
  }, [])

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects
    return projects.filter((p) => p.category === activeFilter)
  }, [activeFilter])

  return (
    <section id="projects" className="relative py-[80px] bg-[#17202e] overflow-hidden">
      <div className="absolute top-0 right-[-15%] w-[55vw] h-[55vh] bg-horizon-glow opacity-15 blur-[120px] pointer-events-none" aria-hidden="true" />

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
            <FolderGit2 className="h-4 w-4 text-[#6ae4ff]" strokeWidth={2} />
            <span
              className="text-[12px] uppercase tracking-wider text-[#6ae4ff]"
              style={{ fontFamily: "var(--font-source-sans-pro)" }}
            >
              Projects
            </span>
          </div>
          <h2
            className="text-[28px] sm:text-[36px] lg:text-[56px] font-bold text-white tracking-[-0.036em] leading-[1.2] mb-5"
            style={{ fontFamily: "var(--font-lexend)" }}
          >
            Shipped work, not <span className="text-[#6ae4ff]">promises</span>.
          </h2>
          <p
            className="text-[16px] sm:text-[18px] text-[#cdd0d6] leading-[1.57] tracking-[-0.036em]"
            style={{ fontFamily: "var(--font-lexend)" }}
          >
            Each project represents a unique challenge and a learning
            experience. Filter by category to find what matters to you.
          </p>
        </motion.div>

        {/* Tab pill filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-[80px] px-5 py-2 text-[14px] transition-colors duration-200 ${
                activeFilter === filter
                  ? "bg-white text-black font-semibold"
                  : "bg-transparent text-[#cdd0d6] font-normal hover:text-white"
              }`}
              style={{ fontFamily: "var(--font-lexend)" }}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              viewport={{ once: true }}
              data-aos="fade-up"
              data-aos-delay={index * 80}
              className="hairline-card overflow-hidden flex flex-col group"
            >
              {/* Thumbnail */}
              <div className="relative overflow-hidden border-b border-black/60">
                {project.featured && (
                  <div className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 bg-[#6ae4ff] text-black rounded-[80px] px-2.5 py-1 text-[12px] font-semibold">
                    <Star className="h-3 w-3 fill-black" strokeWidth={2} />
                    Featured
                  </div>
                )}
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={project.image || "/file.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-[80px] border border-[#6ae4ff]/40 px-3 py-1 text-[12px] text-[#6ae4ff]"
                    style={{ fontFamily: "var(--font-source-sans-pro)" }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6ae4ff]" />
                    {project.category}
                  </span>
                </div>

                <h3
                  className="text-[18px] sm:text-[20px] font-semibold text-white mb-2 tracking-[-0.036em] leading-[1.3]"
                  style={{ fontFamily: "var(--font-lexend)" }}
                >
                  {project.title}
                </h3>

                {project.role && (
                  <p
                    className="text-[12px] text-[#cdd0d6] mb-3"
                    style={{ fontFamily: "var(--font-source-sans-pro)" }}
                  >
                    {project.role}
                  </p>
                )}

                <p
                  className="text-[14px] text-[#cdd0d6] mb-5 leading-[1.57] tracking-[-0.036em] flex-grow"
                  style={{ fontFamily: "var(--font-lexend)" }}
                >
                  {project.description}
                </p>

                {/* Tech badges — chain badge style */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-[80px] border border-[#6ae4ff]/30 bg-transparent px-2.5 py-1 text-[12px] text-[#cdd0d6]"
                      style={{ fontFamily: "var(--font-source-sans-pro)" }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action row — consistent pill style */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.githubFrontend && (
                    <a
                      href={project.githubFrontend}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[80px] border px-3 py-1.5 text-[12px] font-semibold transition-all duration-200"
                      style={{
                        fontFamily: "var(--font-lexend)",
                        backgroundColor: "transparent",
                        color: "#6ae4ff",
                        borderColor: "rgba(106,228,255,0.5)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "rgba(106,228,255,0.1)"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent"
                      }}
                    >
                      <Github className="h-3.5 w-3.5" strokeWidth={2} />
                      Frontend
                    </a>
                  )}
                  {project.githubBackend && (
                    <a
                      href={project.githubBackend}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[80px] border px-3 py-1.5 text-[12px] font-semibold transition-all duration-200"
                      style={{
                        fontFamily: "var(--font-lexend)",
                        backgroundColor: "transparent",
                        color: "#6ae4ff",
                        borderColor: "rgba(106,228,255,0.5)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "rgba(106,228,255,0.1)"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent"
                      }}
                    >
                      <Github className="h-3.5 w-3.5" strokeWidth={2} />
                      Backend
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[80px] border px-3 py-1.5 text-[12px] font-semibold transition-all duration-200"
                      style={{
                        fontFamily: "var(--font-lexend)",
                        backgroundColor: "transparent",
                        color: "#6ae4ff",
                        borderColor: "rgba(106,228,255,0.5)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "rgba(106,228,255,0.1)"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent"
                      }}
                    >
                      <Github className="h-3.5 w-3.5" strokeWidth={2} />
                      Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[80px] px-3 py-1.5 text-[12px] font-semibold transition-all duration-200"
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
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <a
            href="https://github.com/syaafeliany"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-[80px] px-6 py-3 text-[14px] font-semibold transition-all duration-200 border"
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
            See more on GitHub
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
