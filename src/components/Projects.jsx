"use client"

import { useEffect } from "react"
import { motion } from "framer-motion"
import { Github, ExternalLink } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import AOS from "aos"

const Projects = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    })
  }, [])

  const projects = [
    {
      title: "SafetyVision — AI-Powered Workplace Hazard Detection System",
      role: "Fullstack Developer, Group Project",
      description:
        "AI coursework capstone simulating a Mattel EHSS workplace safety monitoring platform. Backend built with FastAPI, PostgreSQL (Supabase), SQLAlchemy ORM, and JWT-based role authentication (Inspector, Manager, Admin). Next.js + TypeScript frontend consuming REST APIs and integrating third-party YOLO and RAG AI microservices for automated hazard analysis and PDF report generation.",
      image: "/safetyvision.svg",
      technologies: ["FastAPI", "PostgreSQL", "Supabase", "SQLAlchemy", "JWT", "Next.js", "TypeScript", "YOLO", "RAG"],
      githubFrontend: "https://github.com/syaafeliany/safetyhazard-frontend",
      githubBackend: "https://github.com/syaafeliany/safetyhazard-backend",
      demo: "https://safetyhazard-delta.vercel.app/",
      featured: true,
    },
    {
      title: "Jagad's Coffee Web",
      description:
        "Led a student team as Project Manager to rebuild a PHP + MySQL coffee ordering system into a React 18 + Vite single-page application. Implemented client-side routing (React Router v6) and state management (Context API) for cart, checkout, and authentication flows. Built a custom design system using CSS variables and hand-written CSS, without third-party CSS frameworks.",
      image: "/jagad.png",
      technologies: ["React", "Vite", "React Router", "Context API", "CSS"],
      github: "https://github.com/syaafeliany/Jagad-Coffee",
      demo: "https://vercel.com/anugerahfeliany-9253s-projects/jagad-coffee",
    },
    {
      title: "E-Tech  Education Web",
      description:
        "An e-learning platform developed with PHP, MySQL, JavaScript, and CSS, providing features for courses, tutors, user management, and video-based learning.",
      image: "/edu.png",
      technologies: ["PHP", "JavaScript", "MySQL", "CSS"],
      github: "https://github.com/syaafeliany/edutech",
    },
    {
      title: "Coding Tutor & Media Design (MTDD Team) — SD Presiden",
      description:
        "Taught basic programming logic to elementary school students using Scratch, as a tutor for a university community engagement project. As part of the MTDD team, designed Instagram feed content, live event report visuals, and event lanyard designs.",
      image: "/lanyard.png",
      technologies: ["Scratch", "Canva", "Design", "Teaching"],
    },
  ]

  return (
    <section id="projects" className="py-20 bg-[#193060]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#315381] mb-6 font-[var(--font-space-grotesk)]">
            My Projects
          </h2>
          <p className="text-lg text-[#CEE0F4] max-w-3xl mx-auto font-[var(--font-dm-sans)] text-pretty">
            Here are some of the projects I've worked on. Each one represents a unique challenge and learning
            experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="group"
            >
              <Card className="bg-[#315381] border-[#859FC0] overflow-hidden hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-2 h-full">
                <div className="relative overflow-hidden">
                  {project.featured && (
                    <div className="absolute top-4 right-4 z-10 bg-[#859FC0] text-[#193060] px-3 py-1 rounded-full text-xs font-semibold font-[var(--font-dm-sans)]">
                      Featured
                    </div>
                  )}
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-[#859FC0]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex gap-2 flex-wrap justify-center px-4">
                      {project.githubFrontend && (
                        <Button
                          size="sm"
                          variant="secondary"
                          className="bg-[#CEE0F4] text-[#193060] hover:bg-[#859FC0]"
                          asChild
                        >
                          <a href={project.githubFrontend} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4 mr-2" />
                            Frontend
                          </a>
                        </Button>
                      )}
                      {project.githubBackend && (
                        <Button
                          size="sm"
                          variant="secondary"
                          className="bg-[#CEE0F4] text-[#193060] hover:bg-[#859FC0]"
                          asChild
                        >
                          <a href={project.githubBackend} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4 mr-2" />
                            Backend
                          </a>
                        </Button>
                      )}
                      {project.github && (
                        <Button
                          size="sm"
                          variant="secondary"
                          className="bg-[#CEE0F4] text-[#193060] hover:bg-[#859FC0]"
                          asChild
                        >
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4 mr-2" />
                            Code
                          </a>
                        </Button>
                      )}
                      {project.demo && (
                        <Button
                          size="sm"
                          variant="secondary"
                          className="bg-[#CEE0F4] text-[#193060] hover:bg-[#859FC0]"
                          asChild
                        >
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Demo
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
                <CardContent className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold text-[#CEE0F4] mb-2 font-[var(--font-space-grotesk)]">
                    {project.title}
                  </h3>
                  {project.role && (
                    <p className="text-[#859FC0] text-sm mb-3 font-[var(--font-dm-sans)] italic">
                      {project.role}
                    </p>
                  )}
                  <p className="text-[#859FC0] mb-4 font-[var(--font-dm-sans)] flex-grow">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-[#CEE0F4]/20 text-[#CEE0F4] text-xs rounded-full font-[var(--font-dm-sans)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-auto flex-wrap">
                    {project.githubFrontend && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-[#859FC0] hover:bg-[#CEE0F4] bg-transparent text-[#CEE0F4]"
                        asChild
                      >
                        <a href={project.githubFrontend} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-2" />
                          Frontend
                        </a>
                      </Button>
                    )}
                    {project.githubBackend && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-[#859FC0] hover:bg-[#CEE0F4] bg-transparent text-[#CEE0F4]"
                        asChild
                      >
                        <a href={project.githubBackend} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-2" />
                          Backend
                        </a>
                      </Button>
                    )}
                    {project.github && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-[#859FC0] hover:bg-[#CEE0F4] bg-transparent text-[#CEE0F4]"
                        asChild
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-2" />
                          Code
                        </a>
                      </Button>
                    )}
                    {project.demo && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-[#859FC0] hover:bg-[#CEE0F4] bg-transparent text-[#CEE0F4]"
                        asChild
                      >
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
