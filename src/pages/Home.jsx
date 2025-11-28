import React from 'react'
import Hero from '../components/ui/Hero'
import Info from '../components/ui/Info'
import Cta from '../components/ui/Cta'
import Testimonial from '../components/ui/Testimonial'

function Home() {
  return (
    <div>
        <Hero/>
        <Info/>
        <Testimonial/>
        <Cta/>
    </div>
  )
}

export default Home
