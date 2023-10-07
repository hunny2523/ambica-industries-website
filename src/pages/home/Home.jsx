import React from 'react'
import Landing from './components/Landing'
import AboutSection from './components/AboutSection'
import Customers from './components/Customers'
import WhyUsSection from './components/WhyUsSection'

const Home = () => {
    return (
        <>
            <Landing />
            <AboutSection />
            <Customers />
            <WhyUsSection />
        </>
    )
}

export default Home