


// import React, { useEffect, useRef } from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import "./BestCourses.scss";

// import sipUp from "../../assets/images/Pruducts/sipupScoopyDoo.jpg";
// import kulfie from "../../assets/images/Pruducts/kulfie.jpg";
// import cupIceCream from "../../assets/images/Pruducts/cupIceCream.jpg";
// import box4l from "../../assets/images/Pruducts/kgiceCream.jpg";

// const BestCourses = () => {
//   const sliderRef = useRef(null);

//   const settings = {
//     dots: false,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 2000,
//     pauseOnHover: true,
//     arrows: true,
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: { slidesToShow: 3, slidesToScroll: 1, arrows: true },
//       },
//       {
//         breakpoint: 800,
//         settings: { slidesToShow: 2, slidesToScroll: 1, arrows: false },
//       },
//       {
//         breakpoint: 480,
//         settings: { slidesToShow: 1, slidesToScroll: 1, arrows: false },
//       },
//     ],
//   };

//   useEffect(() => {
//     if (sliderRef.current) {
//       sliderRef.current.slickPlay();
//     }
//   }, []);

//   const products = [
//     {
//       id: 1,
//       title: "Traditional Kulfi",
//       description:
//         "Authentic Indian kulfi made with rich milk and natural flavors. A timeless classic loved by all ages.",
//       image: kulfie,
//     },
//     {
//       id: 2,
//       title: "Sip-Up Ice Cream",
//       description:
//         "Fun, refreshing, and mess-free! Perfect for kids and on-the-go chilling moments.",
//       image: sipUp,
//     },
//     {
//       id: 3,
//       title: "Cup Ice Cream",
//       description:
//         "Single-serve creamy cups in a variety of flavors – convenient and always delicious.",
//       image: cupIceCream,
//     },
//    {
//   id: 4,
//   title: "4L Family Pack (Vanilla, Mango, Strawberry)",
//   description:
//     "4L box in Vanilla, Mango & Strawberry – perfect for families, parties, and shop supplies.",
//   image: box4l, // replace with your 4L pack image import
// }
//   ];

//   return (
//     <section className="best-courses">
//       <h2 className="section-title">Our Ice Cream Specials</h2>
//       <p className="section-subtitle">
//         From creamy kulfis to fun sip-ups, ScoopyDoo brings happiness in every
//         scoop. Available at our outlets and partner shops!
//       </p>

//       <Slider ref={sliderRef} {...settings}>
//         {products.map((item) => (
//           <div key={item.id} className="course-slide">
//             <div className="course-card">
//               <img
//                 src={item.image}
//                 alt={item.title}
//                 className="course-image"
//               />
//               <h3>{item.title}</h3>
//               <p>{item.description}</p>
//               <button
//                 className="enroll-button"
//                 onClick={() =>
//                   alert(
//                     `Visit our nearest outlet or ask at your favorite shop for "${item.title}"!`
//                   )
//                 }
//               >
//                 Try Now <span className="arrow">➔</span>
//               </button>
//             </div>
//           </div>
//         ))}
//       </Slider>
//     </section>
//   );
// };

// export default BestCourses;




import React, { useEffect, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./BestCourses.scss";

import sipUp from "../../assets/images/Pruducts/sipupScoopyDoo.jpg";
import kulfie from "../../assets/images/Pruducts/kulfie.jpg";
import cupIceCream from "../../assets/images/Pruducts/cupIceCream.jpg";
import box4l from "../../assets/images/Pruducts/kgiceCream.jpg";

const BestCourses = () => {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3, slidesToScroll: 1, arrows: true },
      },
      {
        breakpoint: 800,
        settings: { slidesToShow: 2, slidesToScroll: 1, arrows: false },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1, slidesToScroll: 1, arrows: false },
      },
    ],
  };

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.slickPlay();
    }
  }, []);

  // 🔗 WhatsApp click handler
  const handleWhatsAppOrder = (item) => {
    const phoneNumber = "9947221882";
    const message = `Hi ScoopyDoo 👋,\n\nI’m interested in *${item.title}*.\n🍦 Details: ${item.description}\n\nPlease share availability and price.`;
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappURL, "_blank");
  };

  const products = [
    {
      id: 1,
      title: "Traditional Kulfi",
      description:
        "Authentic Indian kulfi made with rich milk and natural flavors. A timeless classic loved by all ages.",
      image: kulfie,
    },
    {
      id: 2,
      title: "Sip-Up Ice Cream",
      description:
        "Fun, refreshing, and mess-free! Perfect for kids and on-the-go chilling moments.",
      image: sipUp,
    },
    {
      id: 3,
      title: "Cup Ice Cream",
      description:
        "Single-serve creamy cups in a variety of flavors – convenient and always delicious.",
      image: cupIceCream,
    },
    {
      id: 4,
      title: "4L Family Pack (Vanilla, Mango, Strawberry)",
      description:
        "4L box in Vanilla, Mango & Strawberry – perfect for families, parties, and shop supplies.",
      image: box4l,
    },
  ];

  return (
    <section className="best-courses">
      <h2 className="section-title">Our Ice Cream Specials</h2>
      <p className="section-subtitle">
        From creamy kulfis to fun sip-ups, ScoopyDoo brings happiness in every
        scoop. Available at our outlets and partner shops!
      </p>

      <Slider ref={sliderRef} {...settings}>
        {products.map((item) => (
          <div key={item.id} className="course-slide">
            <div className="course-card">
              <img
                src={item.image}
                alt={item.title}
                className="course-image"
              />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <button
                className="enroll-button"
                onClick={() => handleWhatsAppOrder(item)}
              >
                Try Now <span className="arrow">➔</span>
              </button>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default BestCourses;

