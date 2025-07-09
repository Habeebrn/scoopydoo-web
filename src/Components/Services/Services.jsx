// import React from 'react';
// import './Services.scss';



// const Services = () => {
//   return (
//     <section className="services-container">


//       <div className="header_wrapper">
//       <div className="services-header">
//         <p className="services-subtitle">Our Solutions</p>
//         <h1 className="services-title">Tailored Business Solutions for our Corporates.</h1>
//       </div>
//       <button className="services-button">
//         More Services <span className="button-arrow">→</span>
//       </button>

//       </div>

//       <div className="services-grid">

//         <div className="service-card">
//           <div className="card-header">
//             <div className="card-icon">
//               <svg className="icon-svg" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M4 4h16v16H4z" />
//               </svg>
//             </div>
//             <h2 className="card-title">Business Strategy Development</h2>
//           </div>

//           <div className="card-content">

//                      <p className="card-description">
//             Through a combination of data-driven insights and innovative approaches, we work closely with you to develop customized:
//           </p>
//           <ul className="card-list">
//             <li>Expansion Strategies</li>
//             <li>Operational Efficiency</li>
//             <li>Competitive Edge</li>
//           </ul>


//           </div>


 

//         </div>

     
//         <div className="service-card">
//           <div className="card-header">
//             <div className="card-icon">
//               <svg className="icon-svg" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M4 4h16v16H4z" />
//               </svg>
//             </div>
//             <h2 className="card-title">Business Strategy Development</h2>
//           </div>

//           <div className="card-content">

//                      <p className="card-description">
//             Through a combination of data-driven insights and innovative approaches, we work closely with you to develop customized:
//           </p>
//           <ul className="card-list">
//             <li>Expansion Strategies</li>
//             <li>Operational Efficiency</li>
//             <li>Competitive Edge</li>
//           </ul>

      
//           </div>

          


 

//         </div>

//         <div className="service-card">
//           <div className="card-header">
//             <div className="card-icon">
//               <svg className="icon-svg" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M4 4h16v16H4z" />
//               </svg>
//             </div>
//             <h2 className="card-title">Business Strategy Development</h2>
//           </div>

//           <div className="card-content">

//                      <p className="card-description">
//             Through a combination of data-driven insights and innovative approaches, we work closely with you to develop customized:
//           </p>
//           <ul className="card-list">
//             <li>Expansion Strategies</li>
//             <li>Operational Efficiency</li>
//             <li>Competitive Edge</li>
//           </ul>

      
//           </div>

          


 

//         </div>

//                 <div className="service-card">
//           <div className="card-header">
//             <div className="card-icon">
//               <svg className="icon-svg" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M4 4h16v16H4z" />
//               </svg>
//             </div>
//             <h2 className="card-title">Business Strategy Development</h2>
//           </div>

//           <div className="card-content">

//                      <p className="card-description">
//             Through a combination of data-driven insights and innovative approaches, we work closely with you to develop customized:
//           </p>
//           <ul className="card-list">
//             <li>Expansion Strategies</li>
//             <li>Operational Efficiency</li>
//             <li>Competitive Edge</li>
//           </ul>

      
//           </div>

          


 

//         </div>



          
//       </div>
//     </section>
//   );
// };

// export default Services;



import React from 'react';
import './Services.scss';

import { MdSupportAgent } from 'react-icons/md';
import { BsGearFill } from 'react-icons/bs';
import { AiOutlineSync } from 'react-icons/ai';
import { FaArrowRight, FaHandshake } from 'react-icons/fa';
import { GoArrowUpRight } from 'react-icons/go';
import { useNavigate } from 'react-router-dom';

const Services = () => {

   const navigate = useNavigate();
  return (
    <section className="services-container">
      <div className="header_wrapper">
        <div className="services-header">
          <p className="services-subtitle"> <span> Our Solutions  </span></p>
          <h1 className="services-title">Empowering Businesses with  <span>Tally Solutions </span> </h1>
        </div>
        <button onClick={() => navigate('/customization')} className="services-button">
        <span>  More Services </span>  <span className="button-arrow"> <FaArrowRight />

 </span>
        </button>
      </div>

      <div className="services-grid">

        {/* Onsite & Remote Assistance */}
        <div className="service-card">
          <div className="card-header">
            <div className="card-icon"><MdSupportAgent size={28} color='#ffbf02' /></div>
            <h2 className="card-title">Onsite & Remote Assistance</h2>
          </div>
          <div className="card-content">
            <p className="card-description">
              Our experts are always within your reach—whether onsite or remote—to resolve queries and ensure smooth functioning.
            </p>
            <ul className="card-list">
              <li>Quick issue resolution</li>
              <li>Flexible support options</li>
              <li>Personalized attention</li>
            </ul>
          </div>
        </div>

        {/* Tally Implementation */}
        <div className="service-card">
          <div className="card-header">
            <div className="card-icon"><BsGearFill size={24}  color='#ffbf02'/></div>
            <h2 className="card-title">Tally Implementation</h2>
          </div>
          <div className="card-content">
            <p className="card-description">
              We offer comprehensive implementation of Tally with live data setup tailored to your business workflows.
            </p>
            <ul className="card-list">
              <li>End-to-end setup</li>
              <li>Live data training</li>
              <li>Process mapping</li>
            </ul>
          </div>
        </div>

        {/* Data Sync & Integration */}
        <div className="service-card">
          <div className="card-header">
            <div className="card-icon"><AiOutlineSync size={28} color='#ffbf02'/></div>
            <h2 className="card-title">Data Sync & Integration</h2>
          </div>
          <div className="card-content">
            <p className="card-description">
              Experience real-time synchronization of Tally data across multiple locations for better operational control.
            </p>
            <ul className="card-list">
              <li>Centralized access</li>
              <li>Secure transfer</li>
              <li>Real-time updates</li>
            </ul>
          </div>
        </div>

        {/* ASC */}
        <div className="service-card">
          <div className="card-header">
            <div className="card-icon"><FaHandshake size={26} color='#ffbf02'/></div>
            <h2 className="card-title">Annual Service Contract (ASC)</h2>
          </div>
          <div className="card-content">
            <p className="card-description">
              Enjoy one year of priority support with access to 55+ powerful modules including reports, add-ons, and expert guidance.
            </p>
            <ul className="card-list">
              <li>Telephonic & remote help</li>
              <li>Addon modules & reports</li>
              <li>Proactive maintenance</li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;
