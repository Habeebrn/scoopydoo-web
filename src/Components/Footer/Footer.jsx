// import React from "react";
// import "./Footer.css";

// const Footer = () => {
//   return <div>
    
//   </div>;
// };

// export default Footer;






import React from "react";
// import "./Footer.scss";
import "./Footer.css"
import { RiMessage2Line } from "react-icons/ri";
import { assets } from "../../assets/Assets";
import UseheroBreakPoint from "../../Components/UseBreakPoint";

const Footer = ( ) => {

  const breakpoint = UseheroBreakPoint();

  const isBig = breakpoint > 865;
  const isTab = breakpoint > 760 && breakpoint <= 865; // Between 761 and 865
  const isTabSmall = breakpoint <= 760; // Specifically for smaller devices

  const isMobileSmall = breakpoint <= 395;


  
  // const { homeRef, aboutRef, serviceRef, workRef, footerRef } = refs;

  // const refs = [ homeRef, aboutRef, serviceRef, workRef, footerRef ] 



  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' }); // Smooth scrolling
    }
  };


  return (
    <div className="footer">
      <div className="footer_container">
        <div className="footer_header_div">
          <h4>Power Your Business with Asia’s No:1 Accounting Software?</h4>
          <span>
          Experience the precision of Tally with Nekton Business Solutions – your trusted Tally Certified Partner for seamless business management.
          </span>
          <button 
           onClick={() => {
            const message = encodeURIComponent("Hello, I would like to discuss your services.");
            const whatsappURL = `https://wa.me/8111968082?text=${message}`;
            window.open(whatsappURL, "_blank");
          }}

          className="engage_Btn">
            <RiMessage2Line /> Let's Talk
          </button>
        </div>

        <div className="footer_items_wrapper">
          <div className="footer_items_footer_text">
            <div className="footer_items_footer_text_logoNtext">
              {/* <div className="footer_img_wrapper">
                <img src={assets.logo} alt="Fedrado Logo" />
              </div> */}
              <span>Nekton Business Solutions</span>
            </div>

            {/* Footer Text Based on Breakpoints */}
            {isTabSmall ? (
              <span>
                Innovative digital solutions for your success. © NEKTON. All rights reserved. Let’s grow together!
              </span>
            ) : isTab ? (
              <span>
                Empowering businesses with smart digital strategies and trusted accounting solutions. As a Tally Certified Partner, we provide reliable business software solutions to help you grow. Partner with Nekton to scale confidently and thrive in the digital age. ©NEKTON. All rights reserved. Let’s build success together!
              </span>
            ) : (
              <span>
                Empowering businesses with smart digital strategies and trusted accounting solutions. As a Tally Certified Partner, we provide reliable business software solutions to help you grow. Partner with Nekton to scale confidently and thrive in the digital age. ©NEKTON. All rights reserved. Let’s build success together!
              </span>
            )}
          </div>

          {/* Footer Links */}
          <div className="footer_items_li_continer">
            {/* <ul>
              <li className="headingUl">MENU</li>
              <li onClick={() => scrollToSection('homeRef')}>Home</li>
  <li onClick={() => scrollToSection('serviceRef')}>Service</li>
  <li onClick={() => scrollToSection('workRef')}>Our Work</li>
  <li onClick={() => scrollToSection('footerRef')}>Contact us</li>
  <li onClick={() => scrollToSection('aboutRef')}>About Us</li>
            </ul> */}


            <ul>
              <li className="headingUl">Home</li>
              <li >Abjout us</li>
  <li >Services</li>
  <li >Why us?</li>
  <li >Tally Prime</li>
  <li >Tally Prime Server</li>
            </ul>

            <ul>
              <li className="headingUl">SERVICES</li>
              <li>Onsite</li>
              <li>Remote Support</li>
              <li>Data Synchronization</li>
              <li>Remote Access</li>
              <li>Customization</li>
            </ul>

            <ul>
              <li className="headingUl">Contact Us</li>
              <li>MM14/114,115,1st Floor,</li>
              <li> CH Bypass Road Opp NRE Electronics,</li>
              <li>Manjeri-676122</li>
              <li>Ph:+91 8111968082 | 0483 276 5559
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Section */}
        <div className="line_bottom"></div>
        <div className="bottom_terms_conditions">

        {
  isMobileSmall ? (
    <>
      <span>© 2025 NEKTON</span>
      <span>Terms | Privacy</span>
    </>
  ) : (
    <>
      <span>© 2025 NEKTON. All Rights Reserved</span>
      <span>Terms & Conditions | Privacy Policy</span>
    </>
  )
}


         


        </div>
      </div>
    </div>
  );
};

export default Footer;
