import React from 'react'
import Hero from '../Components/Hero'
import ProblemStatement from '../Components/ProblemStatement'
import WhatWeBuilding from '../Components/WhatWeBuilding'
import HowItWorks from '../Components/HowItWorks'
import WhoItsFor from '../Components/WhoItsFor'
import CTAStrip from '../Components/CTAStrip'

const Home = () => {
  return (
    <div>
      <Hero/>
      <ProblemStatement/>
      <WhatWeBuilding/>
      <HowItWorks/>
      <WhoItsFor/>
      <CTAStrip/>
    </div>
  )
}

export default Home