



// import React from 'react';
// import './Services.scss';

// import { MdSupportAgent } from 'react-icons/md';
// import { BsGearFill } from 'react-icons/bs';
// import { AiOutlineSync } from 'react-icons/ai';
// import { FaArrowRight, FaHandshake } from 'react-icons/fa';
// import { GoArrowUpRight } from 'react-icons/go';
// import { useNavigate } from 'react-router-dom';

// const Services = () => {

//    const navigate = useNavigate();
//   return (
//     <section className="services-container">
//       <div className="header_wrapper">
//         <div className="services-header">
//           <p className="services-subtitle"> <span> Our Solutions  </span></p>
//           <h1 className="services-title">Empowering Businesses with  <span>Tally Solutions </span> </h1>
//         </div>
//         <button onClick={() => navigate('/customization')} className="services-button">
//         <span>  More Services </span>  <span className="button-arrow"> <FaArrowRight />

//  </span>
//         </button>
//       </div>

//       <div className="services-grid">

//         {/* Onsite & Remote Assistance */}
//         <div className="service-card">
//           <div className="card-header">
//             <div className="card-icon"><MdSupportAgent size={28} color='#ffbf02' /></div>
//             <h2 className="card-title">Onsite & Remote Assistance</h2>
//           </div>
//           <div className="card-content">
//             <p className="card-description">
//               Our experts are always within your reach—whether onsite or remote—to resolve queries and ensure smooth functioning.
//             </p>
//             <ul className="card-list">
//               <li>Quick issue resolution</li>
//               <li>Flexible support options</li>
//               <li>Personalized attention</li>
//             </ul>
//           </div>
//         </div>

//         {/* Tally Implementation */}
//         <div className="service-card">
//           <div className="card-header">
//             <div className="card-icon"><BsGearFill size={24}  color='#ffbf02'/></div>
//             <h2 className="card-title">Tally Implementation</h2>
//           </div>
//           <div className="card-content">
//             <p className="card-description">
//               We offer comprehensive implementation of Tally with live data setup tailored to your business workflows.
//             </p>
//             <ul className="card-list">
//               <li>End-to-end setup</li>
//               <li>Live data training</li>
//               <li>Process mapping</li>
//             </ul>
//           </div>
//         </div>

//         {/* Data Sync & Integration */}
//         <div className="service-card">
//           <div className="card-header">
//             <div className="card-icon"><AiOutlineSync size={28} color='#ffbf02'/></div>
//             <h2 className="card-title">Data Sync & Integration</h2>
//           </div>
//           <div className="card-content">
//             <p className="card-description">
//               Experience real-time synchronization of Tally data across multiple locations for better operational control.
//             </p>
//             <ul className="card-list">
//               <li>Centralized access</li>
//               <li>Secure transfer</li>
//               <li>Real-time updates</li>
//             </ul>
//           </div>
//         </div>

//         {/* ASC */}
//         <div className="service-card">
//           <div className="card-header">
//             <div className="card-icon"><FaHandshake size={26} color='#ffbf02'/></div>
//             <h2 className="card-title">Annual Service Contract (ASC)</h2>
//           </div>
//           <div className="card-content">
//             <p className="card-description">
//               Enjoy one year of priority support with access to 55+ powerful modules including reports, add-ons, and expert guidance.
//             </p>
//             <ul className="card-list">
//               <li>Telephonic & remote help</li>
//               <li>Addon modules & reports</li>
//               <li>Proactive maintenance</li>
//             </ul>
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
import { BsShop } from 'react-icons/bs';
import { AiOutlineSync } from 'react-icons/ai';
import { FaArrowRight, FaIceCream } from 'react-icons/fa';
import { GiIcePop } from 'react-icons/gi';
import { useNavigate } from 'react-router-dom';

const Services = () => {
  const navigate = useNavigate();

  return (
    <section className="services-container">
      <div className="header_wrapper">
        <div className="services-header">
          <p className="services-subtitle"><span>Our Services</span></p>
          <h1 className="services-title">
            Spreading Joy with <span>ScoopyDoo Ice Cream</span>
          </h1>
        </div>
        <button  className="services-button">
          <span>Explore More</span>  
          <span className="button-arrow"><FaArrowRight /></span>
        </button>
      </div>

      <div className="services-grid">

        {/* Wide Range of Flavors */}
        <div className="service-card">
          <div className="card-header">
            <div className="card-icon"><FaIceCream size={28} color='#ff4d6d' /></div>
            <h2 className="card-title">Wide Range of Flavors</h2>
          </div>
          <div className="card-content">
            <p className="card-description">
              From classic vanilla to exciting seasonal scoops, our ice creams are crafted to satisfy every taste bud.
            </p>
            <ul className="card-list">
              <li>Classic favorites & new creations</li>
              <li>Quality ingredients</li>
              <li>Options for all age groups</li>
            </ul>
          </div>
        </div>

        {/* Retail Outlets */}
        <div className="service-card">
          <div className="card-header">
            <div className="card-icon"><BsShop size={26} color='#ff4d6d' /></div>
            <h2 className="card-title">Retail Outlets</h2>
          </div>
          <div className="card-content">
            <p className="card-description">
              Visit our exclusive outlets and experience the joy of fresh scoops, sundaes, and ice cream treats with family & friends.
            </p>
            <ul className="card-list">
              <li>Comfortable & fun ambience</li>
              <li>Freshly served scoops</li>
              <li>Perfect hangout spots</li>
            </ul>
          </div>
        </div>

        {/* Shop & Cafe Supply */}
        <div className="service-card">
          <div className="card-header">
            <div className="card-icon"><AiOutlineSync size={28} color='#ff4d6d' /></div>
            <h2 className="card-title">Shop & Café Supply</h2>
          </div>
          <div className="card-content">
            <p className="card-description">
              We proudly supply our products to supermarkets, grocery shops, and cafés, helping them delight their customers with our ice creams.
            </p>
            <ul className="card-list">
              <li>Strong B2B partnerships</li>
              <li>Consistent product availability</li>
              <li>Trusted by retail businesses</li>
            </ul>
          </div>
        </div>

        {/* Seasonal Specials */}
        <div className="service-card">
          <div className="card-header">
            <div className="card-icon"><GiIcePop size={28} color='#ff4d6d' /></div>
            <h2 className="card-title">Seasonal Specials</h2>
          </div>
          <div className="card-content">
            <p className="card-description">
              We launch limited-time flavors and festival specials that keep our customers excited throughout the year.
            </p>
            <ul className="card-list">
              <li>Festive & cultural flavors</li>
              <li>Monthly new scoops</li>
              <li>Exclusive shop-only launches</li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;
