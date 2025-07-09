import React, { useEffect } from 'react';
import './Products.scss';

import img from "../../assets/images/client_img.webp";
import single_user from "../../assets/images/sigle_user.webp";
import multi_user from "../../assets/images/multi-user.webp";
import enterprise_mode from "../../assets/images/enterprise-mode.webp";

import { SiReasonstudios } from 'react-icons/si';
import AOS from 'aos';

const Products = () => {

    useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true, // animate only once
    });
  }, []);
  

  const productData = [
    {
      category: 'Tally Prime - Single User',
      title: 'Streamlined Bookkeeping for Solo Entrepreneurs',
      image: single_user,
      rate : "22,500+ 18% tax"
    },
    {
      category: 'Tally Prime - Multi-User',
      title: 'Enhance Collaboration with Effortless Multi-User Support',
      image: multi_user,
      rate : "67,500+ 18%tax"
    },
    {
      category: 'TallyPrime Server',
      title: 'Robust Efficiency for Enterprise Management',
      image: enterprise_mode,
      rate : "67500+ 18% tax"
      
    },
  ];

  return (
    <section className="products-container">
      <div className="products-header" >
        <p className="products-subtitle"> <SiReasonstudios /> <span> Proud Projects </span> </p>
        <div className="products-title"> <h2> Mastering Accounts, </h2> <h2> Driving Success. </h2> </div>
      </div>
      <div className="products-grid">
        {productData.map((product, index) => (
          <div key={index} className="product-card">
            <img src={product.image} alt={product.title} className="product-image" />
            <p className="product-category">{product.category}</p>
             <h5 className="product-rate">{product.rate}</h5>
            <h2 className="product-title">{product.title}</h2>
           
            {index === 1 && <span className="product-arrow">→</span>}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;