import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Menu from "../components/Menu"
import Offer from "../components/Offer"
import About from "../components/About"
import Contact from "../components/Contact"
import Footer from "../components/Footer"

const App = () => {
  return (
    <div className="min-h-screen overflow-hidden">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Offer />
      <Contact />
      <Footer />
    </div>
  )
}

export default App