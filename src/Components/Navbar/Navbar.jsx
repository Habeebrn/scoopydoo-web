import React, { useEffect, useState } from 'react';
import "../Banner/Banner.css";
import { Link, scroller } from "react-scroll";
import { IoClose, IoMenu } from "react-icons/io5";
import { assets } from "../../assets/Assets";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ getScrollDuration }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [breakpoint, setBreakPoint] = useState(window.innerWidth);
  const [mobileMenu, setMobileMenu] = useState(window.innerWidth <= 900);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setBreakPoint(window.innerWidth);
      setMobileMenu(window.innerWidth <= 900);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const openMenu = () => {
    setMenuOpen(!menuOpen);
  };



const handleLinkClick = (section) => {
  setActiveSection(section);
  setIsMobileMenuOpen(false);
  setMenuOpen(false);

  scroller.scrollTo(section, {
    duration: 1000,
    smooth: true,
    offset: -70,
    containerId: 'scroll-container', // ✅ tell react-scroll where to scroll
  });
};




  return (
    <nav className="navbar">
      <div className="navbar-content">

        {/* Left Logo */}
        <div className="startLogoImgWrap_1">
          <img className="logo_company"  style={{ display: menuOpen ? "none" : "block" }} src={assets.nektonLOgo} alt="Logo" />
        </div>

        {/* Mobile Navigation */}
        {mobileMenu ? (
          <>
            {mobileMenu && !menuOpen && (
  <IoMenu onClick={openMenu} className="menu-icon" />
)}
            
            {menuOpen && (
              <div className="mobile-menu">
                <div className='Close_div' data-aos="fade-right">
                   <div className="logo-partner">
                    <img src={assets.starLogo} alt="Logo" className="logo" data-aos="fade-right" />
                  </div>
                  <IoClose onClick={openMenu} />
                </div>

                <Link
                  to="main-page"
                  className={activeSection === "main-page" ? "active" : ""}
                  data-aos="fade-right"
                  onClick={() => handleLinkClick("main-page")}
                >
                  Home
                </Link>

                <Link
                  to="products"
                  className={activeSection === "products" ? "active" : ""}
                  data-aos="fade-right"
                  onClick={() => handleLinkClick("products")}
                >
                  Products
                </Link>

                <Link
                  to="service"
                  className={activeSection === "service" ? "active" : ""}
                  data-aos="fade-right"
                  onClick={() => handleLinkClick("service")}
                >
                  Service
                </Link>

                <span
                  className={activeSection === "customization" ? "active" : ""}
                  style={{color:"#fff", display: "flex", justifyContent: "center"}}
                  data-aos="fade-right"
                  onClick={() => navigate('/customization')}
                >
                  Customization
                </span>

                <Link
                  to="contactUs"
                  className={activeSection === "contactUs" ? "active" : ""}
                  data-aos="fade-right"
                  onClick={() => handleLinkClick("contactUs")}
                >
                  Contact Us
                </Link>
              </div>
            )}
          </>
        ) : (
          // Desktop Navigation
          <div className="nav-links">
            <Link
              to="main-page"
              className={`nav-link ${activeSection === "main-page" ? "active" : ""}`}
              onClick={() => handleLinkClick("main-page")}
            >
              Home
            </Link>
            <span className="bar">|</span>

            <Link
              to="products"
              className={`nav-link ${activeSection === "products" ? "active" : ""}`}
              onClick={() => handleLinkClick("products")}
            >
              Products
            </Link>
            <span className="bar">|</span>

            <span
              className={`nav-link ${activeSection === "customization" ? "active" : ""}`}
              onClick={() => navigate('/customization')}
              style={{ cursor: 'pointer' }}
            >
              Customization
            </span>
            <span className="bar">|</span>

            <Link
              to="service"
              className={`nav-link ${activeSection === "service" ? "active" : ""}`}
              onClick={() => handleLinkClick("service")}
            >
              Service
            </Link>
            <span className="bar">|</span>

            <Link
              to="contactUs"
              className={`nav-link ${activeSection === "contactUs" ? "active" : ""}`}
              onClick={() => handleLinkClick("contactUs")}
            >
              Contact Us
            </Link>
          </div>
        )}

        {/* Right Logo */}
        <div className="startLogoImgWrap_2" 
        
         >

          <img className="logo_company"  src={assets.starLogo} alt="Star" />
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
