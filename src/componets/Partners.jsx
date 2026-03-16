import React from "react";
import "./Partners.css";
import logo1 from "../assets/images/firs-logo1.svg";
import logo2 from "../assets/images/firs-logo2.webp";
import logo3 from "../assets/images/firs-logo3.svg";
import logo4 from "../assets/images/firs-logo4.webp";
import logo5 from "../assets/images/firs-logo5.webp";
// import logo6 from "../assets/images/firs-logo6.webp";


const partners = [
  { id: 1, logo: logo1, name: "FIRS" },
  { id: 2, logo: logo2, name: "EFCC" },
  { id: 3, logo: logo3, name: "UNDP" },
  { id: 4, logo: logo4, name: "NDPC" },
  { id: 5, logo: logo5, name: "CompTIA" }
//   { id: 6, logo: logo6, name: "NTDA" },
];

const Partners = () => {
  return (
    <section className="partners-section">
      <div className="container">

        <h1 className="title">Collaborating with Esteemed Partners</h1>

        <p className="subtitle">
          We work closely with visionary organizations to drive innovation and
          deliver impactful digital solutions.
        </p>

        <div className="partners-box">

          <h3 className="partners-heading">Our Strategic Partners</h3>

          <div className="partners-grid">
            {partners.map((partner) => (
              <div key={partner.id} className="partner-card">
                <img src={partner.logo} alt={partner.name} />
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Partners;