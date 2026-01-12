import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './Navbar/Navbar.jsx'
import Hero from './Hero/Hero.jsx'
import Secone from './Secone/secone.jsx'
import Sectwo from './Sectwo/Sectwo.jsx'
import Secthree from './Secthree/Secthree.jsx'
import Secfour from './Secfour/Secfour.jsx'
import Secfive from './Secfive/Secfive.jsx'
import Secsix from './Secsix/Secsix.jsx'
import Footer from './Footer/Footer.jsx'
import Secseven from './Secseven/Secseven.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Navbar />
    <Hero />
    <Secone />
    <Sectwo />
    <Secthree />
    <Secfour />
    <Secfive />
    <Secsix />
    <Secseven />
    <Footer />
  </StrictMode>,
)
