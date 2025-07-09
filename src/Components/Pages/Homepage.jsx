

// import Navbar from '../Navbar/Navbar';
// import Banner from '../Banner/Banner';
// import OurPartners from '../OurPartners/OurPartners';
// import About_us from '../AboutUs/AboutUs';
// import Products from '../Products/Products';
// import Download from '../Download/Download';
// import Services from '../Services/Services';
// import ContactUs from '../LetsConnect/LetsConnect';
// import Footer from '../Footer/Footer';

// const Homepage = () => {
//   return (

//     // <div className="background-container">
//     <div style={{ overflowY: 'auto', height: '100vh' }} >
      
//       {/* <Header /> */}
//       <Navbar />
//       <Banner />
//       <OurPartners />
//       <About_us />
//       <Products />
//       <Download />
//       <Services />
//       <ContactUs />
//       <Footer />
//     </div>

//       // </div>
//   );
// };

// export default Homepage;

// import { Element } from 'react-scroll';
//    import Navbar from '../Navbar/Navbar';
//    import Banner from '../Banner/Banner';
//    import OurPartners from '../OurPartners/OurPartners';
//    import About_us from '../AboutUs/AboutUs';
//    import Products from '../Products/Products';
//    import Download from '../Download/Download';
//    import Services from '../Services/Services';
//    import ContactUs from '../LetsConnect/LetsConnect';
//    import Footer from '../Footer/Footer';

//    const getScrollDuration = (distance) => {
//   const baseDuration = 2000;
//   const speedFactor = Math.abs(distance) / 500;
//   return Math.max(1000, baseDuration - speedFactor * 500);
// };


//    const Homepage = () => {
//      return (
//        <div className='home'>
//          <Element name="navbar">
//            <Navbar  getScrollDuration={getScrollDuration} />
//          </Element>
//          <Element name="main-page">
//            <Banner />
//          </Element>
//          <Element name="ourpartners">
//            <OurPartners />
//          </Element>
//          <Element name="about-us">
//            <About_us />
//          </Element>
//          <Element name="products">
//            <Products />
//          </Element>
//          <Element name="download">
//            <Download />
//          </Element>
//          <Element name="service">
//            <Services />
//          </Element>
//          <Element name="contactUs">
//            <ContactUs />
//          </Element>
//          <Element name="footer">
//            <Footer />
//          </Element>
//        </div>
//      );
//    };

//    export default Homepage;







// import { Element } from 'react-scroll';

// import Navbar from '../Navbar/Navbar';
// import Banner from '../Banner/Banner';
// import OurPartners from '../OurPartners/OurPartners';
// import About_us from '../AboutUs/AboutUs';
// import Products from '../Products/Products';
// import Download from '../Download/Download';
// import Services from '../Services/Services';
// import ContactUs from '../LetsConnect/LetsConnect';
// import Footer from '../Footer/Footer';

// // Scroll duration calculator function
// const getScrollDuration = (distance) => {
//   const baseDuration = 2000; // base scroll time in ms
//   const speedFactor = Math.abs(distance) / 500; // adjust this for faster/slower scrolls
//   return Math.max(1000, baseDuration - speedFactor * 500); // min 1s
// };

// const Homepage = () => {
//   return (
//     <div className="home"     id="scroll-container"
//         style={{
//           marginTop: 50,
//           height: "calc(100vh - 50px)",
//           overflowY: "auto",
//           scrollBehavior: "smooth", // just in case
//         }}>
//       <Element name="navbar">
//         <Navbar getScrollDuration={getScrollDuration} />
//       </Element>

//       <Element name="main-page">
//         <Banner />
//       </Element>

//       <Element name="ourpartners">
//         <OurPartners />
//       </Element>

//       <Element name="about-us">
//         <About_us />
//       </Element>

//       <Element name="products">
//         <Products />
//       </Element>

//       <Element name="download">
//         <Download />
//       </Element>

//       <Element name="service">
//         <Services />
//       </Element>

//       <Element name="contactUs">
//         <ContactUs />
//       </Element>

//       <Element name="footer">
//         <Footer />
//       </Element>
//     </div>
//   );
// };

// export default Homepage;


import { Element } from 'react-scroll';

import Navbar from '../Navbar/Navbar';
import Banner from '../Banner/Banner';
// import OurPartners from '../OurPartners/OurPartners';
import About_us from '../AboutUs/AboutUs';
import Products from '../Products/Products';
import Download from '../Download/Download';
import Services from '../Services/Services';
import ContactUs from '../LetsConnect/LetsConnect';
import Footer from '../Footer/Footer';

const Homepage = () => {
  return (
    <>
      {/* Navbar stays outside the scrollable area */}
      <Navbar />

      {/* Scrollable area */}
      <div
        id="scroll-container"
        style={{
          overflowY: 'auto',
          height: 'calc(100vh - 60px)', // adjust depending on navbar height
          scrollBehavior: 'smooth',
            scrollbarWidth: 'none',         // Firefox
    msOverflowStyle: 'none',        // IE 10+
        }}
      >
        <Element name="main-page">
          <Banner />
        </Element>
{/* 
        <Element name="ourpartners">
          <OurPartners />
        </Element> */}

        <Element name="about-us">
          <About_us />
        </Element>

        <Element name="products">
          <Products />
        </Element>

        <Element name="download">
          <Download />
        </Element>

        <Element name="service">
          <Services />
        </Element>

        <Element name="contactUs">
          <ContactUs />
        </Element>

        <Element name="footer">
          <Footer />
        </Element>
      </div>
    </>
  );
};

export default Homepage;
