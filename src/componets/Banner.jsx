import React from "react";
import "./Banner.css";

const Banner = () => {
  const scrollToSection = (id) => {
  const section = document.getElementById(id);

  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
};
  return (
    <section className="banner">
      <div className="banner-content">
        <h1>Build Smart Software Solutions</h1>

        <p>
          We create powerful websites, web applications and software
          solutions for startups and businesses.
        </p>

       <div className="banner-buttons">
  <button
    className="btn-primary"
    onClick={() => scrollToSection("contact")}
  >
    Get Started
  </button>

  <button
    className="btn-secondary"
    onClick={() => scrollToSection("services")}
  >
    Our Services
  </button>
</div>
      </div>
    </section>
  );
};

export default Banner;