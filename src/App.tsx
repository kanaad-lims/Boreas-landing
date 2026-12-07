import { MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import StackStrip from './components/StackStrip'
import DemoVideo from './components/DemoVideo'
import Features from './components/Features'
import Loop from './components/Loop'
import Install from './components/Install'
import Connect from './components/Connect'
import Footer from './components/Footer'
import DocsPage from './components/DocsPage'
import './App.css'

const isDocs = window.location.pathname.replace(/\/+$/, '') === '/docs'

function App() {
  if (isDocs) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="grain" aria-hidden="true" />
        <DocsPage />
      </MotionConfig>
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain" aria-hidden="true" />
      <a className="skip" href="#main">
        Skip to content
      </a>

      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <StackStrip />
        <DemoVideo />
        <Features />
        <Loop />
        <Install />
        <Connect />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default App
