"use client"

import { ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from "lucide-react"
import DenimReveal from "./DenimReveal"
import Reveal from "./Reveal"

const links = [
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/syaafeliany",
    href: "https://github.com/syaafeliany",
    external: true,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/resya-a-feliany-265493381/",
    href: "https://www.linkedin.com/in/resya-anugerah-feliany-265493381",
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: "resyaafeliany@gmail.com",
    href: "mailto:resyaafeliany@gmail.com",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+62 822 1399 6898",
    href: "https://wa.me/6282213996898",
    external: true,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-28">
      <DenimReveal
        src="/assets/wavy.png"
        from="left"
        className="pointer-events-none absolute -bottom-8 -left-24 hidden w-[min(46vw,460px)] sm:block"
      />

      <div className="container-page relative z-10 grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 className="max-w-xl text-balance text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#B6DEE8] sm:text-5xl">
            Let&apos;s work and create something meaningful together.
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <ul className="space-y-4">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 rounded-2xl border border-transparent px-3 py-3 transition hover:border-[#B6DEE8]/25 hover:bg-[#B6DEE8]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6DEE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#47073C]"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#EFE9E7]/40 text-[#EFE9E7] transition group-hover:border-[#B6DEE8] group-hover:bg-[#B6DEE8] group-hover:text-[#47073C]">
                    <link.icon className="h-5 w-5" strokeWidth={2} />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-[#EFE9E7]/55">
                      {link.label}
                    </span>
                    <span className="block break-words text-[15px] text-[#EFE9E7] transition group-hover:text-[#B6DEE8] sm:text-base">
                      {link.value}
                    </span>
                  </span>

                  <ArrowUpRight
                    className="ml-auto h-4 w-4 shrink-0 text-[#B6DEE8] opacity-0 transition group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
