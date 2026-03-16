import React from 'react'
import Navbar from '../componets/Navbar'
import Banner from '../componets/Banner'
import OurSolutions from '../componets/OurSolutions'
import FeaturedProjects from '../componets/FeaturedProjects'
import ProcessSection from '../componets/ProcessSection'
import Partners from '../componets/Partners'
import ContactSection from '../componets/ContactSection'
import Footer from '../componets/Footer'

const Home = () => {
  return (
    <div>
      <Navbar/>
      <Banner />
      <OurSolutions />
      <FeaturedProjects />
      <ProcessSection/>
      <Partners/>
      <ContactSection/>
      <Footer/>
    </div>
  )
}

export default Home
