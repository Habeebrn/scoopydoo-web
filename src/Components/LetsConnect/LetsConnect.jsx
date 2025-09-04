


"use client";
import React, { useState } from "react";
import "./LetsConnect.scss";




const ContactUs = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
  

      const response = await fetch(
  "https://script.google.com/macros/s/AKfycbwvmK9sZohfH07ORGo09eidpD3OZpf3pN1RSCD2ZFAA3AggcTxgOqzqSntm4KAvKykd/exec",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams(formData),
  }
);

const result = await response.json();
console.log("Response:", result);
// ... rest of the code


      if (response.ok) {
        // toast.success("Message sent successfully!");
        setTimeout(() => window.location.reload(), 3000);
      } else {
        throw new Error("Submission failed.");
      }
    } catch (error) {
      // toast.error("Something went wrong. Please try again later.");
      console.error(error);
    }
  };

  return (
    <section className="contact-us">

      <div className="contact-background">

     

      </div>

      <div className="contact-container">
        <form className="contact-form" onSubmit={handleSubmit}>
          <span className="contact-tag">GET IN TOUCH</span>
          <h2 className="contact-title">Drop Us a Line.</h2>
          <div className="form-group">
            <input type="text" placeholder="Full name *" name="fullName" value={formData.fullName} onChange={handleChange} className="form-input" required />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Email address *" name="email" value={formData.email} onChange={handleChange} className="form-input" required />
          </div>
          <div className="form-group">
            <input type="tel" placeholder="Phone number *" name="phone" value={formData.phone} onChange={handleChange} className="form-input" required />
          </div>
          <div className="form-group">
            <select name="service" value={formData.service} onChange={handleChange} className="form-select" required>
              <option value="">Choose an option *</option>
              <option value="general">General Inquiry</option>
              <option value="support">Support</option>
              <option value="sales">Sales</option>
            </select>
          </div>
          <div className="form-group">
            <textarea placeholder="Type message" name="message" value={formData.message} onChange={handleChange} className="form-textarea" />
          </div>
          <button type="submit" className="send-btn">
            Send Message <span className="arrow">→</span>
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactUs;
