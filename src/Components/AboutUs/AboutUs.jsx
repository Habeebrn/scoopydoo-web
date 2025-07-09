

import React, { useEffect } from 'react'
import "./AboutUs.scss"
import AOS from 'aos';

const About_us = () => {

    useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true, // animate only once
    });
  }, []);
  
  return (
    <div className='aboutUs'>

      <div className="aboutUs_sec_1">
        <h3>About Us</h3>
      </div>

      <div className="aboutUs_sec_2">
        <p className='firtP'>
          At Nekton Business Solutions, we specialize in delivering reliable Tally software services tailored to meet the unique needs of businesses.
        </p>
        <p>
          We understand that every business operates differently, and our mission is to identify and solve challenges with effective Tally-driven solutions. Whether it's streamlining accounting, managing inventory, or enabling better financial control, we’re here to help businesses grow with confidence.
        </p>
      </div>
      
    </div>
  )
}

export default About_us

