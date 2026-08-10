"use client"

import { useEffect } from "react"
import { motion } from "framer-motion"
import { Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import AOS from "aos"

const Certifications = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    })
  }, [])

  const certifications = [
    {
      name: "Code Generation and Optimization Using IBM Granite",
      issuer: "IBM SkillsBuild",
      date: "Oct 2025",
    },
    {
      name: "Use Generative AI for Software Development",
      issuer: "IBM SkillsBuild",
      date: "Oct 2025",
    },
    {
      name: "IBM Granite Models for Software Development",
      issuer: "IBM SkillsBuild",
      date: "Oct 2025",
    },
    {
      name: "Making Design System (Figma for UI/UX Design)",
      issuer: "MySkill",
      date: "Feb 2025",
    },
    {
      name: "Python Fundamental for Data Science",
      issuer: "DQLab",
      date: "Jan 2025",
    },
    {
      name: "Guide to Learn Python with AI",
      issuer: "DQLab",
      date: "Jan 2025",
    },
    {
      name: "AI Fundamentals",
      issuer: "Coursera",
      date: "",
    },
  ]

  return (
    <section id="certifications" className="py-20 bg-[#193060]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#315381] mb-6 font-[var(--font-space-grotesk)]">
            Certifications
          </h2>
          <p className="text-lg text-[#CEE0F4] max-w-3xl mx-auto font-[var(--font-dm-sans)] text-pretty">
            Professional certifications and courses completed to enhance my skills in AI, software development, and design.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <Card className="bg-[#315381] border-[#859FC0] hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 h-full">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="text-[#CEE0F4] mt-1">
                      <Award className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-[#CEE0F4] mb-2 font-[var(--font-space-grotesk)]">
                        {cert.name}
                      </h3>
                      <p className="text-[#859FC0] text-sm font-[var(--font-dm-sans)] mb-1">
                        {cert.issuer}
                      </p>
                      {cert.date && (
                        <p className="text-[#859FC0] text-xs font-[var(--font-dm-sans)]">
                          {cert.date}
                        </p>
                      )}
                    </div>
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

export default Certifications
