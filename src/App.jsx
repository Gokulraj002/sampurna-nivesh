import { HashRouter, Routes, Route } from 'react-router-dom'

import Navbar          from './components/layout/Navbar'
import Footer          from './components/layout/Footer'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp'
import ScrollToTop     from './components/shared/ScrollToTop'

import Home            from './pages/Home'
import About           from './pages/About'
import Services        from './pages/Services'
import SWP             from './pages/SWP'
import WhyMutualFunds  from './pages/WhyMutualFunds'
import Contact         from './pages/Contact'

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/"                element={<Home />}           />
          <Route path="/about"           element={<About />}          />
          <Route path="/services"        element={<Services />}       />
          <Route path="/swp"             element={<SWP />}            />
          <Route path="/why-mutual-funds"element={<WhyMutualFunds />} />
          <Route path="/contact"         element={<Contact />}        />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </HashRouter>
  )
}
