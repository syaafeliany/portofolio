"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowUpRight, Maximize2, Play } from "lucide-react"
import useReducedMotionSafe from "@/hooks/useReducedMotionSafe"
import Modal from "./ui/Modal"
import Reveal from "./Reveal"

const projects = [
  {
    id: "companyprofile",
    title: "Worklit Company Profile Website",
    cardTitle: "Worklit Company Profile",
    category: "Professional Experience",
    role: "Web Developer Intern",
    status: "Completed",
    description:
      "Redesign and development of Worklit's main company website, covering services, company profile, careers, articles, events, and consultation.",
    tech: ["React", "JavaScript", "PHP", "MySQL / MariaDB"],
    folder: "folder-teal",
    video: "/video/companyprofile.mp4",
    overview:
      "Redesign and development of Worklit's main company website to create a more modern, professional, responsive, and informative digital presence. The website introduces Worklit's services, company profile, career opportunities, articles, events, and consultation channels.",
    challenge:
      "The project involved more than building a company profile page. It required translating business requirements into a clear website structure, page layouts, and user flows, then integrating the public website with a content management system for dynamic content.",
    contributions: [
      "Contributed to the redesign and frontend development of the main company website.",
      "Translated business requirements into website structure, page layouts, and user flows.",
      "Implemented responsive interfaces for desktop, tablet, and mobile.",
      "Developed and refined website sections and components.",
      "Integrated the public website with the CMS for dynamic content management.",
      "Fixed frontend bugs and improved UI consistency.",
      "Conducted functional testing, quality assurance, and final refinements.",
      "Collaborated with the design and development team.",
    ],
    featuresTitle: "Key Website Sections",
    features: [
      { title: "Home" },
      { title: "Services" },
      { title: "About Us" },
      { title: "Career" },
      { title: "Blog" },
      { title: "Consultation" },
    ],
    implementation:
      "The website was built with React, JavaScript, HTML, and CSS, with PHP and MySQL/MariaDB supporting CMS integration. I worked across the redesign and frontend implementation, connecting page structure and user flows to the content managed through the CMS.",
    techGroups: [
      { label: "Frontend", items: ["React", "JavaScript", "HTML", "CSS"] },
      { label: "CMS Integration", items: ["PHP", "MySQL / MariaDB"] },
    ],
  },
  {
    id: "cms",
    title: "Worklit Content Management System (CMS)",
    cardTitle: "Worklit Content Management System",
    category: "Professional Experience",
    role: "Web Developer Intern",
    status: "Developed · Integration ongoing",
    description:
      "A centralized CMS for managing articles, topics, media, and events without editing the website source code.",
    tech: ["React", "Vite", "PHP", "MariaDB"],
    folder: "folder-beige",
    video: "/video/cms.mp4",
    overview:
      "A centralized content management system developed to help Worklit administrators manage website content without manually modifying the website's source code.",
    challenge:
      "Administrators needed a centralized way to manage website content without editing source code. The CMS also had to support structured article publishing, topic relationships, media handling, event content, and administrative access across different roles — while some integration and deployment stages depended on separate approvals.",
    note: "Article and topic functionality have been implemented and tested. Event frontend functionality has also been tested, but database migration and further integration stages have had approval dependencies. This project is not presented as fully deployed in production.",
    contributions: [
      "Developed and refined the CMS frontend and administrative interface.",
      "Implemented article management workflows.",
      "Worked on topic management and article-topic relationships.",
      "Developed media management functionality.",
      "Worked on event management interfaces.",
      "Improved content creation and publishing workflows.",
      "Implemented and refined user interaction and administrative navigation.",
      "Helped improve form validation and submission behavior.",
      "Conducted functional testing and debugging.",
      "Worked on frontend-backend integration.",
    ],
    featuresTitle: "Key Features",
    features: [
      {
        title: "Article Management",
        detail:
          "Create, edit, and manage articles with draft and publish workflows, article preview, and topic assignment with a maximum of three topics per article.",
      },
      {
        title: "Topic Management",
        detail:
          "Create and manage article topics, associate topics with articles, and manage topic relationships.",
      },
      {
        title: "Media Management",
        detail:
          "Upload and preview media, select and manage assets, and crop images for supported content sections.",
      },
      {
        title: "Event Management",
        detail:
          "Manage upcoming and completed event content, with event showcase integration with the public website.",
      },
      {
        title: "User and Role Management",
        detail:
          "Administrative user management with role-based access considerations for different CMS users.",
      },
    ],
    implementation:
      "The CMS frontend was built with React, Vite, and JavaScript, with a PHP backend and a MariaDB/MySQL database. Development used XAMPP and phpMyAdmin, and important user flows were validated with Playwright. I improved article submission behavior to prevent duplicate submissions, worked on CSRF token handling, refined the article creation and editing workflow, and integrated article preview with the public React website.",
    techGroups: [
      { label: "Frontend", items: ["React", "Vite", "JavaScript"] },
      { label: "Backend", items: ["PHP"] },
      { label: "Database", items: ["MariaDB / MySQL"] },
      { label: "Testing", items: ["Playwright"] },
      { label: "Development Environment", items: ["XAMPP", "phpMyAdmin"] },
    ],
  },
  {
    id: "crm",
    title: "Worklit Clientry CRM",
    cardTitle: "Worklit Clientry CRM",
    category: "Professional Experience",
    role: "Web Developer Intern",
    status: "Ongoing / Development",
    description:
      "A CRM prototype for client management, sales workflows, data administration, and reporting across organizational roles.",
    tech: ["TypeScript", "Vite", "PHP", "MySQL"],
    folder: "folder-mauve",
    video: "/video/crm.mp4",
    overview:
      "Worklit Clientry is a CRM prototype designed for a career development and talent solutions company. The application is intended to support client management, sales workflows, data administration, and reporting across different organizational roles.",
    challenge:
      "The work required translating CRM business workflows into a structured, user-friendly interface, with attention to role-specific experiences, data management, and a clear separation between the frontend interface and the backend that validates requests and manages access.",
    note: "Clientry is a prototype under development. It is not presented as a fully operational production CRM.",
    contributions: [
      "Contributed to the frontend development and interface implementation.",
      "Worked on dashboard layout and data visualization presentation.",
      "Developed data-entry and management interfaces.",
      "Worked on role-specific dashboard and navigation concepts.",
      "Refined the visual design and user experience.",
      "Helped prepare the application for deployment to the hosting environment.",
    ],
    featuresTitle: "Main Interface Areas",
    features: [
      {
        title: "Dashboard",
        detail: "Layout and data visualization presentation for role-specific views.",
      },
      {
        title: "Input Data",
        detail: "Data-entry and management interfaces for CRM records.",
      },
      {
        title: "Master Data",
        detail: "Administrative data management within the CRM structure.",
      },
      {
        title: "Reports and Export",
        detail: "Reporting and export interfaces for CRM data.",
      },
      {
        title: "Activity History",
        detail: "History views for activities and records.",
      },
      {
        title: "Role-specific Navigation",
        detail:
          "Dashboard and navigation experiences adapted to different organizational roles.",
      },
    ],
    implementation:
      "The repository separates a TypeScript/Vite frontend from a PHP backend with a MySQL/MariaDB database. The frontend handles forms, lists, dashboards, and role-specific views; the backend validates requests, resolves session-based access, and accesses the database through PDO. The frontend dependency set also includes GSAP, Motion, and write-excel-file. I contributed to frontend development and interface implementation, dashboard layout and data visualization presentation, data-entry and management interfaces, role-specific dashboard and navigation concepts, visual design and user experience, and preparation for deployment to the hosting environment.",
    techGroups: [
      {
        label: "Frontend",
        items: ["TypeScript", "Vite", "GSAP", "Motion", "write-excel-file"],
      },
      { label: "Backend", items: ["PHP 8.2+", "PDO MySQL"] },
      { label: "Database", items: ["MySQL / MariaDB"] },
    ],
  },
  {
    id: "hazard",
    title: "AI-Powered EHS Safety Detection System — Mattel PTMI Capstone Project",
    cardTitle: "AI-Powered EHS Safety Detection",
    category: "Academic Capstone Project",
    role: "Backend Developer",
    status: "Collaborative Capstone",
    description:
      "A collaborative capstone with Mattel PTMI connecting hazard detection, severity assessment, and a safety chatbot through a FastAPI backend.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Supabase", "JWT"],
    folder: "folder-slate",
    video: "/video/hazard.mp4",
    overview:
      "An AI-powered Environmental, Health, and Safety (EHS) system developed as a collaborative capstone project with Mattel PTMI. The system is designed to help identify workplace safety hazards from images, assess hazard severity, and provide safety-related assistance through an AI-powered chatbot.",
    challenge:
      "The system needed to connect distinct AI and application components — computer vision, severity assessment, and a RAG/LLM chatbot — behind a consistent backend with authentication, role-based access, structured hazard data, and a usable application interface.",
    note: "This is a collaborative academic project. The computer vision and RAG/LLM components were primarily handled by other team members; this case study focuses on my backend contribution.",
    contributions: [
      "Developed the central backend using Python and FastAPI.",
      "Designed and implemented REST API contracts for communication between system components.",
      "Implemented JWT-based authentication.",
      "Worked on role-based access control for Inspector, Manager, and Admin roles.",
      "Developed the Python-based hazard severity rules engine.",
      "Implemented severity mapping for nine hazard classes across four facility areas.",
      "Worked on data storage and database integration.",
      "Integrated backend workflows with the computer vision and RAG/LLM components.",
      "Supported system integration, deployment, and documentation.",
    ],
    featuresTitle: "System Components",
    features: [
      {
        title: "Computer Vision",
        detail:
          "YOLOv11n detects nine hazard classes across four facility areas. Primarily handled by Johana.",
      },
      {
        title: "Severity Assessment",
        detail:
          "A Python-based rules engine maps detected hazard classes and facility areas to severity levels and structured safety assessment data.",
      },
      {
        title: "RAG/LLM Safety Chatbot",
        detail:
          "Safety-related assistance using retrieval-augmented generation and large language models. Primarily handled by Nisrina.",
      },
      {
        title: "Backend & Application Integration",
        detail:
          "A central Python/FastAPI backend, REST API contracts, and a Streamlit application interface.",
      },
    ],
    implementation:
      "The backend was built with Python and FastAPI, using REST API contracts to connect the computer vision, RAG/LLM, and application interface components. Authentication uses JWT, with role-based access control for Inspector, Manager, and Admin roles. A Python rules engine maps nine hazard classes across four facility areas to severity levels, while Supabase, PostgreSQL, and pgvector support data storage. The system was prepared for deployment on Railway.",
    team: [
      {
        name: "Resya",
        detail:
          "central backend, API integration, authentication, authorization, severity rules, and database integration.",
      },
      { name: "Johana", detail: "computer vision component." },
      { name: "Nisrina", detail: "RAG/LLM component." },
    ],
    techGroups: [
      { label: "Backend", items: ["Python", "FastAPI"] },
      { label: "Interface", items: ["Streamlit"] },
      { label: "AI Components", items: ["YOLOv11n", "RAG / LLM"] },
      { label: "Data", items: ["Supabase", "PostgreSQL", "pgvector"] },
      { label: "Authentication", items: ["JWT"] },
      { label: "Deployment", items: ["Railway"] },
    ],
  },
]

function WorkCard({ project, index, onOpen, anyModalOpen }) {
  const cardRef = useRef(null)
  const videoRef = useRef(null)
  const reduce = useReducedMotionSafe()

  const [inView, setInView] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [loadVideo, setLoadVideo] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const element = cardRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) setLoadVideo(true)
      },
      { threshold: 0.25, rootMargin: "0px 0px -8% 0px" }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (hovered) setLoadVideo(true)
  }, [hovered])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !loadVideo) return

    const shouldPlay = (inView || hovered) && !anyModalOpen && !reduce

    if (shouldPlay) {
      const attempt = video.play()
      if (attempt && typeof attempt.catch === "function") attempt.catch(() => {})
    } else {
      video.pause()
    }
  }, [inView, hovered, anyModalOpen, loadVideo, reduce])

  const openProject = () => onOpen(project)

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      openProject()
    }
  }

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <article
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        aria-label={`Open ${project.title} project details`}
        onClick={openProject}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className={`folder-card ${project.folder} group h-full`}
      >
        <h3 className="folder-tab">{project.cardTitle}</h3>

        <div className="folder-body">
          <div className="folder-video-frame">
            {loadVideo ? (
              <video
                ref={videoRef}
                src={project.video}
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                tabIndex={-1}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#1A0D18]">
                <Play className="h-8 w-8 text-[#B6DEE8]/70" aria-hidden="true" />
              </div>
            )}

            {!playing && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#1A0216]/25">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EFE9E7]/90 text-[#47073C] shadow-lg">
                  <Play className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden="true" />
                </span>
              </div>
            )}

            <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#1A0216]/65 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#EFE9E7] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              Details
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5">
            <span className="folder-category">{project.category}</span>
            <span className="folder-status">{project.status}</span>
          </div>

          <p className="folder-desc mt-3 text-[13px] leading-6 sm:text-sm">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="folder-tag rounded-full px-3 py-1 text-[11px] font-medium"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            <span className="folder-role">{project.role}</span>
            <span className="folder-cta">
              View Details
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function CaseSection({ title, children }) {
  return (
    <section className="border-t border-[#47073C]/10 pt-7 first:border-t-0 first:pt-0">
      <div className="flex items-center gap-3">
        <span className="h-px w-6 bg-[#47073C]/35" aria-hidden="true" />
        <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#47073C]/60">
          {title}
        </h4>
      </div>
      <div className="mt-3.5 text-[14px] leading-7 text-[#47073C]/85 sm:text-[15px]">
        {children}
      </div>
    </section>
  )
}

function GalleryVideo({ src, title }) {
  const videoRef = useRef(null)
  const reduce = useReducedMotionSafe()

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = true

    if (!reduce) {
      const attempt = video.play()
      if (attempt && typeof attempt.catch === "function") attempt.catch(() => {})
    }

    return () => video.pause()
  }, [src, reduce])

  return (
    <video
      ref={videoRef}
      src={src}
      controls
      muted
      loop
      playsInline
      preload="metadata"
      className="aspect-video w-full object-cover"
      aria-label={`${title} project walkthrough`}
    />
  )
}

function ProjectCaseStudy({ project }) {
  return (
    <div>
      <header className="relative overflow-hidden bg-[#47073C] px-5 pb-8 pt-11 text-[#EFE9E7] sm:px-8 sm:pb-10 sm:pt-12">
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#B6DEE8]/10 blur-3xl"
          aria-hidden="true"
        />
        <p className="relative text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B6DEE8]">
          {project.category}
        </p>
        <h3
          id="project-modal-title"
          className="relative mt-3 max-w-3xl pr-10 text-[clamp(1.45rem,3.4vw,2.35rem)] font-bold leading-[1.12] tracking-[-0.025em]"
        >
          {project.title}
        </h3>
        <div className="relative mt-5 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B6DEE8]/35 bg-[#B6DEE8]/10 px-3 py-1.5 text-[11px] font-medium text-[#EFE9E7]">
            <span className="text-[#B6DEE8]">Role</span>
            {project.role}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B6DEE8]/35 bg-[#B6DEE8]/10 px-3 py-1.5 text-[11px] font-medium text-[#EFE9E7]">
            <span className="text-[#B6DEE8]">Status</span>
            {project.status}
          </span>
        </div>
      </header>

      <div className="px-5 py-8 sm:px-8 sm:py-10">
        {project.note && (
          <p className="mb-8 rounded-r-xl border-l-4 border-[#47073C]/35 bg-[#47073C]/[0.045] px-4 py-3 text-[13px] leading-6 text-[#47073C]/80 sm:text-sm">
            {project.note}
          </p>
        )}

        <div className="space-y-8">
          <CaseSection title="Project Overview">
            <p>{project.overview}</p>
          </CaseSection>

          <CaseSection title="The Challenge">
            <p>{project.challenge}</p>
          </CaseSection>

          <CaseSection title="My Role & Contributions">
            <ul className="space-y-2.5">
              {project.contributions.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-[0.62rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#47073C]/55"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {project.team && (
              <div className="mt-6 rounded-xl border border-[#47073C]/12 bg-[#47073C]/[0.035] p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#47073C]/60">
                  Team Collaboration
                </p>
                <ul className="mt-3 space-y-2 text-[13px] leading-6 text-[#47073C]/85">
                  {project.team.map((member) => (
                    <li key={member.name}>
                      <span className="font-semibold text-[#47073C]">{member.name}</span> —{" "}
                      {member.detail}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CaseSection>

          <CaseSection title={project.featuresTitle}>
            <div className="grid gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-xl border border-[#47073C]/12 bg-[#47073C]/[0.035] p-4"
                >
                  <p className="text-sm font-semibold text-[#47073C]">{feature.title}</p>
                  {feature.detail && (
                    <p className="mt-1 text-[13px] leading-6 text-[#47073C]/75">
                      {feature.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </CaseSection>

          <CaseSection title="Technical Implementation">
            <p>{project.implementation}</p>
          </CaseSection>

          <CaseSection title="Tech Stack">
            <div className="grid gap-5 sm:grid-cols-2">
              {project.techGroups.map((group) => (
                <div key={group.label}>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#47073C]/55">
                    {group.label}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#47073C]/25 bg-white/70 px-3 py-1 text-[11px] font-medium text-[#47073C]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CaseSection>

          <CaseSection title="Project Gallery">
            <div className="overflow-hidden rounded-xl border border-[#47073C]/10 bg-[#1A0D18] shadow-lg">
              <GalleryVideo src={project.video} title={project.cardTitle} />
            </div>
            <p className="mt-2 text-[11px] text-[#47073C]/55">
              Project walkthrough · {project.cardTitle}
            </p>
          </CaseSection>
        </div>
      </div>
    </div>
  )
}

function ProjectModal({ project, onClose }) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (project) setActive(project)
  }, [project])

  return (
    <Modal open={!!project} onClose={onClose} labelledBy="project-modal-title">
      {active && <ProjectCaseStudy project={active} />}
    </Modal>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const closeModal = useCallback(() => setSelected(null), [])

  return (
    <section id="work" className="relative overflow-hidden py-24 sm:py-28">
      <div className="container-page relative z-10">
        <Reveal className="max-w-2xl">
          <h2 className="text-balance text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#EFE9E7]">
            Shipped work, not promises.
          </h2>
          <p className="mt-4 text-pretty text-[16px] leading-7 text-[#EFE9E7]/80 sm:text-[17px]">
            A selection of professional, independent, and academic projects where I explored
            ideas and built practical solutions.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-10">
          {projects.map((project, index) => (
            <WorkCard
              key={project.id}
              project={project}
              index={index}
              onOpen={setSelected}
              anyModalOpen={!!selected}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  )
}
