"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  Mail,
  Phone,
  MapPin,
  Send,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react"
import AOS from "aos"

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    })
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setFormData({ name: "", email: "", message: "" })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "anugerahfeliany@gmail.com",
      href: "mailto:anugerahfeliany@gmail.com",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+62 822 1399 6898",
      href: "tel:+6282213996898",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Jakarta, Indonesia",
      href: null,
    },
  ]

  const inputClass =
    "w-full bg-[#17202e] border border-black rounded-[4px] px-3 py-2.5 text-[14px] text-white placeholder:text-[#cdd0d6]/50 outline-none focus:border-[#6ae4ff] transition-colors"

  return (
    <section id="contact" className="relative py-[80px] bg-[#17202e] overflow-hidden">
      <div className="absolute top-[10%] left-[-15%] w-[55vw] h-[55vh] bg-horizon-glow opacity-15 blur-[120px] pointer-events-none" aria-hidden="true" />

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
            <MessageSquare className="h-4 w-4 text-[#6ae4ff]" strokeWidth={2} />
            <span
              className="text-[12px] uppercase tracking-wider text-[#6ae4ff]"
              style={{ fontFamily: "var(--font-source-sans-pro)" }}
            >
              Contact
            </span>
          </div>
          <h2
            className="text-[28px] sm:text-[36px] lg:text-[56px] font-bold text-white tracking-[-0.036em] leading-[1.2] mb-5"
            style={{ fontFamily: "var(--font-lexend)" }}
          >
            Open a <span className="text-[#6ae4ff]">channel</span>.
          </h2>
          <p
            className="text-[16px] sm:text-[18px] text-[#cdd0d6] leading-[1.57] tracking-[-0.036em]"
            style={{ fontFamily: "var(--font-lexend)" }}
          >
            Always open to discussing new opportunities, interesting projects, or
            just a chat about technology.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Contact info column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            data-aos="fade-right"
            className="flex flex-col gap-4"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="hairline-card p-6 flex items-center gap-4 group"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#6ae4ff]/40 text-[#6ae4ff] shrink-0 group-hover:border-[#6ae4ff] transition-colors">
                  <info.icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <div className="flex flex-col">
                  <span
                    className="text-[12px] text-[#cdd0d6] uppercase tracking-wider mb-1"
                    style={{ fontFamily: "var(--font-source-sans-pro)" }}
                  >
                    {info.title}
                  </span>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="text-[16px] sm:text-[18px] font-semibold text-white hover:text-[#6ae4ff] transition-colors tracking-[-0.036em]"
                      style={{ fontFamily: "var(--font-lexend)" }}
                    >
                      {info.value}
                    </a>
                  ) : (
                    <span
                      className="text-[16px] sm:text-[18px] font-semibold text-white tracking-[-0.036em]"
                      style={{ fontFamily: "var(--font-lexend)" }}
                    >
                      {info.value}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Inline CTA pair */}
            <div className="hairline-card p-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <div>
                <div
                  className="text-[18px] font-semibold text-white mb-1 tracking-[-0.036em]"
                  style={{ fontFamily: "var(--font-lexend)" }}
                >
                  Prefer email?
                </div>
                <div
                  className="text-[14px] text-[#cdd0d6]"
                  style={{ fontFamily: "var(--font-lexend)" }}
                >
                  I reply within 24 hours.
                </div>
              </div>
              <a
                href="mailto:anugerahfeliany@gmail.com"
                className="inline-flex items-center gap-2 bg-white text-black rounded-[80px] px-5 py-2.5 text-[14px] font-semibold hover:bg-[#6ae4ff] transition-colors shrink-0"
                style={{ fontFamily: "var(--font-lexend)" }}
              >
                Email me
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            data-aos="fade-left"
          >
            <div className="hairline-card p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="text-[12px] uppercase tracking-wider text-[#cdd0d6]"
                    style={{ fontFamily: "var(--font-source-sans-pro)" }}
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className={inputClass}
                    style={{ fontFamily: "var(--font-lexend)" }}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="text-[12px] uppercase tracking-wider text-[#cdd0d6]"
                    style={{ fontFamily: "var(--font-source-sans-pro)" }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    className={inputClass}
                    style={{ fontFamily: "var(--font-lexend)" }}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="text-[12px] uppercase tracking-wider text-[#cdd0d6]"
                    style={{ fontFamily: "var(--font-source-sans-pro)" }}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about your project or just say hello."
                    className={`${inputClass} resize-none`}
                    style={{ fontFamily: "var(--font-lexend)" }}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-white text-black rounded-[80px] px-6 py-3 text-[14px] font-semibold hover:bg-[#6ae4ff] transition-colors duration-200"
                  style={{ fontFamily: "var(--font-lexend)" }}
                >
                  <Send className="h-4 w-4" strokeWidth={2} />
                  Send message
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
