import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from './lib/gsap'
import Preloader from './components/Preloader'
import Curtain from './components/Curtain'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Services from './components/Services'
import Trainers from './components/Trainers'
import Plans from './components/Plans'
import Athletes from './components/Athletes'
import GlowBackground from './components/GlowBackground'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SignupModal from './components/SignupModal'

export default function App() {
  const [ready, setReady] = useState(false)
  const [modal, setModal] = useState<{ open: boolean; plan?: string }>({ open: false })

  const openSignup = useCallback((plan?: string) => setModal({ open: true, plan }), [])
  const closeSignup = useCallback(() => setModal((m) => ({ ...m, open: false })), [])

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])

  return (
    <>
      <GlowBackground />
      <Preloader onDone={() => setReady(true)} />
      <Curtain />
      <Nav onSignup={() => openSignup()} />
      <main>
        <Hero ready={ready} onSignup={() => openSignup()} />
        <Marquee />
        <About />
        <Services />
        <Trainers />
        <Athletes />
        <Plans onSignup={openSignup} />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <SignupModal open={modal.open} plan={modal.plan} onClose={closeSignup} />
    </>
  )
}
