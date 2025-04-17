import React from "react";
// import { scroller } from "react-scroll";
import UseheroBreakPoint from "./BreakPoint";
import Shedule from "../Schedule/Schedule";
import "./Banner.css";
import { TbPhoneCall } from "react-icons/tb";
import { LuArrowDownRight } from "react-icons/lu";

import { assets } from "../../assets/Assets";

const Banner = () => {
  const breakpoint = UseheroBreakPoint();

  const isMobile = breakpoint <= 470;

  return (
    <div className="hero">

      <div className="hero_wrapper">

     
      
      <div className="hero_cotent_box_1">

        <div className="startLogo">
        <div className="startLogoImgWrap">
          <img src={assets.starLogo} alt="" />
        </div>
        </div>

        <div className="logo_text">
          <h3>
            Your Tally Solutions Partner!
             {/* YOUR TALLY SOLUTION PARTNER ! */}
             </h3>
        </div>
        <h2>Certified. Authorized. Reliable.</h2>
        

        {isMobile ? (
          <p>
            Innovative solutions to elevate your brand, drive growth, and
            transform your digital presence.
          </p>
        ) : (
          <p>
            Empowering businesses with certified Tally solutions to streamline operations, enhance efficiency, and drive sustainable growth in the digital era.
          </p>
        )}
        <div className="herBtnContainer">
          {/* <div className="getInBtn">
           <TbPhoneCall /> 
            Call Us now
          </div> */}
          <a href="tel:8111968082" className="getInBtn">
  Call Us now
</a>
{/* 
          <div className="larnMoreBtn">
            Our Cources <LuArrowDownRight />
          </div> */}
        </div>
      </div>
{/* 
      <div className="hero_cotent_box_2">

      </div> */}
      </div>
    </div>
  );
};

export default Banner;
