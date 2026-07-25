import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import FeaturedProject from './components/FeaturedProject'
import Skills from './components/Skills'
import Publications from './components/Publications'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-paper font-body text-steel">
      <Navbar />
      <Hero />
      <About />
      <FeaturedProject />
      <Skills />
      <Publications />
      <Contact />
      <Footer />
    </div>
  )
}
