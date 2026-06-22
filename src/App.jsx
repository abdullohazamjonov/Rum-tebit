import React from 'react'
import Header from './components/Header/index.jsx'
import Hero from './components/Hero/index.jsx'
import About from './components/About/index.jsx'
import Font from './components/font/index.jsx'
import Cards from './components/Cards/index.jsx'
import Blog from './components/Blog/index.jsx'
import Foto from './components/foto/index.jsx'
import Footer from './components/Footer/index.jsx'
import img2 from './assets/image/img.1.png';

const App = () => {
  return (
    <div>
      <div className="relative min-h-screen bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${img2})` }}>
        <Header/>
        <Hero />
      </div>
      <About />
      <Font />
      <Cards />
      <Blog />
      <Foto />
      <Footer />
    </div>
  )
}

export default App