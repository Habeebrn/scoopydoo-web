import React from "react";
import { Element, scroller } from "react-scroll";

const TestScroll = () => {
  const handleScroll = () => {
    console.log("hello");

    scroller.scrollTo("section2", {
      duration: 1000,
      smooth: true,
      offset: -70,
      containerId: "scroll-container", // ⭐ key fix
    });
  };

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      {/* Fixed Nav Button */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          backgroundColor: "#fff",
          padding: "10px",
          zIndex: 1000,
          borderBottom: "1px solid #ccc",
        }}
      >
        <button onClick={handleScroll}>Go to Section 2</button>
      </div>

      {/* Scrollable container */}
      <div
        id="scroll-container"
        style={{
          marginTop: 50,
          height: "calc(100vh - 50px)",
          overflowY: "auto",
          scrollBehavior: "smooth", // just in case
        }}
      >
        <Element name="section1">
          <div style={{ height: "100vh", backgroundColor: "#e3f2fd", paddingTop: 60 }}>
            <h2>Section 1</h2>
          </div>
        </Element>

        <Element name="section2">
          <div style={{ height: "100vh", backgroundColor: "#c8e6c9", paddingTop: 60 }}>
            <h2>Section 2</h2>
          </div>
        </Element>
      </div>
    </div>
  );
};

export default TestScroll;
