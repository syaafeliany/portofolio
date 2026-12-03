import Header from "@/components/Header"
import DenimIntro from "@/components/DenimIntro"
import MainHome from "@/components/Home"
import About from "@/components/About"
import Projects from "@/components/Projects"
import Experience from "@/components/Experience"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main id="main" className="min-h-screen overflow-x-clip">
      <DenimIntro />
      <Header />
      <MainHome />
      <About />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </main>
  )
}
