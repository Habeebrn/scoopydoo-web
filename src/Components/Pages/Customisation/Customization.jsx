// import React, { useState, useEffect } from 'react';
// import { animateScroll as scroll } from 'react-scroll';
// import { Element } from 'react-scroll';
// import "./Customization.scss";
// // import Footer from '../../Components/Footer/Footer';
// import { useNavigate } from 'react-router-dom';
// import Footer from '../../Footer/Footer';
// import Products from '../../Products/Products';
// import { SiReasonstudios } from 'react-icons/si';

// import single_user from "../../../assets/images/sigle_user.jpg";
// import multi_user from "../../../assets/images/multi-user.png";
// import enterprise_mode from "../../../assets/images/enterprise-mode.png";
// import customization from "../../../assets/images/customization.jpg";

// const VehicleModules = ({ selectedVehicle }) => {

//   const modules = {
//     major: [
//       { title: "Educational Institute Module", description: "A complete Educational Institute module developed in Tally.ERP9 Platform..." },
//       { title: "Solutions for Cell Phone & Accessories Industry", description: "A full-fledged solution on Tally.ERP 9 platform..." }, // Fixed typo: deifscription -> description
//       { title: "Integration Module", description: "Integration between third party software with Tally.ERP9..." },
//       { title: "White Goods Industry", description: "A full-fledged solution on Tally Platform..." },
//     ],
//     medium: [
//       { title: "Salesman Module", description: "Salesman entry while invoicing..." },
//       { title: "SMS Module", description: "SMS Module for Tally.ERP 9 is a unique CRM tool..." },
//       { title: "Barcode Module", description: "Generating Barcodes within Tally.ERP9..." },
//       { title: "Fixed Assets Register", description: "Recording of Fixed Assets and calculations of Depreciations..." },
//     ],
//     minor: [
//       { title: "Address Book", description: "Gives you a one screen information of all your Customers/Vendors..." },
//       { title: "User Activity Log", description: "Gives you a complete information of User level activities..." },
//       { title: "Invoice Designing", description: "Invoice Designing as per your requirement..." },
//     ],
//   };






//   return (
//     <Element name="vehicle-modules" className="vehicle-modules" id="vehicle-modules">
//       <h2 className="modules-title">{selectedVehicle.charAt(0).toUpperCase() + selectedVehicle.slice(1)} Verticles</h2>
//       <div className="modules-list">
//         {modules[selectedVehicle].map((module, index) => (
//           <div key={index} className="module-item">
//             <h3 className="module-title">{module.title}</h3>
//             <p className="module-description">{module.description}</p>
//           </div>
//         ))}
//       </div>
//     </Element>
//   );
// };

// const Customization = () => {
//   const [selectedVehicle, setSelectedVehicle] = useState(null);
//   const navigate = useNavigate();

//   const handleCardClick = (vehicle) => {
//     setSelectedVehicle(vehicle); // Set the selected vehicle, triggering useEffect
//   };


//       const productData = [
//       {
//         category: 'Major Verticles',
//         title: 'Smartly built to manage student admissions, fees, academics, transport, hostel, payroll, and digital parent alerts',
//         image: single_user,
//       },
//       {
//         category: 'Medium Verticles',
//         title: 'Compact business tools for sales tracking, messaging, asset control, and barcode management.',
//         image: multi_user,
//       },
//       {
//         category: 'Minor Verticles',
//         title: 'Essential utilities for contact management, user tracking, and custom invoicing.',
//         image: enterprise_mode,
        
//       },
//     ];


//   useEffect(() => {
//     if (selectedVehicle) {
//       // Wait for the DOM to update with VehicleModules, then scroll
//       const targetElement = document.getElementById('vehicle-modules');
//       if (targetElement) {
//         scroll.scrollTo(targetElement.offsetTop, {
//           duration: 800,
//           smooth: 'easeInOutQuint',
//         });
//       }
//     }
//   }, [selectedVehicle]); // Run this effect whenever selectedVehicle changes

//   const handleBackToHome = () => {
//     navigate('/');
//   };

//   return (
//     <div style={{
//           overflowY: 'auto',
//           height: 'calc(100vh - 60px)', // adjust depending on navbar height
//           scrollBehavior: 'smooth',
//             scrollbarWidth: 'none',         // Firefox
//     msOverflowStyle: 'none',        // IE 10+
//         }} className="customization">
//       <Element name="customization-banner" className="customization_banner" id="customization-banner">
//         {/* <CustomNav /> */}
//         <div className="customization-overlay"></div>
//         <div className="customization_content_div">
//           <h2>Customization</h2>
//         </div>
//       </Element>

//       {/* Back to Home Button */}
//       <button className="back-to-home-btn" onClick={handleBackToHome}>
//         Back to Home
//       </button>

//       {/* <Element name="vehicles-container" className="vehicles-container" id="vehicles-container">
//         <h2 className="vehicles-title">Verticles</h2>
//         <div className="vehicles-cards">
//           <div className="vehicle-card major" onClick={() => handleCardClick('major')}>
//             <div className="card-overlay"></div>
//             <div className="card-content">
//               <h3 className="card-header">Major Verticles</h3>
//               <p className="card-description">
//                 Smartly built to manage student admissions, fees, academics, transport, hostel, payroll, and digital parent alerts.
//               </p>
//             </div>
//           </div>

//           <div className="vehicle-card medium" onClick={() => handleCardClick('medium')}>
//             <div className="card-overlay"></div>
//             <div className="card-content">
//               <h3 className="card-header">Medium Verticles</h3>
//               <p className="card-description">
//                 Compact business tools for sales tracking, messaging, asset control, and barcode management.
//               </p>
//             </div>
//           </div>

//           <div className="vehicle-card minor" onClick={() => handleCardClick('minor')}>
//             <div className="card-overlay"></div>
//             <div className="card-content">
//               <h3 className="card-header">Minor Verticles</h3>
//               <p className="card-description">
//                 Essential utilities for contact management, user tracking, and custom invoicing.
//               </p>
//             </div>
//           </div>
//         </div>
//       </Element> */}

//       {/* <Products/> */}

//       <div className="products-container">


//           <div className="products-header">
//                   <p className="products-subtitle"> <SiReasonstudios /> <span> Verticles </span> </p>
//                   <div className="products-title"> <h2> Mastering Accounts, </h2> <h2> Driving Success. </h2> </div>
//                 </div>
//                 <div className="products-grid">
//                   {productData.map((product, index) => (
//                     <div key={index} className="product-card">
//                       <img src={product.image}  className="product-image" />
//                       <p className="product-category">{product.category}</p>
//                       <h2 className="product-title">{product.title}</h2>
//                       {index === 1 && <span className="product-arrow">→</span>}
//                     </div>
//                   ))}
//                 </div>


//       </div>

//       {selectedVehicle && <VehicleModules selectedVehicle={selectedVehicle} />}

//       <Element name="footer" id="footer">
//         <Footer />
//       </Element>
//     </div>
//   );
// };

// export default Customization;


import React, { useState, useEffect } from 'react';
import { Element } from 'react-scroll';
import { useNavigate } from 'react-router-dom';
import Footer from '../../Footer/Footer';
import { SiReasonstudios } from 'react-icons/si';

import major from "../../../assets/images/verticle.jpg";
import medium from "../../../assets/images/verticle_majour.webp";
import minor from "../../../assets/images/verticle_medium.jpg";
// import customization from "../../../assets/images/customization.jpg";

import "./Customization.scss";

const VehicleModules = ({ selectedVehicle }) => {
  const modules = {
    major: [
      { title: "Educational Institute Module", description: "A complete Educational Institute module developed in Tally.ERP9 Platform..." },
      { title: "Solutions for Cell Phone & Accessories Industry", description: "A full-fledged solution on Tally.ERP 9 platform..." },
      { title: "Integration Module", description: "Integration between third party software with Tally.ERP9..." },
      { title: "White Goods Industry", description: "A full-fledged solution on Tally Platform..." },
    ],
    medium: [
      { title: "Salesman Module", description: "Salesman entry while invoicing..." },
      { title: "SMS Module", description: "SMS Module for Tally.ERP 9 is a unique CRM tool..." },
      { title: "Barcode Module", description: "Generating Barcodes within Tally.ERP9..." },
      { title: "Fixed Assets Register", description: "Recording of Fixed Assets and calculations of Depreciations..." },
    ],
    minor: [
      { title: "Address Book", description: "Gives you a one screen information of all your Customers/Vendors..." },
      { title: "User Activity Log", description: "Gives you a complete information of User level activities..." },
      { title: "Invoice Designing", description: "Invoice Designing as per your requirement..." },
    ],
  };

  return (
    <div className="vehicle-modules">
      <h2 className="modules-title">{selectedVehicle.charAt(0).toUpperCase() + selectedVehicle.slice(1)} Verticles</h2>
      <div className="modules-list">
        {modules[selectedVehicle].map((module, index) => (
          <div key={index} className="module-item">
            <h3 className="module-title">{module.title}</h3>
            <p className="module-description">{module.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const Customization = () => {
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();

  const handleCardClick = (vehicle) => {
    setSelectedVehicle(vehicle);
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  const productData = [
    {
      category: 'Major Verticles',
      title: 'Smartly built to manage student admissions, fees, academics, transport, hostel, payroll, and digital parent alerts',
      image: major,
      type: 'major',
    },
    {
      category: 'Medium Verticles',
      title: 'Compact business tools for sales tracking, messaging, asset control, and barcode management.',
      image: medium,
      type: 'medium',
    },
    {
      category: 'Minor Verticles',
      title: 'Essential utilities for contact management, user tracking, and custom invoicing.',
      image: minor,
      type: 'minor',
    },
  ];

  useEffect(() => {

    if (showPopup) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [showPopup]);

  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <div style={{
          overflowY: 'auto',
          height: 'calc(100vh - 60px)', // adjust depending on navbar height
          scrollBehavior: 'smooth',
            scrollbarWidth: 'none',         // Firefox
    msOverflowStyle: 'none',        // IE 10+
        }} className="customization">
      <Element name="customization-banner" className="customization_banner" id="customization-banner">
        <div className="customization-overlay"></div>
        <div className="customization_content_div">
          <h2>Customization</h2>
        </div>
      </Element>

      <button className="back-to-home-btn" onClick={handleBackToHome}>
        Back to Home
      </button>

  <div className="products-container">
  <div className="products-header">
    <p className="products-subtitle"><SiReasonstudios /> <span> Verticles </span></p>
    <div className="products-title">
      <h2> Mastering Accounts, </h2>
      <h2> Driving Success. </h2>
    </div>
  </div>
  <div className="products-grid">
    {productData.map((product, index) => (
      <div key={index} className="product-card" onClick={() => handleCardClick(product.type)}>
        <img src={product.image} className="product-image" alt={product.category} />
        <p className="product-category">{product.category}</p>
        <h2 className="product-title">{product.title}</h2>
        {index === 1 && <span className="product-arrow">→</span>}
      </div>
    ))}
  </div>
</div>


      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content slide-in">
            <button className="close-button" onClick={closePopup}>×</button>
            <VehicleModules selectedVehicle={selectedVehicle} />
          </div>
        </div>
      )}

      <Element name="footer" id="footer">
        <Footer />
      </Element>
    </div>
  );
};

export default Customization;
