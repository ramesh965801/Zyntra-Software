import React from "react";
import "./footer.css";

import { 
FaFacebookF,
FaLinkedinIn,
FaTiktok
} from "react-icons/fa";

import {
FiMapPin,
FiPhone,
FiMail
} from "react-icons/fi";

export default function Footer() {

  // Scroll function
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
    <footer className="footer">

      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-col brand">
          <h2 className="logo">Zyntra <span>Software</span></h2>

          <p>
            Pioneering software solutions for the digital age,
            empowering businesses to achieve their full potential.
          </p>

          <div className="socials">
            <a href="#"><FaFacebookF/></a>
            <a href="#"><FaLinkedinIn/></a>
            <a href="#"><FaTiktok/></a>
          </div>
        </div>


        {/* SOLUTIONS */}
        <div className="footer-col">
          <h3>Solutions</h3>
          <ul>
            <li onClick={() => scrollToSection("services")}>Web Development</li>
            <li onClick={() => scrollToSection("services")}>Mobile Development</li>
            <li onClick={() => scrollToSection("services")}>Access Control Systems</li>
            <li onClick={() => scrollToSection("services")}>Financial Systems</li>
            <li onClick={() => scrollToSection("services")}>Tech Trainings</li>
          </ul>
        </div>


        {/* COMPANY */}
        <div className="footer-col">
          <h3>Company</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Our Process</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>


        {/* CONTACT */}
        <div className="footer-col">
          <h3>Contact</h3>

          <div className="contact-item">
            <FiMapPin/>
            <p>
              House 4,Block 1, Plot no 2, Kalinga vihar <br/>
              Bhubaneswar, Odisha, India - 751002
            </p>
          </div>

          <div className="contact-item">
            <FiPhone/>
            <p>8144344530</p>
          </div>

          <div className="contact-item">
            <FiMail/>
            <p>contact@zyntrasoftware.com</p>
          </div>

          <button
            className="footer-btn"
            onClick={() => scrollToSection("contact")}
          >
            Get in Touch
          </button>
        </div>

      </div>


      {/* BOTTOM */}
      <div className="footer-bottom">

        <p>© 2026 Zyntra. All rights reserved.</p>

        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Policy</a>
        </div>

      </div>

    </footer>
  );
}