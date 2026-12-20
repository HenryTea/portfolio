import { MotionConfig } from 'framer-motion'
import { Toaster } from 'sonner'
import SmoothScroll from './components/SmoothScroll'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import IntroBanner from './components/IntroBanner'
import About from './components/About'
import Skills from './components/Skills'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <div className="min-h-screen w-full overflow-x-clip bg-white text-black">
          <Navbar />
          <main>
            <Hero />
            <IntroBanner />
            <About />
            <Skills />
            <Portfolio />
            <Contact />
          </main>
          <Footer />
          <Toaster position="bottom-right" richColors closeButton />
        </div>
      </SmoothScroll>
    </MotionConfig>
  )
}
