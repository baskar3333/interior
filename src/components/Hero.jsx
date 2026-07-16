import React from "react";
import img1 from "../assets/images/img1.png";
import img2 from "../assets/images/img2.png";

const Hero = () => {

  const scrollToContact = () => {
    const contact = document.getElementById("contact");

    if (contact) {
      contact.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <section className="content">
        <h1 className="title">
          Sophisticated Designs <br />
          For Modern Living
        </h1>

        <p className="para1">
          Elegant Designs, Exceptional Results,
          <br />
          Elevating Your Home's Aesthetic.
        </p>

        <button className="button1" onClick={scrollToContact}>
          Get Started →
        </button>
      </section>

      <section className="image-wrapper1">
        <img
          src={img2}
          className="image image-left"
          alt="Interior"
        />

        <img
          src={img1}
          className="image image-right"
          alt="Modern Home"
        />
      </section>
    </>
  );
};

export default Hero;