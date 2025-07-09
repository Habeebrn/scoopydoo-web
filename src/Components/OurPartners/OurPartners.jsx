
import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './OurPartners.scss';
import iconithihad from "../../assets/images/ithihad logo.png"
// import delta from "../../ImageFiles/delta.png"
// import iranair from "../../ImageFiles/iran air.png"
// import qatarairways from "../../ImageFiles/qatar airways.png"

const OurPartners = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 1 } },
      { breakpoint: 600, settings: { slidesToShow: 1, slidesToScroll: 1 } }
    ]
  };



  return (
    <div className="slider-container">
      <Slider {...settings}>

        {/* {slides.map((slide) => ( */}
          <div  className="slide">
            <div className="slide-content">
              <img src={iconithihad} />
             
            </div>
          </div>


          <div  className="slide">
            <div className="slide-content">
              <img src={iconithihad} />
             
            </div>
          </div>


          <div  className="slide">
            <div className="slide-content">
              <img src={iconithihad} />
             
            </div>
          </div>

          <div  className="slide">
            <div className="slide-content">
              <img src={iconithihad} />
             
            </div>
          </div>



        {/* ))} */}
      </Slider>
    </div>
  );
};

export default OurPartners;