import React from "react";
import "./OurSolutions.css";

const OurSolutions = () => {
  return (
    <section id="services" className="solutions">

      <div className="solutions-header">
        <h1>Our Solutions</h1>
        <p>
          Expertly engineered systems and services to elevate your business operations.
        </p>
      </div>

      <div className="solutions-container">

        {/* Card 1 */}
        <div className="solution-card">
          <div className="icon tech">🎓</div>

          <h3>Tech Trainings</h3>

          <p>
            Empowering teams through practical, up-to-date tech training programs.
          </p>

          <ul>
            <li>Customized training for teams</li>
            <li>Hands-on tech workshops</li>
            <li>Technology & tools training</li>
          </ul>

          <button className="learn-btn">Learn More</button>
        </div>

        {/* Card 2 */}
        <div className="solution-card">
          <div className="icon web">💻</div>

          <h3>Website Development</h3>

          <p>
            We design and build custom websites that showcase your brand,
            engage your audience, and drive business growth.
          </p>

          <ul>
            <li>Custom website design and development</li>
            <li>Responsive web design for all devices</li>
            <li>SEO-friendly website structure</li>
          </ul>

          <button className="learn-btn">Learn More</button>
        </div>

        {/* Card 3 */}
        <div className="solution-card">
          <div className="icon mobile">📱</div>

          <h3>Mobile Development</h3>

          <p>
            We create intuitive, high-performance mobile apps for Android and iOS platforms.
          </p>

          <ul>
            <li>Custom mobile app development</li>
            <li>Native app development</li>
            <li>Cross-platform mobile solutions</li>
          </ul>

          <button className="learn-btn">Learn More</button>
        </div>

      </div>

    </section>
  );
};

export default OurSolutions;