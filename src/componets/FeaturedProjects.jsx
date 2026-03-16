import React from "react";
import "./FeaturedProjects.css";

import image1 from "../assets/images/project1.jpeg";
import image2 from "../assets/images/project2.webp";
import image3 from "../assets/images/project3.webp";

const projects = [
  {
    image: image1,
    tag: "Web App",
    title: "Banking Management System",
    desc: "A secure banking management system that allows users to create accounts, deposit, withdraw, transfer money and manage transactions efficiently."
  },
  {
    image: image2,
    tag: "E-Commerce",
    title: "Ecommerce Platform",
    desc: "A modern ecommerce website with product catalog, shopping cart, secure payment gateway integration and order management features."
  },
  {
    image: image3,
    tag: "Business",
    title: "Retail Management System",
    desc: "Retail management software designed to manage inventory, billing, sales reports, customer data and business operations smoothly."
  }
];

const FeaturedProjects = () => {
  return (
    <section className="projects">

      <div className="projects-header">
        <span className="section-tag">Our Work</span>

        <h1>Featured Projects</h1>

        <p>
          Explore some of the innovative solutions we've delivered for our partners and clients.
        </p>
      </div>

      <div className="projects-container">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <div className="project-image">

              <img src={project.image} alt={project.title} />

              <span className="project-tag">{project.tag}</span>

              <div className="overlay">
                <button className="visit-btn">View Project ↗</button>
              </div>

            </div>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.desc}</p>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default FeaturedProjects;