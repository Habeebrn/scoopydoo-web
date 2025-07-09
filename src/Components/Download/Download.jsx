import React from 'react';
import './Download.scss';


const Download = () => {
  const progress = 80; // Percentage value from the sketch

  return (

//     <section className="download-container">




//       <div className="dowload_sec_1">

//       </div>


// <div className="dowload_sec_2">

//     <div className="tally-download-container">
//       <h1 className="tally-download-title">Download TallyPrime</h1>

//       <div className="tally-download-div">

//         <div className="p">
//           Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nostrum asperiores aliquam corrupti impedit, quibusdam quis doloribus in ea obcaecati nam veritatis sapiente minima magni eos enim dolorum voluptatum nobis rerum.
//         </div>
        
//         <a
//             href="https://tallysolutions.com/download/"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="tally-download-button"
//           >
//             Download <span className="download-icon">↓</span>
//           </a>

        
     
//       </div>
//     </div>

        
//       </div>



//     </section>
<section className="download-container">
  <div className="download-sec-1">
  </div>
  <div className="download-sec-2">
    <div className="tally-download-container">
      <h1 className="tally-download-title">Download TallyPrime </h1>
      <div className="tally-download-div">
        <p className="p">
          As a trusted 3-star Tally Certified Partner in Manjeri, Kerala, Nekton Business Solutions delivers TallyPrime, the leading accounting solution for businesses. Enjoy GST-compliant invoicing, inventory management, and real-time insights. Download the 7-day free trial today and benefit from our expert support and training.
        </p>
        <a
          href="https://tallysolutions.com/download/"
          target="_blank"
          rel="noopener noreferrer"
          className="tally-download-button"
        >
          Download TallyPrime <span className="download-icon">↓</span>
        </a>
      </div>
    </div>
  </div>
</section>

  );
};

export default Download;